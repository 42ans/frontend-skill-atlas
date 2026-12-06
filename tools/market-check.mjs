#!/usr/bin/env node
/**
 * market-check.mjs — 用 DSH 官方的索引校验器检查 market/index.json。
 *
 * 索引格式的权威规则在 `@deepseek-ai/dsh-plugin-market-index` 里（DSH 的「发现」页
 * 读索引用的是同一个 `parseMarketIndex`）。这里不重写规则，只把模块接进来。
 *
 * 用法：
 *   node tools/market-check.mjs --module <DSH 安装目录>/node_modules/@deepseek-ai/dsh-plugin-market-index
 *   DSH_MARKET_INDEX_MODULE=... node tools/market-check.mjs
 *
 * 找不到模块时打印「跳过」并以 0 退出——干净 clone 里没有 DSH 的 node_modules，
 * 和 verify-atoms / vendor-licenses 在干净 clone 里的处理一致。
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const INDEX = path.join(ROOT, 'market', 'index.json');
const INDEX_URL = 'https://42ans.github.io/frontend-skill-atlas/market/index.json';

const argv = process.argv.slice(2);
const arg = (name) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : undefined;
};

const moduleDir = arg('--module') ?? process.env.DSH_MARKET_INDEX_MODULE;
if (!moduleDir) {
  console.log('! 没有 --module 或 DSH_MARKET_INDEX_MODULE，跳过官方校验（格式规则见 docs/distribution/market-index.md）');
  process.exit(0);
}
const entry = path.resolve(moduleDir, 'lib', 'index.js');
if (!fs.existsSync(entry)) {
  console.log(`! 找不到校验器 ${entry}，跳过`);
  process.exit(0);
}

const { parseMarketIndex, marketInstallTarget } = await import(pathToFileURL(entry).href);
const raw = JSON.parse(fs.readFileSync(INDEX, 'utf8'));
const index = parseMarketIndex(raw, INDEX_URL);

for (const plugin of index.plugins) {
  for (const v of plugin.versions) {
    const { spec, registry } = marketInstallTarget(plugin.name, v);
    console.log(`✓ ${plugin.name}@${v.version}  ${spec}${registry ? `  registry=${registry}` : ''}`);
  }
}
console.log(`✓ ${INDEX} 通过 format 1 校验（${index.plugins.length} 个插件）`);
