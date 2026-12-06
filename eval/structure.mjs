import fs from 'node:fs';

const files = process.argv.slice(2);
if (!files.length) { console.error('usage: node eval/structure.mjs <file.html...>'); process.exit(1); }

const analyze = (text) => {
  const css = [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
  const body = text.replace(/<style[\s\S]*?<\/style>/gi, '');

  // 解析 CSS 变量：现代页面把字号/间距都存成 var(--x)，不解析就会数出 0
  const vars = new Map();
  for (const m of css.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)) vars.set(m[1], m[2].trim());
  const resolve = (v, d = 0) => {
    if (!v || d > 4) return v;
    const m = v.trim().match(/^var\(\s*(--[\w-]+)\s*(?:,\s*([^)]*))?\)$/);
    if (!m) return v.trim();
    return resolve((vars.get(m[1]) ?? m[2] ?? '').trim(), d + 1);
  };
  const px = (v) => {
    const m = String(v).trim().match(/^(-?[\d.]+)(px|rem|em)?$/);
    if (!m) return null;
    const n = parseFloat(m[1]);
    return m[2] === 'rem' || m[2] === 'em' ? n * 16 : n;
  };
  const decl = (prop) => [...css.matchAll(new RegExp(`${prop}\\s*:\\s*([^;}]+)`, 'g'))]
    .map((m) => resolve(m[1])).filter((v) => px(v) !== null).map(px);

  const uniq = (a) => [...new Set(a.map((n) => Math.round(n * 100) / 100))].sort((x, y) => x - y);
  const fontSizes = uniq(decl('font-size'));
  const spacing = uniq(decl('(?:padding|margin|gap)(?:-(?:top|right|bottom|left))?'));
  const nums = (re) => [...css.matchAll(re)].map((m) => parseFloat(m[1]));
  const lineHeights = uniq(nums(/line-height\s*:\s*([\d.]+)/g));
  const radii = uniq(nums(/border-radius\s*:\s*([\d.]+)px/g));

  const colors = new Set((css.match(/#[0-9a-fA-F]{3,8}\b/g) || []).map((c) => c.toLowerCase()));
  const hsl = (css.match(/hsla?\(/g) || []).length;
  const gradients = (css.match(/linear-gradient|radial-gradient/g) || []).length;
  const shadows = (css.match(/box-shadow/g) || []).length;

  const tag = (t) => (body.match(new RegExp(`<${t}\\b`, 'gi')) || []).length;
  const text_ = body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  return {
    'distinct font-size': fontSizes.length,
    'font sizes': fontSizes.join(' / '),
    'distinct line-height': lineHeights.length,
    'line-heights': lineHeights.join(' / '),
    'distinct spacing': spacing.length,
    'distinct radius': radii.length,
    'unique hex colors': colors.size,
    'hsl() uses': hsl,
    'gradients': gradients,
    'box-shadow': shadows,
    'sections': tag('section'),
    'forms': tag('form'),
    'buttons': tag('button'),
    'inputs': tag('input'),
    'nav': tag('nav'),
    'h1': tag('h1'),
    'h2': tag('h2'),
    'text chars': text_.length,
  };
};

const rows = files.map((f) => ({ f, s: analyze(fs.readFileSync(f, 'utf8')) }));
const keys = Object.keys(rows[0].s);
const w = Math.max(...keys.map((k) => k.length));
for (const k of keys) {
  console.log(`${k.padEnd(w)}  ${rows.map((r) => String(r.s[k]).padStart(28)).join('')}`);
}
console.log(`${'file'.padEnd(w)}  ${rows.map((r) => r.f.split(/[\\/]/).pop().padStart(28)).join('')}`);
