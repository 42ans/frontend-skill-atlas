#!/usr/bin/env node
/**
 * license-check.mjs — 许可边界不靠自觉，靠断言。
 *
 * 为什么要它：这个库同时卖两种东西——可执行的代码（GPL-3.0-or-later）和人写的条目
 * （CC-BY-SA-4.0）。切错了、漏了、或者把不该发的目录打进包里，事后无法补救：
 * 已经下载过的人手里就有一份。所以边界必须是机器检查的。
 *
 * 查四件事：
 *   1. LICENSE / LICENSE-CONTENT 是下载时的那两份文本（sha256 指纹）——协议正文不是我们的作品，不容手改；
 *   2. LICENSE.md 的切分表覆盖仓库里**每个**存在的顶层目录（新增目录不登记就 red）；
 *   3. sources/ extracts/ vendor/ research/ 不出现在任何 files 白名单、任何 dist/ 产物里；
 *   4. 每个 dist 的 md 生成物带 SPDX 行，atoms.json 带 license 字段；
 *   另加：.gitignore 必须挡住那几个研究目录（本地研究材料不进版本库）。
 *
 * 用法：node tools/license-check.mjs
 * 退出码：有 error 即 1。
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const errors = [];
const notes = [];
const ok = (m) => console.log(`✓ ${m}`);

const NOT_SHIPPED = ['sources', 'extracts', 'vendor', 'research'];
const SPDX_MD = /SPDX-License-Identifier:\s*CC-BY-SA-4\.0/;

// ---------- 1. 协议正文的指纹 ----------
// 下载日期 2026-11-13；来源：
//   https://www.gnu.org/licenses/gpl-3.0.txt
//   https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt
// 指纹只证明「文件没被改过」，不证明「文本是官方原文」——原文由上面的来源保证。
const TEXTS = {
  LICENSE: { sha256: '3972dc9744f6499f0f9b2dbf76696f2ae7ad8af9b23dde66d6af86c9dfb36986', label: 'GPL-3.0', url: 'https://www.gnu.org/licenses/gpl-3.0.txt' },
  'LICENSE-CONTENT': { sha256: '28a9529c7d0bb4dc51f4bf5c116a3d16ef247a052f7591466768ddf563fd1cf5', label: 'CC-BY-SA-4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt' },
};

for (const [file, want] of Object.entries(TEXTS)) {
  const p = path.join(ROOT, file);
  if (!fs.existsSync(p)) {
    errors.push(`${file} 不存在（${want.label} 正文，来源 ${want.url}）`);
    continue;
  }
  const got = crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
  if (got !== want.sha256) {
    errors.push(`${file} 的正文被改过：sha256 ${got.slice(0, 16)}… ≠ 记录的 ${want.sha256.slice(0, 16)}…。协议正文应当原样保留。`);
  } else {
    ok(`${file} = ${want.label} 官方文本（指纹一致）`);
  }
}

// ---------- 2. 切分表覆盖每个顶层目录 ----------
const licMdPath = path.join(ROOT, 'LICENSE.md');
if (!fs.existsSync(licMdPath)) {
  errors.push('LICENSE.md 不存在：切分表是许可的唯一说明书');
} else {
  const licMd = fs.readFileSync(licMdPath, 'utf8');
  const covered = new Set();
  for (const line of licMd.split('\n')) {
    if (!line.trim().startsWith('|')) continue;
    const firstCell = line.split('|')[1] ?? '';
    for (const m of firstCell.matchAll(/`([^`]+)`/g)) {
      covered.add(m[1].trim().replace(/\/+$/, ''));
    }
  }
  const dirs = fs.readdirSync(ROOT, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'node_modules')
    .map((e) => e.name);
  const missing = dirs.filter((d) => ![...covered].some((c) => c === d || c.startsWith(`${d}/`)));
  if (missing.length) {
    errors.push(`LICENSE.md 切分表没有覆盖：${missing.join(', ')}（新目录必须登记归属哪份许可）`);
  } else {
    ok(`切分表覆盖 ${dirs.length}/${dirs.length} 个顶层目录`);
  }
}

// ---------- 3. 不该发布的目录 ----------
const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
};

for (const pkg of [path.join(ROOT, 'package.json'), path.join(ROOT, 'plugin', 'package.json')]) {
  if (!fs.existsSync(pkg)) continue;
  const rel = path.relative(ROOT, pkg);
  let json;
  try {
    json = JSON.parse(fs.readFileSync(pkg, 'utf8'));
  } catch (e) {
    errors.push(`${rel} 不是合法 JSON：${e.message}`);
    continue;
  }
  const files = json.files;
  if (!Array.isArray(files)) {
    // 根包是 private 的构建仓，不发布；真正发出去的是 plugin/，它必须有白名单。
    if (json.private === true) ok(`${rel} 标了 private，不发布`);
    else notes.push(`${rel} 没有 files 白名单——npm 会打包整个目录，发布前必须收紧`);
    continue;
  }
  const bad = files.filter((f) => NOT_SHIPPED.some((d) => f === d || f.startsWith(`${d}/`)));
  if (bad.length) errors.push(`${rel} 的 files 白名单包含内部研究目录：${bad.join(', ')}`);
  else ok(`${rel} 的 files 白名单不含内部研究目录`);
}

// dist 与 plugin/references 是「会发出去的东西」：正文里不许出现研究目录的相对路径
const published = [
  ...walk(path.join(ROOT, 'dist')).filter((p) => p.endsWith('.md')),
  ...walk(path.join(ROOT, 'plugin', 'references')).filter((p) => p.endsWith('.md')),
  ...walk(path.join(ROOT, 'plugin', 'skills')).filter((p) => p.endsWith('.md')),
];
const leaked = published.filter((p) => {
  const t = fs.readFileSync(p, 'utf8');
  return NOT_SHIPPED.some((d) => new RegExp(`(^|[^\\w./-])${d}/`).test(t));
});
if (leaked.length) {
  errors.push(`发布物里出现了研究目录的路径：${leaked.map((p) => path.relative(ROOT, p)).join(', ')}`);
} else if (published.length) {
  ok(`${published.length} 个发布物里没有研究目录路径`);
}

// ---------- 4. 生成物带许可 ----------
const distMd = walk(path.join(ROOT, 'dist')).filter((p) => p.endsWith('.md'));
const noSpdx = distMd.filter((p) => !SPDX_MD.test(fs.readFileSync(p, 'utf8')));
if (noSpdx.length) errors.push(`${noSpdx.length} 个 dist md 缺 SPDX 行：${noSpdx.slice(0, 3).map((p) => path.relative(ROOT, p)).join(', ')}${noSpdx.length > 3 ? ' …' : ''}`);
else if (distMd.length) ok(`${distMd.length} 个 dist md 带 SPDX 行`);

const atomsJson = path.join(ROOT, 'dist', 'atoms.json');
if (fs.existsSync(atomsJson)) {
  try {
    const j = JSON.parse(fs.readFileSync(atomsJson, 'utf8'));
    if (j.license !== 'CC-BY-SA-4.0') errors.push('dist/atoms.json 缺 license: "CC-BY-SA-4.0" 字段');
    else ok('dist/atoms.json 带 license 字段');
  } catch (e) {
    errors.push(`dist/atoms.json 解析失败：${e.message}`);
  }
}

// ---------- 5. .gitignore 挡住研究材料 ----------
const giPath = path.join(ROOT, '.gitignore');
const gi = fs.existsSync(giPath) ? fs.readFileSync(giPath, 'utf8') : '';
// vendor/ 的形态特殊：MANIFEST、校验和这些元数据要留在版本库里，克隆出来的仓不要。
// 所以它不要求一条 `vendor/` 独占行，只要有一条能盖住 `vendor/*__*/` 的规则即可。
const IGNORE_OK = {
  vendor: [/^\/?vendor\/[^/\n]*\*[^/\n]*\/?$/m],
};
const unignored = NOT_SHIPPED.filter((d) => {
  const pats = IGNORE_OK[d] ?? [new RegExp(`^/?${d}/?$`, 'm')];
  return !pats.some((re) => re.test(gi));
});
if (unignored.length) {
  errors.push(`.gitignore 没有排除：${unignored.join(', ')}（买来的书与第三方仓的副本不进版本库）`);
} else {
  ok('.gitignore 排除了全部内部研究目录');
}

// ---------- 6. 书不能出现在任何会发出去的目录里 ----------
// 为什么单列一条：files 白名单只管**目录名**，管不住「有人往 references/ 里塞了一张书页」。
// 书是买来的私人副本，一旦进包就等于跟着 npm 分发出去，事后收不回来。
const BOOK_EXT = new Set(['.pdf', '.epub', '.mobi', '.azw3', '.djvu', '.cbz', '.cbr', '.zip', '.tar', '.gz', '.7z', '.rar']);
const MAX_PUBLISHED_BYTES = 2 * 1024 * 1024;
const flagged = { binary: [], huge: [] };
for (const tree of [path.join(ROOT, 'plugin'), path.join(ROOT, 'dist')]) {
  for (const p of walk(tree)) {
    const rel = path.relative(ROOT, p);
    if (BOOK_EXT.has(path.extname(p).toLowerCase())) {
      flagged.binary.push(rel);
      continue;
    }
    const size = fs.statSync(p).size;
    if (size > MAX_PUBLISHED_BYTES) flagged.huge.push(`${rel}（${Math.round(size / 1024)} KB）`);
  }
}
if (flagged.binary.length) {
  errors.push(`发布树里出现了书籍/压缩包文件：${flagged.binary.join(', ')}（书不进包，这是硬边界）`);
}
if (flagged.huge.length) {
  errors.push(`发布树里有超过 2 MB 的单文件：${flagged.huge.join(', ')}（书页或整章混进来的典型征兆）`);
}
if (!flagged.binary.length && !flagged.huge.length) ok('发布树里没有书籍文件，也没有超过 2 MB 的单文件');

// ---------- 7. NOTICE 覆盖来源登记 ----------
// 为什么单列一条：NOTICE 是「出处清单」，sources.json 是「登记了什么」。两边可以各自默默长大，
// 谁也不会报错——直到有人问「这条引文哪来的」。覆盖率必须是断言的。
const sourcesPath = path.join(ROOT, 'modules', 'sources.json');
const noticePath = path.join(ROOT, 'NOTICE');
if (fs.existsSync(sourcesPath)) {
  try {
    const src = JSON.parse(fs.readFileSync(sourcesPath, 'utf8'));
    const noticeText = fs.readFileSync(noticePath, 'utf8');
    const refs = new Set([...noticeText.matchAll(/^\|\s*`([^`\n]+)`/gm)].map((m) => m[1]));
    const missing = Object.keys(src).filter((k) => !refs.has(k));
    const ghost = [...refs].filter((r) => !(r in src));
    if (missing.length) errors.push(`NOTICE 缺少这些来源：${missing.join(', ')}（出处清单必须覆盖 sources.json）`);
    else if (ghost.length) errors.push(`NOTICE 列了 sources.json 里没有的来源：${ghost.join(', ')}`);
    else ok(`NOTICE 覆盖 ${Object.keys(src).length} 个来源，没有多列`);
  } catch (e) {
    errors.push(`NOTICE 覆盖率检查失败：${e.message}`);
  }
}

// ---------- 汇总 ----------
if (notes.length) {
  console.log('');
  for (const n of notes) console.log(`! ${n}`);
}
if (errors.length) {
  console.error(`\n✗ license-check: ${errors.length} 个错误`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('\n✓ license-check 通过');
