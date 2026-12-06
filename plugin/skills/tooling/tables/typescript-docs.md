<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# TypeScript 5 官方文档（tsconfig 参考） · 4 条（模块：工具与框架）

> 本表由 `core/tables.mjs` 生成，按 ID 字母序。这本书/这份规范贡献：moduleResolution / paths / baseUrl / verbatimModuleSyntax 的语义。
> 表里只有一行摘要；**要动手改的那 3–5 条**再去 `lookup` 取原文（断言、体征、修复、页码引文）。

| ID | 标题 | 概述 | 类型 |
| --- | --- | --- | --- |
| `TOOL-63` | 经打包器产出的前端项目把 `moduleResolution` 设成 `"bundler"` | 打包器解析要用 bundler 模式，相对导入不写扩展名 | 建议 |
| `TOOL-64` | `paths` 不改变 tsc 的输出，别名必须在打包器里成对配 | `paths` 只影响解析，运行时映射得由打包器提供 | 建议 |
| `TOOL-65` | 为 `paths` 找基准不必设 `baseUrl` | `baseUrl` 是给 AMD 的，paths 已不再需要它 | 建议 |
| `TOOL-66` | 开 `verbatimModuleSyntax` 后，类型导入必须写 `type` 修饰符 | 带 type 的被整个丢掉，不带的一律留在产物里 | 建议 |
