#!/usr/bin/env node
/**
 * eval-prep.mjs — 把对照实验各侧的 DSH profile 准备成「除插件外完全一样」。
 *
 * 四件事：
 *   1. 每侧一个独立 profile（`--from-default-profile headless`），互不共享状态；
 *   2. 各侧写**同一份** cordis.patch.yml：关掉会起子进程的工具。理由有两条——
 *      无头运行在沙箱里 spawn 会弹 0xc0000142 对话框，而且本实验只要「写一个页面」；
 *   3. 装插件的一侧 `dsh plugin add link:<plugin>`，另一侧确认没装；
 *   4. 把各侧 `--dump-config` 的 id 集合与 disabled 集合拉出来比对：
 *      除了插件自己 insert 的那一个 id，必须完全一致。
 *
 * 第 4 步是这套工具存在的理由。对照实验最常见的失效方式不是模型，是**环境不对称**：
 * 某个 profile 里残留了上一轮装的插件，结论就悄悄变成「两边都装了」，而没有任何一步会报错。
 *
 * 用法：
 *   node tools/eval-prep.mjs --dsh-bin=<...dsh/lib/bin.js> --dsh-home=<DSH_HOME>
 *   node tools/eval-prep.mjs ... --check      # 只检查，不写 / 不装
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  argv, die, loadCase, pluginDir, resolveDsh, resolveHome, runDsh,
} from './eval-shared.mjs';

/** 关掉这些工具：它们都能起子进程，而这个实验只需要读写一个 HTML 文件。 */
const DISABLED = ['tool-pwsh', 'tool-bash', 'tool-jobs', 'tool-plugin-manager'];

const PATCH = `# 由 tools/eval-prep.mjs 写入 —— 对照实验各侧必须逐字相同。
# 关掉能起子进程的工具：无头运行在沙箱里 spawn 会弹 0xc0000142，且本实验只写一个页面。
${DISABLED.map((id) => `- id: ${id}\n  disabled: true`).join('\n')}
`;

/** 插件 cordis.patch.yml 里 insert 的 id：这些是多出来的，不算不对称。 */
function pluginIds(dir) {
  const f = path.join(dir, 'cordis.patch.yml');
  if (!fs.existsSync(f)) return new Set();
  const text = fs.readFileSync(f, 'utf8');
  const ids = [...text.matchAll(/id:\s*([A-Za-z0-9_-]+)/g)].map((m) => m[1]);
  return new Set(ids);
}

/** 从 --dump-config 的正文里拿 id 有序列表，以及被 disabled 的 id。
 *  注意块里 `id:` 与 `disabled:` 之间常隔着一行 `name:`，不能只看下一行。 */
