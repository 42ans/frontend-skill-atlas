#!/usr/bin/env node
/**
 * eval-run.mjs — 跑对照实验：每一侧一个干净工作区、同一句提示词、同一串命令参数。
 *
 * 三个必须做对的地方：
 *   1. **工作区在仓库外面**：装插件的一侧本来就该读到包根；裸装的一侧绝不能顺手读到本仓库，
 *      否则它测的就不是「没有这套知识」了。工作区落在仓库里会直接报错退出。
 *   2. **两侧只差 --profile**：命令、提示词、超时都一样，差异才归因到插件。
 *   3. **跑完写 meta.json**：时长、退出码、工作区、这次新建的 session 目录。
 *      eval-measure 全靠它——不然「哪份日志是哪次跑的」只能靠人猜。
 *
 * 用法：
 *   node tools/eval-run.mjs --dsh-bin=<...> --dsh-home=<DSH_HOME>
 *   node tools/eval-run.mjs ... --side=with            # 只跑一侧
 *   node tools/eval-run.mjs ... --timeout=2400 --force # 秒；覆盖已有工作区
 *
 * 跑一轮约 20–30 分钟，建议放在后台：-- 输出进 .eval/<case>/<side>/run.log
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import {
  ROOT, apiKey, argv, die, loadCase, resolveDsh, resolveHome, sessionFiles, walk,
} from './eval-shared.mjs';

const a = argv();
const c = loadCase(a.case || path.join('eval', 'cases', 'three-screens.json'));
const dsh = resolveDsh(a);
const home = resolveHome(a);
const key = apiKey(home);
if (!key) die(`没有可用的 API key：设 DEEPSEEK_API_KEY，或确认 ${path.join(home, '.credentials.yaml')} 里有现成的一把`);
if (!dsh.bin) die('缺 dsh 入口');

const TIMEOUT = Number(a.timeout || 3600) * 1000;
const OUT = path.resolve(a.out || path.join(ROOT, '.eval', c.name));
const WORK = path.resolve(a.work || path.join(os.tmpdir(), 'frontend-atlas-eval', c.name));
if (WORK.startsWith(ROOT + path.sep)) {
  die(`工作区不能放在仓库里：${WORK}\n  裸装那一侧会顺手读到本仓库的 packs/，实验就不成立了。用 --work=<仓库外目录>`);
}
const sides = a.side ? c.sides.filter((s) => s.name === a.side) : c.sides;
if (!sides.length) die(`case 里没有这一侧：${a.side}`);

fs.mkdirSync(OUT, { recursive: true });
const metaFile = path.join(OUT, 'meta.json');
const meta = fs.existsSync(metaFile) ? JSON.parse(fs.readFileSync(metaFile, 'utf8')) : { case: c.name, prompt: c.prompt, sides: {} };

/** 跑一侧，把 stdout/stderr 直接写进日志文件（跑 20 分钟，不能在内存里攒）。 */
function run(side, workdir) {
  const log = path.join(OUT, side.name, 'run.log');
  fs.mkdirSync(path.dirname(log), { recursive: true });
  const fd = fs.openSync(log, 'w');
  const env = { ...process.env, DSH_HOME: home, DEEPSEEK_API_KEY: key };
  const args = ['--profile', side.profile, c.prompt];
  const started = Date.now();
  // 开跑前记一份会话目录清单，跑完用差集认领这次新建的日志
  const before = new Set(sessionFiles(home));

  return new Promise((resolve) => {
    const child = spawn(dsh.cmd[0], [...dsh.cmd.slice(1), ...args], { cwd: workdir, env, stdio: ['ignore', fd, fd] });
    let timer = null;
    const kill = () => {
      timer = setTimeout(() => {
        console.error(`! ${side.name} 超过 ${TIMEOUT / 1000}s，终止`);
        child.kill('SIGKILL');
      }, TIMEOUT);
    };
    kill();
    child.on('exit', (code, signal) => {
      clearTimeout(timer);
      fs.closeSync(fd);
      const after = sessionFiles(home);
      resolve({
        profile: side.profile,
        plugin: Boolean(side.plugin),
        workdir,
        log: path.relative(ROOT, log).split(path.sep).join('/'),
        startedAt: new Date(started).toISOString(),
        durationSec: Math.round((Date.now() - started) / 1000),
        exitCode: code,
        signal,
        sessionFiles: after.filter((p) => !before.has(p)),
        artifacts: walk(workdir).filter((p) => /\.html?$/i.test(p)).map((p) => path.relative(workdir, p).split(path.sep).join('/')),
      });
    });
  });
}

console.log(`case   ${c.name}`);
console.log(`work   ${WORK}`);
console.log(`out    ${OUT}`);
console.log(`prompt ${c.prompt.length} 字：${c.prompt}\n`);

for (const side of sides) {
  const workdir = path.join(WORK, side.name);
  if (fs.existsSync(workdir) && walk(workdir).length) {
    if (!a.force) die(`${workdir} 里已有文件；确认要覆盖就加 --force`);
    fs.rmSync(workdir, { recursive: true, force: true });
  }
  fs.mkdirSync(workdir, { recursive: true });
  console.log(`▶ ${side.name}（${side.profile}${side.plugin ? ' + 插件' : ''}）开始，日志 ${path.relative(ROOT, path.join(OUT, side.name, 'run.log'))}`);
  const r = await run(side, workdir);
  meta.sides[side.name] = r;
  fs.writeFileSync(metaFile, `${JSON.stringify(meta, null, 2)}\n`, 'utf8');
  console.log(`  ${r.exitCode === 0 ? '✓' : '✗'} ${Math.round(r.durationSec / 60)} 分钟，产出 ${r.artifacts.join(', ') || '（没有 html）'}，新建会话 ${r.sessionFiles.length} 份`);
}

console.log(`\n✓ 跑完。下一步：node tools/eval-measure.mjs --out="${OUT}"`);
