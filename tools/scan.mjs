#!/usr/bin/env node
/**
 * scan.mjs — 源码扫描器的命令行入口（引擎在 core/scan/）。
 *
 * 这个文件只做一件事：把 argv 转给 core/scan/cli.mjs，再用它的退出码退出。
 * 规则与解析在 core/scan/scan.mjs（纯函数）与 core/scan/rules/*.mjs；宿主调的是同一套。
 *
 * 用法：
 *   node tools/scan.mjs <file.html|css ...>
 *   node tools/scan.mjs --min=P0 src/
 *   node tools/scan.mjs --json
 * 退出码：0 无 P0/P1 · 1 有 P0/P1 · 2 出错
 */
import { main } from '../core/scan/cli.mjs';

process.exit(main(process.argv.slice(2)));
