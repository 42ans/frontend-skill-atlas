#!/usr/bin/env node
/**
 * eval-shared.mjs — eval-prep / eval-run / eval-measure 共用的部分。不是命令行工具。
 *
 * 只放四件容易写错的事：
 *   1. **机器路径不进口**：dsh 的 bin 与 home 一律从参数或环境变量来；
 *   2. **会话日志是多帧拼接的 zstd**：一个文件里几百个帧，要按魔数切开逐帧解；
 *   3. **工作区目录名 → session 目录名**的编码规则（`C:\Dev\x` → `--C-Dev-x--`）；
 *   4. 参数解析与 walk 这类小件。
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** `--k=v` / `--flag` / 位置参数 */
export function argv(list = process.argv.slice(2)) {
  const out = { _: [] };
  for (const a of list) {
    const m = a.match(/^--([^=]+)=(.*)$/);
    if (m) out[m[1]] = m[2];
    else if (a.startsWith('--')) out[a.slice(2)] = true;
    else out._.push(a);
  }
  return out;
}

export const die = (msg) => {
  console.error(`✗ ${msg}`);
  process.exit(2);
};

export const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name === '.git') continue;
      walk(p, out);
    } else out.push(p);
  }
  return out;
};

/** 读一份 case：提示词 + 两侧配置。仓库里不放机器路径，也不放上一次跑的结果。 */
export function loadCase(file) {
  const p = path.resolve(file);
  if (!fs.existsSync(p)) die(`找不到 case：${file}`);
  let c;
  try {
    c = JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (e) {
    die(`case 不是合法 JSON：${file}（${e.message}）`);
  }
  if (!c.name || !c.prompt) die(`case 缺 name 或 prompt：${file}`);
  if (!Array.isArray(c.sides) || c.sides.length < 2) die(`case 至少要两侧：${file}`);
  for (const s of c.sides) {
    if (!s.name || !s.profile) die(`case 的每一侧都要有 name 与 profile：${JSON.stringify(s)}`);
  }
  return { ...c, file: path.relative(ROOT, p).split(path.sep).join('/') };
}

/** 本仓库产出的插件目录（--plugin 可覆盖，做「装上一版插件」的复核时用） */
export const pluginDir = (a) => path.resolve(a.plugin || path.join(ROOT, 'plugin'));

/** dsh 入口：只认参数与环境变量，不猜机器路径。 */
export function resolveDsh(a) {
  const bin = a['dsh-bin'] || process.env.DSH_BIN;
  if (!bin) {
    die('需要 --dsh-bin=<dsh 的 lib/bin.js 或 dsh 可执行文件>（或设 DSH_BIN）。\n' +
      '  例：node tools/eval-prep.mjs --dsh-bin=C:/Users/you/AppData/Local/npm-cache/_npx/<hash>/node_modules/@deepseek-ai/dsh/lib/bin.js');
  }
  const abs = path.resolve(String(bin));
  if (!fs.existsSync(abs)) die(`dsh 入口不存在：${abs}`);
  // bin.js 用 node 起；.cmd/.exe 直接起（Windows 上不能直接 exec 一个 .js）
  const cmd = abs.endsWith('.js') ? [process.execPath, abs] : [abs];
  return { bin: abs, cmd };
}

export function resolveHome(a) {
  const home = a['dsh-home'] || process.env.DSH_HOME;
  if (!home) die('需要 --dsh-home=<DSH_HOME>（或设 DSH_HOME）：两者的 profile 与 session 都在那下面');
  const abs = path.resolve(String(home));
  if (!fs.existsSync(path.join(abs, 'profiles'))) die(`${abs} 不像 DSH_HOME：里面没有 profiles/`);
  return abs;
}

/** 起一条 dsh 命令，返回 {status, stdout, stderr}。参数逐个别传，不经过 shell。 */
export function runDsh(dsh, home, args, extraEnv = {}) {
  const r = spawnSync(dsh.cmd[0], [...dsh.cmd.slice(1), ...args], {
    encoding: 'utf8',
    env: { ...process.env, DSH_HOME: home, ...extraEnv },
    maxBuffer: 64 * 1024 * 1024,
  });
  return { status: r.status, stdout: r.stdout || '', stderr: r.stderr || '' };
}

/** 无头运行要 API key：先看环境变量，再看 DSH_HOME/.credentials.yaml 里已有的那把。不新建、不打印。 */
export function apiKey(home) {
  if (process.env.DEEPSEEK_API_KEY) return process.env.DEEPSEEK_API_KEY;
  const f = path.join(home, '.credentials.yaml');
  if (!fs.existsSync(f)) return '';
  const m = fs.readFileSync(f, 'utf8').match(/sk-[A-Za-z0-9_-]{20,}/);
  return m ? m[0] : '';
}

/** 工作区目录 → session 目录名。`C:\Dev\x` 的 `:\` 被折成一个 `-`，空格是 `~0020`。 */
export const encodeCwd = (dir) => `--${dir.replace(/[:\\/]+/g, '-').replace(/ /g, '~0020')}--`;

/** DSH_HOME/sessions 下所有会话日志（*.zst）。 */
export const sessionFiles = (home) => walk(path.join(home, 'sessions')).filter((p) => /\.zst(d)?$/i.test(p));

const ZSTD_MAGIC = Buffer.from([0x28, 0xb5, 0x2f, 0xfd]);

/**
 * 读一份会话日志。DSH 把每个事件写成一个 zstd 帧，几百个帧首尾相接存在一个文件里，
 * zstdDecompressSync 只吃单帧——所以要按魔数切开逐帧解，坏帧跳过。
 */
export function readSession(file) {
  const buf = fs.readFileSync(file);
  const starts = [];
  for (let i = 0; i + 4 <= buf.length; i++) if (buf.compare(ZSTD_MAGIC, 0, 4, i, i + 4) === 0) starts.push(i);
  const parts = [];
  for (let k = 0; k < starts.length; k++) {
    const a = starts[k];
    const b = k + 1 < starts.length ? starts[k + 1] : buf.length;
    try {
      parts.push(zlib.zstdDecompressSync(buf.subarray(a, b)).toString('utf8'));
    } catch { /* 坏帧跳过：一行坏掉不该让整份日志读不出来 */ }
  }
  const text = parts.join('');
  const records = [];
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    try {
      records.push(JSON.parse(line));
    } catch { /* 同上 */ }
  }
  return { frames: starts.length, ok: parts.length, records, raw: text };
}

/** 一次运行里所有 tool/call 的 {name, args}；args 尽量解析成对象。 */
export const toolCalls = (records) => records
  .filter((r) => r.type === 'tool/call' && r.data?.name)
  .map((r) => {
    let args = {};
    try { args = JSON.parse(r.data.arguments || '{}'); } catch { args = {}; }
    return { name: r.data.name, args, seq: r.seq, time: r.time };
  });
