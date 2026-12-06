#!/usr/bin/env node
/**
 * scan.mjs — 源码扫描器的命令行入口（引擎在 lib/core/scan/）。
 *
 * 这个文件只做一件事：把 argv 转给 lib/core/scan/cli.mjs，再用它的退出码退出。
 * 规则与解析在 lib/core/scan/scan.mjs（纯函数）与 lib/core/scan/rules/*.mjs；宿主调的是同一套。
 *
 * 用法：
 *   node scripts/scan.mjs <file.html|css ...>
 *   node scripts/scan.mjs --min=P0 src/
 *   node scripts/scan.mjs --json
 * 退出码：0 无 P0/P1 · 1 有 P0/P1 · 2 出错
 */
import { main } from '../lib/core/scan/cli.mjs';

process.exit(main(process.argv.slice(2)));
