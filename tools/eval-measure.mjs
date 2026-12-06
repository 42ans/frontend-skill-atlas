#!/usr/bin/env node
/**
 * eval-measure.mjs — 把一次对照实验量成一份报告。只列事实，不判好坏。
 *
 * 量四类东西：
 *   1. **产出**：行数、字节、结构剖面（字号/字重/颜色/间距/圆角/阴影/外链）；
 *   2. **可检测违例**：直接调 `tools/scan.mjs --json`，按 P0/P1/P2 计数并留明细；
 *   3. **过程**：会话日志里读了哪些包、读了哪些原子、技能被调用几次——
 *      「有没有读」是可测的，别再靠猜；
 *   4. **回执**：产物末尾那行 `<!-- frontend-atlas: … -->` 引了哪些 ID。
 *
 * 为什么写成工具：上一轮我用手写脚本量，用正斜杠 grep 反斜杠路径，得出了
 * 「代理没读包」的错误结论。这种错不该再发生在命令行里。
 *
 * 用法：
 *   node tools/eval-measure.mjs                              # 读 .eval/<case>/meta.json
 *   node tools/eval-measure.mjs --out=.eval/three-screens
 *   node tools/eval-measure.mjs ... --shots                  # 顺带出图到 eval/shots/<case>/
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  ROOT, argv, die, loadCase, readSession, toolCalls, walk,
} from './eval-shared.mjs';
import { profile } from './structure.mjs';

const a = argv();
const c = loadCase(a.case || path.join('eval', 'cases', 'three-screens.json'));
const OUT = path.resolve(a.out || path.join(ROOT, '.eval', c.name));
const metaFile = path.join(OUT, 'meta.json');
if (!fs.existsSync(metaFile)) die(`没有 ${path.relative(ROOT, metaFile)}：先跑 node tools/eval-run.mjs`);

const meta = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
const SHOTS = path.resolve(a['shots-dir'] || path.join(ROOT, 'eval', 'shots', c.name));

/** 对一份页面跑扫描器，拿结构化结果（scan.mjs 有 --json，别再解析人看的文本）。 */
function scan(file) {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'scan.mjs'), file, '--json'], {
    encoding: 'utf8', maxBuffer: 32 * 1024 * 1024,
  });
  try {
    return JSON.parse(r.stdout).findings || [];
  } catch {
    die(`扫描器没有返回 JSON：${file}\n${(r.stdout || r.stderr || '').slice(0, 500)}`);
  }
}

const SEV = ['P0', 'P1', 'P2'];
const tally = (findings) => Object.fromEntries(SEV.map((s) => [s, findings.filter((f) => f.severity === s).length]));

/** 从产物里的 `<!-- frontend-atlas: … -->` 抄回执。 */
function citations(html) {
  const ids = [];
  for (const m of html.matchAll(/<!--\s*frontend-atlas:\s*([\s\S]*?)-->/gi)) {
    ids.push(...m[1].split(/[,，、\s]+/).filter(Boolean));
  }
  return [...new Set(ids)];
}

/** 一侧的全部测量。 */
function measureSide(side, run) {
  const workdir = path.resolve(run.workdir);
  const files = walk(workdir).filter((p) => /\.html?$/i.test(p));
  const artifacts = files.map((f) => {
    const html = fs.readFileSync(f, 'utf8');
    const findings = scan(f);
    return {
      file: path.relative(workdir, f).split(path.sep).join('/'),
      struct: profile(f),
      findings,
      counts: tally(findings),
      cited: citations(html),
    };
  });

  // 会话日志：读了什么、技能调了几次
  const calls = [];
  let skillBody = false;
  for (const f of run.sessionFiles || []) {
    if (!fs.existsSync(f)) continue;
    const s = readSession(f);
    calls.push(...toolCalls(s.records));
    // 技能正文被注入时会带 SKILL.md 的标题行；日志里没有 <skill_content> 标签
    if (s.raw.includes('# 网页界面设计')) skillBody = true;
  }
  const reads = calls.filter((x) => x.name === 'read').map((x) => String(x.args.file_path || ''));
  const packReads = [...new Set(reads
    .map((p) => (p.match(/[\\/](?:references[\\/])?packs[\\/]([\w.-]+\.md)$/) || [])[1])
    .filter(Boolean))].sort();
  const atlasReads = reads.filter((p) => /[\\/]atlas[\\/]/.test(p)).length;
  const skillCalls = calls.filter((x) => x.name === 'skill' && x.args.name === 'ui-design').length;

  return {
    side,
    run,
    artifacts,
    counts: SEV.reduce((o, s) => ({ ...o, [s]: artifacts.reduce((n, x) => n + x.counts[s], 0) }), {}),
    cited: [...new Set(artifacts.flatMap((x) => x.cited))],
    reads: { total: reads.length, packs: packReads, atlas: atlasReads, skillCalls, skillBody },
  };
}

const sides = c.sides.map((s) => {
  const run = meta.sides[s.name];
  if (!run) die(`meta.json 里没有 ${s.name} 这一侧：先跑 node tools/eval-run.mjs --side=${s.name}`);
  return measureSide(s, run);
});

