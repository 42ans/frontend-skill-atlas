#!/usr/bin/env node
/**
 * shot.mjs — 把 HTML 渲染成 PNG，用于给人看对比。
 *
 * 背景：这个仓库路径含空格（"Frontend Skill Atlas for LLM"），Chrome 命令行参数一旦被
 * 拼接成字符串就会把 URL 拆成多个 target，报 "Multiple targets are not supported"。
 * 用 spawnSync + 参数数组可以绕开引号问题——参数逐个别传，不经过 shell。
 *
 * 用法：
 *   node tools/shot.mjs eval/demo/with.html --out=eval/shots/with.png --width=1440 --height=2600
 *   node tools/shot.mjs a.html b.html --out-dir=eval/shots      # 批量
 *   node tools/shot.mjs page.html --frag=#work --out=x.png      # 带 hash 的单页应用
 *   node tools/shot.mjs page.html --click="button[data-screen=work]" --out=x.png  # 点一下再拍
 *
 * --click 会复制一份到临时目录并注入一句点击脚本（只对单文件页面成立——有外链资源的页面
 * 复制过去会找不到它们）。
 */
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name, def) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.split('=').slice(1).join('=') : def;
};
const files = args.filter((a) => !a.startsWith('--'));
if (!files.length) {
  console.error('usage: node tools/shot.mjs <file.html...> [--out=x.png] [--out-dir=dir] [--width=1440] [--height=2600]');
  console.error('       [--frag=#hash] [--click=<css selector>] [--wait=1500]');
  process.exit(2);
}

const WIDTH = Number(opt('width', 1440));
const HEIGHT = Number(opt('height', 2600));
const FRAG = opt('frag', '');
const CLICK = opt('click', '');
const WAIT = Number(opt('wait', 1500));

const CANDIDATES = [
  process.env.CHROME_PATH,
  `${process.env.ProgramFiles}\\Google\\Chrome\\Application\\chrome.exe`,
  `${process.env['ProgramFiles(x86)']}\\Google\\Chrome\\Application\\chrome.exe`,
  `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe`,
  `${process.env['ProgramFiles(x86)']}\\Microsoft\\Edge\\Application\\msedge.exe`,
].filter(Boolean);
const chrome = CANDIDATES.find((p) => fs.existsSync(p));
if (!chrome) {
  console.error('找不到 Chrome/Edge；可设 CHROME_PATH 环境变量');
  process.exit(2);
}

const outDir = opt('out-dir', null);
const outOne = opt('out', null);
if (outDir) fs.mkdirSync(outDir, { recursive: true });

let failed = 0;
for (const f of files) {
  const abs = path.resolve(f);
  if (!fs.existsSync(abs)) { console.error(`跳过（不存在）: ${f}`); failed++; continue; }
  const out = outOne && files.length === 1
    ? path.resolve(outOne)
    : path.join(path.resolve(outDir || path.dirname(abs)), `${path.basename(abs, '.html')}.png`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  if (fs.existsSync(out)) fs.unlinkSync(out);

  // 点了才存在的界面：复制一份，注入一句「load 之后点一下」
  let target = abs;
  let injected = null;
  if (CLICK) {
    const dir = path.join(os.tmpdir(), 'dsh-shot-inject');
    fs.mkdirSync(dir, { recursive: true });
    injected = path.join(dir, `${path.basename(abs, '.html')}-${Date.now()}.html`);
    const script = `<script>addEventListener('load',()=>setTimeout(()=>{document.querySelector(${JSON.stringify(CLICK)})?.click()},150))</script>`;
    fs.writeFileSync(injected, fs.readFileSync(abs, 'utf8').replace('</body>', `${script}</body>`), 'utf8');
    target = injected;
  }

  const r = spawnSync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    // 必须用独立 profile：否则命令会被转交给已运行的 Chrome 实例，进程立刻退出且不出图
    `--user-data-dir=${path.join(process.env.TEMP || '.', 'dsh-shot-profile')}`,
    `--window-size=${WIDTH},${HEIGHT}`,
    // 等过渡动画落地再拍，否则会拍到中间帧（灰蒙一层）
    `--virtual-time-budget=${WAIT}`,
    `--screenshot=${out}`,
    pathToFileURL(target).href + FRAG,
  ], { encoding: 'utf8' });

  // Chrome 可能 fork 子进程后立刻返回，图片稍后才落盘
  for (let i = 0; i < 50 && !fs.existsSync(out); i++) {
    spawnSync(process.platform === 'win32' ? 'powershell' : 'sleep',
      process.platform === 'win32' ? ['-NoProfile', '-Command', 'Start-Sleep -Milliseconds 200'] : ['0.2']);
  }
  if (injected) fs.rmSync(injected, { force: true });

  if (fs.existsSync(out)) {
    console.log(`✓ ${path.relative(process.cwd(), out)}  ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
  } else {
    console.error(`✗ ${f}：没有生成图片（exit ${r.status}）`);
    if (r.stderr) console.error(r.stderr.split('\n').slice(0, 3).join('\n'));
    failed++;
  }
}
process.exit(failed ? 1 : 0);
