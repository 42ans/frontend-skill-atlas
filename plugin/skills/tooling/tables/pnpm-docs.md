<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# pnpm 10 官方文档 · 8 条（模块：工具与框架）

> 本表由 `core/tables.mjs` 生成，按 ID 字母序。这本书/这份规范贡献：依赖声明与 -D、dlx、frozen-lockfile、严格 node_modules。
> 表里只有一行摘要；**要动手改的那 3–5 条**再去 `lookup` 取原文（断言、体征、修复、页码引文）。

| ID | 标题 | 概述 | 类型 |
| --- | --- | --- | --- |
| `TOOL-29` | 开发依赖用 `pnpm add -D` | 装错栏位会让生产镜像带上测试与构建工具 | 规则 P2 |
| `TOOL-30` | 一次性命令用 `pnpm dlx` | 与 `npx` 对应；不落依赖、也不污染全局 | 规则 P2 |
| `TOOL-31` | CI 用 `--frozen-lockfile` | CI 里它默认就开；本地要显式加，别让锁文件被静默改写 | 规则 P2 |
| `TOOL-32` | 用到的包必须写进依赖 | pnpm 的布局只让声明的包可访问，兜底不是契约 | 规则 P2 |
| `TOOL-45` | 工作区内部依赖用 `workspace:` 协议 | 内部包写 `workspace:*`，pnpm 只认工作区里的那份 | 规则 P2 |
| `TOOL-46` | 按包跑脚本用 `--filter` 选包 | 选中的包才跑；多个 `--filter` 叠起来是并集 | 规则 P2 |
| `TOOL-47` | 多包共用的依赖版本写进 `catalog:` | 版本只写一处：工作区的 catalog 定值，包里引用 | 建议 |
| `TOOL-62` | 工作区成员要在 `pnpm-workspace.yaml` 的 `packages` 里声明 | 光有文件不够，不写 `packages` 工作区只剩根包 | 建议 |