function dumpShape(text) {
  const lines = text.split('\n');
  const ids = [];
  const disabled = [];
  let cur = null;
  for (const line of lines) {
    const m = line.match(/^\s*-\s+id:\s*(\S+)/);
    if (m) {
      cur = m[1];
      ids.push(cur);
      continue;
    }
    if (cur && /^\s+disabled:\s*\S+/.test(line)) {
      disabled.push(cur);
      cur = null;
      continue;
    }
    // 顶层键或新的注释行 = 这个块结束了
    if (cur && (/^\S/.test(line) || /^#/.test(line))) cur = null;
  }
  return { ids, disabled: [...new Set(disabled)].sort() };
}

const a = argv();
const c = loadCase(a.case || path.join('eval', 'cases', 'three-screens.json'));
const dsh = resolveDsh(a);
const home = resolveHome(a);
const plugin = pluginDir(a);
const checkOnly = Boolean(a.check);

if (!fs.existsSync(plugin)) die(`插件目录不存在：${plugin}（先跑 node tools/build-plugin.mjs）`);
const pIds = pluginIds(plugin);
console.log(`case   ${c.name}  （${c.sides.length} 侧：${c.sides.map((s) => s.name).join(' / ')}）`);
console.log(`dsh    ${dsh.bin}`);
console.log(`home   ${home}`);
console.log(`plugin ${plugin}${pIds.size ? `  （insert: ${[...pIds].join(', ')}）` : ''}\n`);

const problems = [];
const dumps = {};

for (const side of c.sides) {
  const dir = path.join(home, 'profiles', side.profile);
  const pkg = path.join(dir, 'package.json');
  console.log(`— ${side.name}（profile ${side.profile}）`);

  if (!fs.existsSync(pkg)) {
    if (checkOnly) {
      problems.push(`${side.profile} 不存在（--check 不建）`);
      console.log('  ✗ profile 不存在');
      continue;
    }
    console.log('  · profile 不存在，建一个 headless 的');
    const r = runDsh(dsh, home, ['--profile', side.profile, '--from-default-profile', 'headless', '--dump-config']);
    if (!fs.existsSync(pkg)) {
      problems.push(`${side.profile} 建不起来（exit ${r.status}）：${(r.stderr || r.stdout).slice(0, 300)}`);
      console.log('  ✗ 建不起来');
      continue;
    }
  }

  // 1) 补丁层：各侧逐字相同
  const patchFile = path.join(dir, 'cordis.patch.yml');
  const cur = fs.existsSync(patchFile) ? fs.readFileSync(patchFile, 'utf8') : '';
  if (cur.replace(/\r\n/g, '\n') !== PATCH) {
    if (checkOnly) problems.push(`${side.profile} 的 cordis.patch.yml 与约定不同`);
    else {
      fs.writeFileSync(patchFile, PATCH, 'utf8');
      console.log('  · 写入对称补丁（关掉 4 个能起子进程的工具）');
    }
  } else console.log('  ✓ 补丁层一致');

  // 2) 插件：只有 plugin: true 的一侧装
  const installed = JSON.parse(fs.readFileSync(pkg, 'utf8')).dependencies || {};
  const has = Object.keys(installed).includes('dsh-skill-frontend-atlas');
  const want = Boolean(side.plugin);
  if (want && !has) {
    if (checkOnly) problems.push(`${side.profile} 缺插件（--check 不装）`);
    else {
      const r = runDsh(dsh, home, ['plugin', '--profile', side.profile, 'add', `link:${plugin.replace(/\\/g, '/')}`]);
      console.log(r.status === 0 ? '  · 已 link 插件' : `  ✗ link 失败：${(r.stderr || r.stdout).slice(-300)}`);
      if (r.status !== 0) problems.push(`${side.profile} link 插件失败`);
    }
  } else if (!want && has) {
    if (checkOnly) problems.push(`${side.profile} 装了插件但这一侧不该装`);
    else {
      const r = runDsh(dsh, home, ['plugin', '--profile', side.profile, 'remove', 'dsh-skill-frontend-atlas']);
      console.log(r.status === 0 ? '  · 已卸掉多装的插件' : `  ✗ 卸载失败：${(r.stderr || r.stdout).slice(-300)}`);
      if (r.status !== 0) problems.push(`${side.profile} 卸插件失败`);
    }
  } else console.log(want ? '  ✓ 插件已装' : '  ✓ 未装插件');

  // 3) 拿到这一侧的最终配置
  const d = runDsh(dsh, home, ['--profile', side.profile, '--dump-config']);
  if (d.status !== 0 && !d.stdout.includes('id:')) {
    problems.push(`${side.profile} dump-config 失败（exit ${d.status}）`);
    continue;
  }
  dumps[side.name] = dumpShape(d.stdout);
  console.log(`  · dump-config：${dumps[side.name].ids.length} 个 id，disabled ${dumps[side.name].disabled.length} 个`);
}

// 4) 对称性：两两比，只允许差在插件 insert 的 id 上
if (Object.keys(dumps).length === c.sides.length) {
  const base = c.sides[0].name;
  for (const side of c.sides.slice(1)) {
    const x = dumps[base];
    const y = dumps[side.name];
    const onlyX = x.ids.filter((id) => !y.ids.includes(id));
    const onlyY = y.ids.filter((id) => !x.ids.includes(id));
    const unexpected = [
      ...onlyX.filter((id) => !pIds.has(id)),
      ...onlyY.filter((id) => !pIds.has(id)),
    ];
    const disDiff = [
      ...x.disabled.filter((id) => !y.disabled.includes(id)),
      ...y.disabled.filter((id) => !x.disabled.includes(id)),
    ];
    console.log(`\n对称性 ${base} ↔ ${side.name}`);
    console.log(`  只在 ${base}：${onlyX.join(', ') || '（无）'}`);
    console.log(`  只在 ${side.name}：${onlyY.join(', ') || '（无）'}`);
    if (unexpected.length) problems.push(`${base} 与 ${side.name} 的插件表不对称：${unexpected.join(', ')}`);
    if (disDiff.length) problems.push(`${base} 与 ${side.name} 的 disabled 集合不同：${disDiff.join(', ')}`);
    const expected = [...onlyY].filter((id) => pIds.has(id));
    console.log(`  ${unexpected.length || disDiff.length ? '✗' : '✓'} 差异${expected.length ? `只来自插件 ${expected.join(', ')}` : ''}`);
  }
}

if (problems.length) {
  console.error('\n✗ 环境不成立：');
  for (const p of problems) console.error(`  · ${p}`);
  process.exit(1);
}
console.log('\n✓ 环境对称（同一份补丁、同一套工具、差异只有插件）');
console.log(`  下一步：node tools/eval-run.mjs --dsh-bin="${dsh.bin}" --dsh-home="${home}"`);