// ---------- 出图（可选） ----------
if (a.shots) {
  fs.mkdirSync(SHOTS, { recursive: true });
  for (const m of sides) {
    const shots = (c.sides.find((s) => s.name === m.side.name)?.shots) || [];
    const artifact = m.artifacts.find((x) => /^index\./i.test(x.file)) || m.artifacts[0];
    if (!artifact) { console.error(`! ${m.side.name} 没有页面可拍`); continue; }
    const file = path.join(m.run.workdir, artifact.file);
    for (const shot of shots) {
      const out = path.join(SHOTS, `${m.side.name}-${shot.name}.png`);
      const args = [path.join(ROOT, 'tools', 'shot.mjs'), file, `--out=${out}`, '--width=1440', '--height=960', '--wait=3000'];
      if (shot.frag) args.push(`--frag=${shot.frag}`);
      if (shot.click) args.push(`--click=${shot.click}`);
      const r = spawnSync(process.execPath, args, { encoding: 'utf8' });
      if (r.status !== 0) console.error(`! 出图失败：${m.side.name}/${shot.name}\n${(r.stderr || '').slice(0, 300)}`);
    }
  }
  console.log(`图在 ${path.relative(ROOT, SHOTS)}/`);
}

// ---------- 报告 ----------
const cell = (v) => (v === undefined || v === null || v === '' ? '—' : String(v));
const pad = (rows) => rows.map((r) => `| ${r.join(' | ')} |`).join('\n');

const row = (label, pick) => [label, ...sides.map((m) => cell(pick(m)))];
const table1 = pad([
  ['指标', ...sides.map((m) => m.side.name)],
  ['---', ...sides.map(() => '---')],
  row('插件', (m) => (m.side.plugin ? '装' : '不装')),
  row('时长', (m) => `${Math.round(m.run.durationSec / 60)} 分钟`),
  row('退出码', (m) => m.run.exitCode),
  row('产物', (m) => m.artifacts.map((x) => `${x.file} ${x.struct.lines} 行 / ${Math.round(x.struct.bytes / 1024)} KB`).join('；') || '（无）'),
  row('扫描 P0 / P1 / P2', (m) => `${m.counts.P0} / ${m.counts.P1} / ${m.counts.P2}`),
  row('字号 / 字重 / 颜色 / 圆角', (m) => m.artifacts.map((x) => `${x.struct.fontSizes.length} / ${x.struct.weights.length} / ${x.struct.colors.length} / ${x.struct.radii.length}`).join('；')),
  row('外部资源', (m) => m.artifacts.reduce((n, x) => n + x.struct.external, 0)),
  row('技能调用', (m) => (m.reads.skillCalls ? `${m.reads.skillCalls} 次${m.reads.skillBody ? '，正文已注入' : ''}` : '无')),
  row('读过的包', (m) => (m.reads.packs.length ? m.reads.packs.join('、') : '0 个')),
  row('读过的原子', (m) => `${m.reads.atlas} 次`),
  row('回执引用的 ID', (m) => (m.cited.length ? `${m.cited.length} 个` : '无')),
]);

const detail = sides.map((m) => {
  const lines = [];
  lines.push(`### ${m.side.name}（profile \`${m.run.profile}\`，${m.side.plugin ? '装了插件' : '没装插件'}）`);
  lines.push('');
  lines.push(`- 工作区 \`${m.run.workdir}\` · 日志 \`${m.run.log}\` · 会话 ${m.run.sessionFiles.length} 份`);
  for (const x of m.artifacts) {
    lines.push('');
    lines.push(`**${x.file}** — ${x.struct.lines} 行 / ${x.struct.bytes} 字节`);
    lines.push('');
    lines.push('```');
    lines.push(`字号 ${x.struct.fontSizes.length}  字重 ${x.struct.weights.length}  颜色 ${x.struct.colors.length}  间距 ${x.struct.spacing.length}  圆角 ${x.struct.radii.length}  阴影 ${x.struct.shadows.length}  外链 ${x.struct.external}`);
    lines.push('```');
    if (x.findings.length) {
      lines.push('');
      lines.push(`扫描命中 ${x.findings.length} 条（P0 ${x.counts.P0} / P1 ${x.counts.P1} / P2 ${x.counts.P2}）：`);
      lines.push('');
      for (const f of x.findings) lines.push(`- \`${f.severity}\` \`${f.id}\` ${f.title} —— ${f.msg}`);
    } else {
      lines.push('');
      lines.push('扫描：0 命中。');
    }
    if (x.cited.length) lines.push('', `回执：${x.cited.join(', ')}`);
  }
  if (m.reads.packs.length || m.reads.atlas) {
    lines.push('');
    lines.push(`读过的文件：包 ${m.reads.packs.join('、') || '（无）'}；原子 ${m.reads.atlas} 次。`);
  }
  return lines.join('\n');
});

const report = `# 对照实验 · ${c.name}

> ${c.title} · ${new Date().toISOString().slice(0, 10)}
> 提示词（${c.prompt.length} 字）：「${c.prompt}」
> 工具量出来的事实，**不判好坏**——好不好看归人（T3）。

${table1}

## 详细

${detail.join('\n\n')}

## 怎么读

- 「扫描命中」只覆盖 \`detect: scanner\` 那部分（见 \`docs/research/debt-register.md\`），
  命中少不等于设计好，只等于**可机器判定的错**少。
- 「读过的包」来自会话日志里的 read 调用，是实际打开过的文件，不是 SKILL.md 里的指路句。
- 「回执引用的 ID」只看产物里那一行注释；写得出 ID 但明显没用上时，扫描器查不出来。
- n=1、同一模型、同一提示词：**只能说明这一次**，不能说明泛化。
`;

const reportFile = path.join(OUT, 'report.md');
fs.writeFileSync(reportFile, report, 'utf8');
console.log(report);
console.log(`\n✓ 报告写入 ${path.relative(ROOT, reportFile)}`);
