#!/usr/bin/env node
/**
 * watch-plugin.mjs — 改源码就重打包 `plugin/`，把 DSH 官方的热更新链路接上。
 *
 * 为什么要做成脚本而不是「改完手动跑一次」：DSH 的热更新是**按磁盘产物**判定的，不认源码。
 *   - 浏览器那一半（`lib/client.js`）：`dsh-client-hmr` 轮询每个包入口产物的 mtime/ctime/size，
 *     变了就推一帧 `rebuilt`，已打开的页面把这块插件原地换掉，**不用刷新页面**；
 *   - Host 那一半（`lib/index.js`）：`dsh-hmr` 在下次 profile 重新组合时比对已加载文件，
 *     变了就换模块并重启该条目，**不用重启 DSH**。
 * 两条链路的输入都是 `plugin/` 里的文件，所以「源码 → plugin/」这一段必须自动跑。
 *
 * 用法：
 *   node tools/watch-plugin.mjs        # 常驻，Ctrl-C 退出
 *   pnpm dev:plugin
 *
 * 注意：它只负责重打包。浏览器里能不能换掉，取决于 `dsh-client-hmr` 在跑（Web 组合默认挂载）；
 * Host 半的生效时机取决于 HMR 的重新组合（改 profile 配置、装/停插件都会触发）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const BUILD = path.join(ROOT, 'tools', 'build-plugin.mjs');

/** 需要盯的目录：源（core / adapters / assets/brand）与数据（atlas / modules / cases / dist）。 */
const WATCHED = ['core', 'adapters/dsh', 'assets/brand', 'atlas', 'modules', 'cases', 'dist'];
/** 合并写事件的窗口（毫秒）。编辑器保存一次常常产生好几次事件。 */
const DEBOUNCE = 300;

let running = null;
let queued = false;
let timer = null;

/** 跑一次打包；正在跑就记一个「待跑」，结束后补一次。 */
function build(reason) {
  if (running) {
    queued = true;
    return;
  }
  const started = Date.now();
  running = spawn(process.execPath, [BUILD], { cwd: ROOT, stdio: 'inherit' });
  running.on('close', (code) => {
    running = null;
    const took = ((Date.now() - started) / 1000).toFixed(1);
    if (code === 0) {
      console.log(`\n[watch] ${new Date().toLocaleTimeString('zh-CN', { hour12: false })} 重打包完成 ${took}s（${reason}）`);
      console.log('[watch] 浏览器那一半由 dsh-client-hmr 自动替换；Host 那一半等下一次 profile 重组（改配置/装停插件都会触发）。');
    } else {
      console.error(`\n[watch] 打包失败（退出码 ${code}），改完再看。`);
    }
    if (queued) {
      queued = false;
      build('补跑');
    }
  });
}

/** 收一批事件后只打一次包。 */
function schedule(reason) {
  clearTimeout(timer);
  timer = setTimeout(() => build(reason), DEBOUNCE);
}

const watched = [];
for (const rel of WATCHED) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) continue;
  try {
    // Windows 与 macOS 支持 recursive；Linux 会在调用时抛错，退化成只盯目录本身。
    const watcher = fs.watch(abs, { recursive: true }, (_event, file) => {
      schedule(`${rel}${file ? `/${file.split(path.sep).join('/')}` : ''}`);
    });
    watched.push(rel);
    watcher.on('error', (error) => { console.error(`[watch] ${rel} 监听出错：${error.message}`); });
  } catch (error) {
    console.error(`[watch] 盯不了 ${rel}（${error.message}），这个目录的改动要手动 pnpm plugin。`);
  }
}

if (!watched.length) {
  console.error('[watch] 一个目录都没盯上，检查是不是在仓库根跑的。');
  process.exit(1);
}

console.log(`[watch] 盯 ${watched.length} 个目录：${watched.join(', ')}`);
console.log('[watch] 先打包一次，之后按改动重跑。Ctrl-C 退出。');
build('首次');
