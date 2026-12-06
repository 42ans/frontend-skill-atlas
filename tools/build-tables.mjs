#!/usr/bin/env node
/**
 * build-tables.mjs — 生成模块技能里的两级表。
 *
 *   skills/<模块技能>/index.md            模块目录（构建期全量；运行时 get() 会按开关裁剪）
 *   skills/<模块技能>/tables/<来源>.md    分区表（ID 字母序；只依赖分区自身，永不改）
 *
 * 为什么由工具生成而不是手写：表是 489 条条目的投影，手写一定漂。漂了的表比没有表更坏——
 * 模型会按一张过期的地图去找不存在的路。
 *
 * `--check` 时把「表与 store 三方一致」变成断言：行数、ID 集合、分区集合、文件集合。
 *
 * 用法：
 *   node tools/build-tables.mjs            # 生成并清理多余文件
 *   node tools/build-tables.mjs --check    # 只比对，不写
 */
import fs from 'node:fs';
import path from 'node:path';

import { loadStore, resolveLayout } from '../core/store.mjs';
import { indexBlock, partitionTable, approxTokens, INDEX_MARKER } from '../core/tables.mjs';
import { atomsIn, partitionsIn, isReady } from '../core/select.mjs';

const ROOT = process.cwd();
const SKILLS = path.join(ROOT, 'skills');
const CHECK = process.argv.includes('--check');

const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
};

const store = loadStore(resolveLayout([ROOT]));
if (store.tierNotes.length) {
  console.log('! 档位不一致（不算错误，但要知道）：');
  for (const n of store.tierNotes) console.log(`  · ${n}`);
}

const outputs = new Map(); // rel（相对 skills/，正斜杠）→ 内容
const put = (rel, content) => outputs.set(rel.split(path.sep).join('/'), content);
const warnings = [];
const problems = [];

for (const m of store.modules) {
  if (!isReady(m)) continue;
  if (!m.skill) { problems.push(`模块 ${m.id} 没有导览技能（skill 字段为空）`); continue; }
  const dir = path.join(SKILLS, m.skill);
  const skillFile = path.join(dir, 'SKILL.md');
  if (!fs.existsSync(skillFile)) { problems.push(`模块 ${m.id} 的技能目录不存在：skills/${m.skill}/SKILL.md`); continue; }
  const body = fs.readFileSync(skillFile, 'utf8');
  if (!body.includes(INDEX_MARKER)) problems.push(`skills/${m.skill}/SKILL.md 缺少 ${INDEX_MARKER} 标记（运行时无法插入目录）`);

  const parts = partitionsIn(store, m.id);
  if (!parts.length) { problems.push(`模块 ${m.id} 是 ${m.status}，但一条原子都没有`); continue; }

  const idx = indexBlock(store, m.id, {});
  const indexDoc = [
    `# ${m.title} · 目录（构建期全量）`,
    '',
    '> 这份文件由构建脚本生成（仓库里是 `tools/build-tables.mjs`，不随包分发）。**运行时看到的是裁剪版**：',
    '> 插件在 `get()` 里按当前开关只列启用的分区，合计也跟着变。',
    '',
    idx.markdown,
    '',
  ].join('\n');
  put(path.join(m.skill, 'index.md'), indexDoc);

  let totalChars = 0;
  for (const p of parts) {
    const doc = partitionTable(store, m.id, p.slug);
    totalChars += doc.length;
    put(path.join(m.skill, 'tables', `${p.slug}.md`), doc);
    if (doc.length > 8000) warnings.push(`${m.skill}/tables/${p.slug}.md 有 ${doc.length} 字符（${p.count} 条），读它要花不少 token`);
  }

  // 反向断言：表里出现的分区名必须都在 store 里，条数之和必须等于模块条数
  const sum = parts.reduce((n, p) => n + p.count, 0);
  if (sum !== atomsIn(store, m.id).length) problems.push(`${m.skill}: 分区条数之和 ${sum} ≠ 模块条数 ${atomsIn(store, m.id).length}`);
  if (approxTokens(idx.markdown) > 700) warnings.push(`${m.skill}/index.md ≈${approxTokens(idx.markdown)} tokens，超过 700 的目录预算`);
  if (totalChars > 14000) warnings.push(`${m.skill} 的二级表合计 ${totalChars} 字符`);
}

if (problems.length) {
  console.error(`✗ 表生成条件不满足（${problems.length} 处）：`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}

// ---------- 落盘 / 比对 ----------
const MANAGED = /^(?:[^/]+)\/(?:index\.md|tables\/.+\.md)$/;
const existing = walk(SKILLS).map((p) => path.relative(SKILLS, p).split(path.sep).join('/')).filter((rel) => MANAGED.test(rel));

const drift = [];
for (const [rel, content] of outputs) {
  const abs = path.join(SKILLS, rel);
  const cur = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8').replace(/\r\n/g, '\n') : null;
  if (cur !== content.replace(/\r\n/g, '\n')) {
    drift.push(rel);
    if (!CHECK) {
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(abs, content, 'utf8');
    }
  }
}
const stale = existing.filter((rel) => !outputs.has(rel));
if (!CHECK) for (const rel of stale) fs.rmSync(path.join(SKILLS, rel), { force: true });

if (CHECK) {
  if (drift.length || stale.length) {
    console.error(`✗ 技能里的表与 store 不同步：${drift.length} 个待写，${stale.length} 个多余`);
    for (const d of drift.slice(0, 8)) console.error(`  ~ ${d}`);
    for (const s of stale.slice(0, 8)) console.error(`  - ${s}`);
    console.error('\n跑 node tools/build-tables.mjs 重新生成。');
    process.exit(1);
  }
  for (const w of warnings) console.log(`! ${w}`);
  console.log(`✓ 技能表与 store 一致（${outputs.size} 个文件）`);
  process.exit(0);
}

for (const w of warnings) console.log(`! ${w}`);
console.log(`✓ 生成 ${outputs.size} 个表文件（${store.modules.filter(isReady).length} 个模块）`);
