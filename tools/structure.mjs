#!/usr/bin/env node
// structure.mjs — 看一个页面文件的结构剖面：字号档位、颜色数量、间距取值、外部资源。
// 用法: node tools/structure.mjs eval/demo/with.html [more.html ...]
// 只做统计，不判好坏。判好坏靠人看（见 eval/demo/BRIEF-forum.md）。
//
// 也能 import { profile } 拿对象（tools/eval-measure.mjs 用）；直接跑才打印。

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const uniq = (arr) => [...new Set(arr)];

/** 一个页面的结构剖面。读 `<style>` 里的 CSS；另外把**同目录** `<link rel=stylesheet>` 指向的本地 CSS 也读进来
 *  （2026-11-14 修的：只读单文件时，把 CSS 拆成 styles.css 的页面会量出「0 个颜色、0 个字号」——那不是没写，是没量）。 */
export function profile(file) {
  const html = fs.readFileSync(file, 'utf8');
  const inline = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
  const linked = [...html.matchAll(/<link\b[^>]*>/gi)]
    .filter((m) => /\brel\s*=\s*["']?stylesheet/i.test(m[0]))
    .map((m) => (m[0].match(/\bhref\s*=\s*["']([^"']+)["']/i) || [])[1])
    .filter((h) => h && !/^(?:[a-z]+:)?\/\//i.test(h) && !h.startsWith('data:'))
    .map((h) => path.resolve(path.dirname(file), decodeURIComponent(h.split(/[?#]/)[0])))
    .filter((p) => fs.existsSync(p) && fs.statSync(p).isFile());
  const css = [inline, ...linked.map((p) => fs.readFileSync(p, 'utf8'))].join('\n') || html;
  const extraStylesheets = linked.map((p) => path.relative(process.cwd(), p).split(path.sep).join('/'));

  const collect = (re) => uniq([...css.matchAll(re)].map((m) => m[1].trim().toLowerCase()));

  const fontSizes = collect(/font-size\s*:\s*([^;}\n]+)/g);
  const weights = collect(/font-weight\s*:\s*([^;}\n]+)/g);
  const colors = uniq([
    ...collect(/(?:^|[;{\s])color\s*:\s*([^;}\n]+)/g),
    ...collect(/background(?:-color)?\s*:\s*([^;}\n]+)/g),
  ]).filter((c) => !/^(transparent|inherit|currentcolor|none)$/.test(c));
  const spacing = uniq([
    ...collect(/(?:margin|padding)(?:-(?:top|right|bottom|left))?\s*:\s*([^;}\n]+)/g),
    ...collect(/(?:gap|row-gap|column-gap)\s*:\s*([^;}\n]+)/g),
  ]);
  const radii = collect(/border-radius\s*:\s*([^;}\n]+)/g);
  const shadows = collect(/box-shadow\s*:\s*([^;}\n]+)/g).filter((s) => s !== 'none');

  const external = [
    ...[...html.matchAll(/<(?:script|link|img|iframe)[^>]*(?:src|href)\s*=\s*["'](https?:)?\/\/[^"']+/gi)],
  ].length;

  return {
    file,
    bytes: fs.statSync(file).size,
    lines: html.split('\n').length,
    stylesheets: extraStylesheets,
    fontSizes,
    weights,
    colors,
    spacing,
    radii,
    shadows,
    external,
  };
}

function print(p) {
  const line = (label, arr) =>
    `  ${label.padEnd(10)} ${String(arr.length).padStart(3)}  ${arr.slice(0, 12).join(' · ')}${arr.length > 12 ? ' …' : ''}`;
  console.log(`\n=== ${p.file} ===`);
  console.log(`  体积       ${String(p.bytes).padStart(3)} 字节   行数 ${p.lines}`);
  console.log(line('字号', p.fontSizes));
  console.log(line('字重', p.weights));
  console.log(line('颜色', p.colors));
  console.log(line('间距', p.spacing));
  console.log(line('圆角', p.radii));
  console.log(line('阴影', p.shadows));
  console.log(`  外部资源   ${String(p.external).padStart(3)}  ${p.external ? '← 应该有 0 个' : '✓'}`);
}

// 直接跑才算命令行；被 import 时什么都不做
if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const files = process.argv.slice(2);
  if (!files.length) {
    console.error('用法: node tools/structure.mjs <file.html> [...]');
    process.exit(1);
  }
  for (const f of files) {
    if (!fs.existsSync(f)) { console.error(`跳过（不存在）: ${f}`); continue; }
    print(profile(f));
  }
}
