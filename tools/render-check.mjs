#!/usr/bin/env node
/**
 * render-check.mjs — 需要真渲染才能判的检查（T2）。
 *
 * 为什么单独一个工具：`scan.mjs` 只读源码，判不了尺寸、行盒、位置与时序。
 * 这 7 条（见 维护者的检测分类研究文档（不随包分发））必须让浏览器把页面排出来再量。
 *
 * 怎么把测量结果取回来（三条都试过才定下来）：
 *   - `--dump-dom`：Chrome 157 上已经不出任何输出（stdout 0 字节，各种组合都试了）。
 *   - `--window-size=375`：Windows 把窗口宽度钳到 ~512px，窄屏测不了。
 *   - 现在这套：本地起一个只监听 127.0.0.1 的静态服务，用 **两个 iframe** 并排铺出
 *     1280 与 375 两个视口，探针在 iframe 里量完 POST 回来。Chrome 只启动一次。
 *   启动器会 fork 后立刻 exit 0（浏览器本体还在跑），所以失败判定只能看「有没有回传」，
 *   不能看子进程退出码；收工后按唯一 profile 路径点名杀进程。
 *
 * 局限（先说清楚）：
 *   - 只量首屏；交互后才出现的内容看不到。
 *   - 只跑两个视口（1280 / 375），中间断点不管。
 *   - 绝对路径的静态资源（/css/x.css）拿不到——服务只映射目标文件所在目录。
 *   - 页面 JS 报错时探针照常上报，只是没量到的部分记为「跳过」，不算通过。
 *
 * 用法：
 *   node tools/render-check.mjs <file.html ...> [--json] [--min=P0] [--dump-meta]
 *   node tools/render-check.mjs --selftest          # 跑 eval/fixtures 里这 7 条的用例
 * 退出码：0 无 P0/P1 · 1 有 P0/P1 · 2 出错
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const JSON_OUT = args.includes('--json');
const SELFTEST = args.includes('--selftest');
const minArg = args.find((a) => a.startsWith('--min='));
const MIN = minArg ? minArg.split('=')[1] : 'P2';
const RANK = { P0: 0, P1: 1, P2: 2 };

const here = path.dirname(fileURLToPath(import.meta.url));
const atlasPath = [
  path.join(process.cwd(), 'dist', 'atoms.json'),
  path.join(here, '..', 'references', 'atoms.json'),
  path.join(here, '..', 'dist', 'atoms.json'),
].find((p) => fs.existsSync(p));
if (!atlasPath) {
  console.error('✗ 找不到 atoms.json，拒绝给出「没有命中」的结论。');
  process.exit(2);
}
const atomById = new Map();
for (const a of JSON.parse(fs.readFileSync(atlasPath, 'utf8')).atoms) atomById.set(a.id, a);

// 这个工具只负责这几条；别的 ID 出现在探针里就是漂移
const OWN = new Set(['CLREQ-06', 'TYPO-03', 'A11Y-02', 'USWDS-08', 'WCAG-01', 'WCAG-02', 'SPC-01']);
const VIEWPORTS = [['1280', 1280, 900], ['375', 375, 812]];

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

// ---------- 探针（跑在宿主页里，逐个 iframe 量） ----------
const PROBE = String.raw`
(function () {
  var REPORT = '__REPORT__';
  var out = { perVw: {}, probe: 'render-check/1' };

  function box() { return { atoms: {}, skipped: {}, meta: {} }; }

  function analyze(win, key) {
    var doc = win.document;
    var gcs = function (el) { return win.getComputedStyle(el); };
    var o = box();
    var add = function (id, msg) { (o.atoms[id] = o.atoms[id] || []).push({ msg: msg }); };
    var skip = function (id, why) { o.skipped[id] = why; };
    var tag = function (el) {
      var s = el.tagName.toLowerCase();
      if (el.id) return s + '#' + el.id;
      var c = (typeof el.className === 'string' ? el.className : '').trim().split(/\s+/)[0];
      return c ? s + '.' + c : s;
    };
    var shown = function (el) {
      var r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return false;
      var cs = gcs(el);
      return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity || '1') > 0.05;
    };
    var label = function (el) { return ((el.getAttribute('aria-label') || '') + ' ' + (el.textContent || '')).trim().slice(0, 24); };
    var num = function (v) { var n = parseFloat(v); return isFinite(n) ? n : null; };
    var distToRect = function (cx, cy, r) {
      var dx = Math.max(r.left - cx, 0, cx - r.right);
      var dy = Math.max(r.top - cy, 0, cy - r.bottom);
      return Math.sqrt(dx * dx + dy * dy);
    };

    // ---- WCAG-01 / WCAG-02：可点目标 24×24 与判定圆 ----
    (function () {
      var all = [].slice.call(doc.querySelectorAll(
        'a[href],button,input,select,textarea,summary,[role="button"],[role="link"],[role="checkbox"],[role="switch"],[role="tab"],[role="menuitem"],[tabindex]'
      )).filter(function (el) {
        if (el.tagName === 'INPUT' && (el.type || '').toLowerCase() === 'hidden') return false;
        return shown(el);
      });
      if (!all.length) { skip('WCAG-01', '页面上没有可点目标'); return; }
      var small = [];
      all.forEach(function (el) {
        // 行内链接（在句子里、与别的文字同行）不参与这条判定
        if (el.tagName === 'A' && gcs(el).display === 'inline') {
          var p = el.parentElement;
          var whole = p ? (p.textContent || '').trim() : '';
          var own = (el.textContent || '').trim();
          if (whole.length > own.length + 5) return;
        }
        var r = el.getBoundingClientRect();
        if (r.width < 24 || r.height < 24) small.push({ el: el, r: r });
      });
      small.slice(0, 8).forEach(function (s) {
        add('WCAG-01', tag(s.el) + ' 命中区 ' + Math.round(s.r.width) + '×' + Math.round(s.r.height) + 'px，小于 24×24');
      });
      if (small.length > 8) add('WCAG-01', '另有 ' + (small.length - 8) + ' 个欠尺寸目标未逐条列出');
      if (!small.length) return;
      var boxes = all.map(function (el) { return { el: el, r: el.getBoundingClientRect() }; });
      var pairs = 0;
      small.forEach(function (a) {
        var cx = a.r.left + a.r.width / 2, cy = a.r.top + a.r.height / 2;
        boxes.forEach(function (b) {
          if (b.el === a.el || pairs >= 6) return;
          if (distToRect(cx, cy, b.r) < 12) {
            pairs++;
            add('WCAG-02', tag(a.el) + ' 与 ' + tag(b.el) + ' 的 24px 判定圆相交');
          }
        });
      });
    })();

    // ---- CLREQ-06：数字与 %/℃/℉/‰ 不能被拆到两行 ----
    (function () {
      var re = /(\d[\d,.]*)\s*(%|℃|℉|‰)/g;
      var walker = doc.createTreeWalker(doc.body || doc.documentElement, win.NodeFilter.SHOW_TEXT);
      var found = 0, breaks = 0, node;
      while ((node = walker.nextNode())) {
        var t = node.nodeValue;
        if (!t || t.length < 2) continue;
        re.lastIndex = 0;
        var m;
        while ((m = re.exec(t))) {
          found++;
          var range = doc.createRange();
          try { range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length); } catch (e) { continue; }
          var rects = range.getClientRects();
          if (rects.length > 1) {
            var tops = {};
            for (var i = 0; i < rects.length; i++) tops[Math.round(rects[i].top)] = 1;
            if (Object.keys(tops).length > 1 && breaks < 5) {
              breaks++;
              add('CLREQ-06', '「' + m[0].trim() + '」被拆到两行：数字在上一行，单位在下一行');
            }
          }
        }
      }
      if (!found) skip('CLREQ-06', '页面上没有「数字 + % / ℃ / ℉ / ‰」的组合');
    })();

    // ---- SPC-01：容器内边距与首个子元素的上边距叠加 ----
    (function () {
      var hits = 0;
      var all = [].slice.call(doc.querySelectorAll('*')).slice(0, 3000);
      for (var i = 0; i < all.length && hits < 4; i++) {
        var el = all[i];
        if (el.children.length < 2) continue;
        var pad = num(gcs(el).paddingTop);
        if (!pad || pad < 4) continue;
        var first = el.firstElementChild;
        var mt = num(gcs(first).marginTop);
        if (mt && mt >= 8) {
          hits++;
          add('SPC-01', tag(el) + ' 有 ' + Math.round(pad) + 'px 上内边距，首个子元素 ' + tag(first) + ' 又带 ' + Math.round(mt) + 'px 上边距，两者叠加');
        }
      }
      if (!hits) skip('SPC-01', '没有「容器内边距 + 首元素上边距」的叠加');
    })();

    // ---- TYPO-03：把正文的行高比量出来（两个视口在工具侧比） ----
    (function () {
      var blocks = [].slice.call(doc.querySelectorAll('p,li,article,main p,.prose p')).filter(function (el) {
        return (el.textContent || '').trim().length >= 40 && shown(el);
      });
      if (!blocks.length) { skip('TYPO-03', '找不到成段的正文（≥40 字的 <p>）'); return; }
      blocks.sort(function (a, b) { return (b.textContent || '').length - (a.textContent || '').length; });
      var el = blocks[0];
      var cs = gcs(el);
      var fs = num(cs.fontSize);
      var lh = cs.lineHeight === 'normal' ? fs * 1.2 : num(cs.lineHeight);
      if (!fs || !lh) { skip('TYPO-03', '拿不到正文的字号或行高'); return; }
      o.meta.text = { tag: tag(el), font: fs, ratio: +(lh / fs).toFixed(3), width: Math.round(el.getBoundingClientRect().width) };
    })();

    // ---- USWDS-08：有错误汇总时，标题里要写出「出错」 ----
    (function () {
      var err = doc.querySelector('[role="alert"],[class*="error-summary"],[class*="errorlist"],[id*="error-summary"],[class*="errors"]');
      if (!err || !shown(err)) { skip('USWDS-08', '页面上没有可见的错误汇总（静态页不进入错误态）'); return; }
      var title = doc.title || '';
      o.meta.title = title;
      if (!/错误|出错|问题|Error/i.test(title)) {
        add('USWDS-08', '页面上有错误汇总，<title> 仍是「' + title.slice(0, 40) + '」，读屏重载后听不出提交失败');
      }
    })();

    // ---- A11Y-02：先拍快照，1.3 秒后再比（由调用方统一收尾） ----
    var car = doc.querySelector('[class*="carousel"],[class*="slider"],[class*="slides"],[class*="banner"],[class*="rotator"]');
    if (!car) skip('A11Y-02', '没有识别到轮播结构');

    return {
      view: o,
      carousel: car ? { el: car, before: car.innerHTML, doc: doc, query: function () { return [].slice.call(doc.querySelectorAll('button,[role="button"],a')); }, label: label } : null,
      finish: function () {
        if (!car) return;
        var changed = car.innerHTML !== arguments[0];
        o.meta.carousel = { changed: changed, before: (arguments[0] || '').slice(0, 40), after: car.innerHTML.slice(0, 40) };
        if (!changed) { skip('A11Y-02', '轮播结构在 1.3 秒内没有自己变化'); return; }
        var pause = [].slice.call(doc.querySelectorAll('button,[role="button"],a')).filter(function (el) {
          return /暂停|pause|停止|stop/i.test(label(el));
        });
        o.meta.carousel = { changed: true, pause: pause.length };
        if (!pause.length) add('A11Y-02', '轮播在 1.3 秒内自己换了内容，页面里找不到暂停控件');
      },
    };
  }

  function flush() {
    var body = JSON.stringify(out);
    try { if (navigator.sendBeacon && navigator.sendBeacon(REPORT, body)) return; } catch (e) {}
    try { fetch(REPORT, { method: 'POST', body: body, mode: 'no-cors', keepalive: true }).catch(function () {}); } catch (e) {}
  }

  function whenLoaded(f, cb) {
    try { if (f.contentDocument && f.contentDocument.readyState === 'complete') { cb(); return; } } catch (e) {}
    f.addEventListener('load', cb, { once: true });
  }

  function boot() {
    var names = ${JSON.stringify(VIEWPORTS.map((v) => v[0]))};
    var frames = names.map(function (n) { return document.getElementById('vp' + n); });
    var done = 0;
    var settled = [];
    frames.forEach(function (f, i) {
      whenLoaded(f, function () {
        try {
          settled[i] = analyze(f.contentWindow, names[i]);
          out.perVw[names[i]] = settled[i].view;
        } catch (e) {
          out.perVw[names[i]] = { atoms: {}, skipped: { __probe: '探针异常：' + (e && e.message ? e.message : e) }, meta: {} };
        }
        if (++done < frames.length) return;
        // 两个视口都量完：等 1.3 秒看轮播动不动
        var withCarousel = settled.filter(function (s) { return s && s.carousel; });
        if (withCarousel.length) {
          var befores = withCarousel.map(function (s) { return s.carousel.before; });
          setTimeout(function () {
            withCarousel.forEach(function (s, k) { try { s.finish(befores[k]); } catch (e) {} });
            flush();
          }, 1300);
        } else flush();
      });
    });
    setTimeout(function () { if (!done) { out.perVw.__timeout = true; flush(); } }, 8000);
  }

  if (document.readyState === 'complete') setTimeout(boot, 30);
  else addEventListener('load', function () { setTimeout(boot, 30); });
})();
`;

// 启动器 fork 完就退，浏览器本体还活着：按唯一 profile 路径点名杀掉，绝不碰用户自己的 Chrome。
function killBrowser(profile) {
  if (process.platform !== 'win32') return;
  const ps = `Get-CimInstance Win32_Process -Filter "Name='chrome.exe' OR Name='msedge.exe'" | Where-Object { $_.CommandLine -like '*${profile.replace(/'/g, "''")}*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`;
  try { spawnSync('powershell', ['-NoProfile', '-Command', ps], { stdio: 'ignore', timeout: 10000 }); } catch {}
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
};

// ---------- 跑一次渲染：本地服务 + 两个 iframe + 探针回传 ----------
function runOnce(file, timeoutMs = 30000) {
  return new Promise((resolve, reject) => {
    const abs = path.resolve(file);
    const dir = path.dirname(abs);
    const page = fs.readFileSync(abs, 'utf8');

    let settled = false;
    let child = null;
    let server = null;
    const stamp = `${process.pid}-${Math.random().toString(36).slice(2, 8)}`;
    const profile = path.join(os.tmpdir(), `dsh-render-${stamp}`);
    const png = path.join(os.tmpdir(), `dsh-render-${stamp}.png`);

    const cleanup = () => {
      killBrowser(profile);
      try { if (child) child.kill('SIGKILL'); } catch {}
      try { if (server) server.close(); } catch {}
      try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
      try { fs.rmSync(png, { force: true }); } catch {}
    };
    const done = (err, payload) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      cleanup();
      err ? reject(err) : resolve(payload);
    };
    const timer = setTimeout(() => done(new Error(`${timeoutMs}ms 内没等到探针回传（${path.basename(file)}）`)), timeoutMs);

    const host = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>render-check</title>
<style>html,body{margin:0;padding:0;background:#fff}iframe{position:absolute;top:0;border:0;background:#fff}</style></head>
<body>
${VIEWPORTS.map(([k, w, h], i) => `<iframe id="vp${k}" src="/__page" style="left:${i === 0 ? 0 : VIEWPORTS[0][1] + 10}px;width:${w}px;height:${h}px"></iframe>`).join('\n')}
<script>__PROBE__</script>
</body></html>`;

    server = http.createServer((req, res) => {
      const url = req.url || '/';
      if (req.method === 'POST' && url === '/__report') {
        let body = '';
        req.on('data', (c) => { body += c; });
        req.on('end', () => {
          res.writeHead(204, { 'Access-Control-Allow-Origin': '*' });
          res.end();
          let payload = null;
          try { payload = JSON.parse(body); } catch (e) { return done(new Error(`探针回传的不是 JSON：${body.slice(0, 120)}`)); }
          done(null, payload);
        });
        return;
      }
      if (url === '/') {
        const probe = PROBE.replace('__REPORT__', () => `http://127.0.0.1:${server.address().port}/__report`);
        res.writeHead(200, { 'Content-Type': MIME['.html'] });
        res.end(host.replace('__PROBE__', () => probe));
        return;
      }
      if (url === '/__page') {
        res.writeHead(200, { 'Content-Type': MIME['.html'] });
        res.end(page);
        return;
      }
      const rel = decodeURIComponent(url.split('?')[0]);
      const p = path.join(dir, rel.replace(/^[/\\]+/, ''));
      if (!p.startsWith(dir) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
        res.writeHead(404);
        res.end();
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(p).pipe(res);
    });

    server.on('error', (e) => done(e));
    server.listen(0, '127.0.0.1', () => {
      const url = `http://127.0.0.1:${server.address().port}/`;
      child = spawn(chrome, [
        '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
        `--user-data-dir=${profile}`,
        `--window-size=${VIEWPORTS[0][1] + VIEWPORTS[1][1] + 60},${VIEWPORTS[0][2] + 40}`,
        // 一次性模式：拍一张丢弃的图，Chrome 拍完自己退出；数据走探针回传
        '--virtual-time-budget=4000',
        `--screenshot=${png}`,
        url,
      ], { stdio: 'ignore' });
      child.on('error', (e) => done(e));
      // 启动器 fork 后立刻 exit 0，浏览器本体还在跑：这里**不能**当成失败
    });
  });
}

async function check(file) {
  let payload;
  const findings = [];
  const skipped = [];
  const merged = { atoms: {}, skipped: {}, meta: {} };
  try {
    payload = await runOnce(file);
  } catch (e) {
    return { findings, skipped: [`渲染失败：${e.message}`], meta: {} };
  }
  const per = payload.perVw || {};
  if (payload.perVw && payload.perVw.__timeout) skipped.push('宿主页 8 秒内没量完（iframe 一直没 load）');
  for (const [vw, part] of Object.entries(per)) {
    if (!part || typeof part !== 'object' || vw === '__timeout') continue;
    for (const [id, list] of Object.entries(part.atoms || {})) {
      for (const f of list) (merged.atoms[id] ||= []).push({ ...f, vw });
    }
    for (const [id, why] of Object.entries(part.skipped || {})) if (!merged.skipped[id]) merged.skipped[id] = why;
    if (part.meta && Object.keys(part.meta).length) merged.meta[`vw${vw}`] = part.meta;
  }

  // TYPO-03 要两个视口比：小屏没比桌面收紧，才算「停在桌面那档」
  const desk = merged.meta.vw1280?.text;
  const mob = merged.meta.vw375?.text;
  delete merged.atoms['TYPO-03'];
  if (desk && mob) {
    if (desk.ratio >= 1.5 && mob.ratio >= desk.ratio - 0.05) {
      (merged.atoms['TYPO-03'] ||= []).push({
        msg: `375px 下正文行高比仍是 ${mob.ratio}（桌面 ${desk.ratio}），行变短了行距没跟着收`,
        extra: { mobile: mob.ratio, desktop: desk.ratio },
      });
    }
  } else if (!merged.skipped['TYPO-03']) {
    merged.skipped['TYPO-03'] = '两个视口里至少有一个没量到正文';
  }

  const seen = new Set();
  for (const [id, list] of Object.entries(merged.atoms)) {
    if (!OWN.has(id)) { skipped.push(`探针吐出了不归它管的 ID：${id}`); continue; }
    const atom = atomById.get(id);
    if (!atom) { skipped.push(`atoms.json 里没有 ${id}`); continue; }
    for (const f of list) {
      const key = `${id}|${f.msg}`;
      if (seen.has(key)) continue;
      seen.add(key);
      findings.push({
        file, line: 0, id, severity: atom.severity || 'P2', title: atom.title, msg: f.msg, via: 'render', ...f.extra,
      });
    }
  }
  // 有命中的就不必再说「这条跳过了」：跳过是给没判出来的检查用的
  for (const [id, why] of Object.entries(merged.skipped)) {
    if (!merged.atoms[id]) skipped.push(`${id}：${why}`);
  }
  return { findings, skipped, meta: merged.meta };
}

// ---------- main ----------
if (SELFTEST) {
  // 渲染用例单独放一个目录：静态回归（scan-test）只认源码可判的那批，
  // 混在一起会让它把「要真渲染才判得了的 ID」当成未实现的 scanner 规则。
  const dir = path.join(process.cwd(), 'eval', 'fixtures', 'render');
  const ids = [...OWN];
  let failed = 0;
  console.log(`\n渲染检查回归：${ids.length} 条\n`);
  for (const id of ids) {
    const bad = path.join(dir, `${id}-violating.html`);
    const good = path.join(dir, `${id}-clean.html`);
    const problems = [];
    if (!fs.existsSync(bad)) problems.push('缺 -violating.html');
    if (!fs.existsSync(good)) problems.push('缺 -clean.html');
    let hit = null;
    if (fs.existsSync(bad)) {
      const r = await check(bad);
      hit = r.findings.filter((f) => f.id === id);
      if (!hit.length) problems.push(`违例文件没有命中（跳过：${r.skipped.filter((s) => s.startsWith(id)).join('；') || '无'}）`);
    }
    if (fs.existsSync(good)) {
      const r = await check(good);
      const extra = r.findings.filter((f) => f.id === id);
      if (extra.length) problems.push(`干净文件误报 ${extra.length} 处（${extra[0].msg}）`);
    }
    if (problems.length) failed++;
    console.log(`${problems.length ? '✗' : '✓'} ${id.padEnd(10)} ${problems.length ? problems.join('；') : (hit ? hit[0].msg : '通过')}`);
  }
  console.log(`\n${failed ? '✗' : '✓'} ${ids.length - failed}/${ids.length} 组通过\n`);
  process.exit(failed ? 1 : 0);
}

const files = args.filter((a) => !a.startsWith('--'));
if (!files.length) {
  console.error('usage: node tools/render-check.mjs <file.html ...> [--json] [--min=P0] [--dump-meta]');
  console.error('       node tools/render-check.mjs --selftest');
  process.exit(2);
}

let all = [];
const skippedAll = [];
for (const f of files) {
  if (!fs.existsSync(f)) { console.error(`不存在：${f}`); process.exit(2); }
  const r = await check(f);
  // 两段测量用的都是同一份探针，调试时把量到的原始数值打出来最有说服力
  if (args.includes('--dump-meta')) console.error(`meta ${f}: ${JSON.stringify(r.meta)}`);
  all = all.concat(r.findings);
  skippedAll.push(...r.skipped.map((s) => `${f}: ${s}`));
}
all = all.filter((f) => RANK[f.severity] <= RANK[MIN]);

const drift = [...new Set(all.map((f) => f.id))].filter((id) => !OWN.has(id));
if (drift.length) {
  console.error(`✗ 探针吐出了不归它管的 ID：${drift.join(', ')}`);
  process.exit(2);
}

if (JSON_OUT) {
  console.log(JSON.stringify({ files: files.length, findings: all, skipped: [...new Set(skippedAll)], via: 'render' }, null, 2));
} else {
  console.log(`渲染检查 ${files.length} 个文件，命中 ${all.length} 条（≥${MIN}）\n`);
  for (const f of all) console.log(`${f.severity} [${f.id}] ${f.file}\n    ${f.msg}\n    ${f.title}\n`);
  if (skippedAll.length) {
    console.log('— 跳过的检查（信息不足，不猜）—');
    for (const s of [...new Set(skippedAll)]) console.log(`  · ${s}`);
    console.log('');
  }
  if (!all.length) console.log('没有命中。注意：它量的是首屏与两个视口，滚动后才出现的内容看不到。');
}
process.exit(all.some((f) => f.severity === 'P0' || f.severity === 'P1') ? 1 : 0);
