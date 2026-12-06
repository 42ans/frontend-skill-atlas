#!/usr/bin/env node
/**
 * trim.mjs — 把整页截图底部的大片空白裁掉（只裁连续同色区域）。
 *
 * 为什么需要：截图高度是估的，短页面会在底部留一屏白，并排看时把有用的部分挤小。
 * 只做「从底部往上，连续与背景同色」的裁剪，不改变内容。
 *
 * 用法：node tools/trim.mjs shot1.png [shot2.png ...] [--pad=24]
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadImage, createCanvas } from '@napi-rs/canvas';

const args = process.argv.slice(2);
const padArg = args.find((a) => a.startsWith('--pad='));
const PAD = padArg ? Number(padArg.split('=')[1]) : 24;
const hArg = args.find((a) => a.startsWith('--height='));
const FORCE = hArg ? Number(hArg.split('=')[1]) : null;
const files = args.filter((a) => !a.startsWith('--'));
if (!files.length) { console.error('usage: node tools/trim.mjs <img.png...> [--pad=24]'); process.exit(2); }

for (const f of files) {
  const img = await loadImage(fs.readFileSync(f));
  const { width, height } = img;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, width, height).data;

  const at = (x, y) => { const i = (y * width + x) * 4; return [data[i], data[i + 1], data[i + 2]]; };
  // 页面背景常是渐变/有噪点纹理：用「行内中位数 + 显著差异像素占比」判断
  const rowHasContent = (y) => {
    const vals = [];
    for (let x = 0; x < width; x += 7) vals.push(at(x, y));
    const med = [0, 1, 2].map((c) => {
      const s = vals.map((v) => v[c]).sort((a, b) => a - b);
      return s[Math.floor(s.length / 2)];
    });
    let diff = 0;
    for (const v of vals) {
      if (Math.abs(v[0] - med[0]) > 25 || Math.abs(v[1] - med[1]) > 25 || Math.abs(v[2] - med[2]) > 25) diff++;
    }
    return diff / vals.length > 0.004; // 超过 0.4% 的像素明显不同，才算有内容
  };

  let last = height - 1;
  while (last > 0 && !rowHasContent(last)) last--;
  const cut = FORCE ? Math.min(height, FORCE) : Math.min(height, last + 1 + PAD);
  if (cut >= height - 8) { console.log(`= ${path.basename(f)} 无需裁剪 (${width}×${height})`); continue; }

  const out = createCanvas(width, cut);
  out.getContext('2d').drawImage(canvas, 0, 0, width, cut, 0, 0, width, cut);
  fs.writeFileSync(f, out.toBuffer('image/png'));
  console.log(`✓ ${path.basename(f)}  ${width}×${height} → ${width}×${cut}`);
}
