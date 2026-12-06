<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# ESLint 9 官方文档 · 4 条（模块：工具与框架）

> 本表由 `core/tables.mjs` 生成，按 ID 字母序。这本书/这份规范贡献：flat config 的配置文件形状、全局/非全局 ignores 与迁移。
> 表里只有一行摘要；**要动手改的那 3–5 条**再去 `lookup` 取原文（断言、体征、修复、页码引文）。

| ID | 标题 | 概述 | 类型 |
| --- | --- | --- | --- |
| `TOOL-67` | ESLint 的配置是项目根的 `eslint.config.js`，导出配置对象数组 | 一份数组，不是过去那种单个带 extends 的对象 | 建议 |
| `TOOL-68` | 旧 `.eslintrc` 在 v9 默认不加载，不是「已删除」 | flat config 是默认格式，旧格式要显式开启才读 | 建议 |
| `TOOL-69` | `ignores` 单独成一个配置对象，才是全局忽略 | 带 rules 的对象里写 ignores 只是那一段的排除 | 建议 |
| `TOOL-70` | `files`/`ignores` 用 minimatch，相对配置文件所在目录求值 | 相对基准是配置文件，不是当前目录；取反仍写 `!` | 建议 |
