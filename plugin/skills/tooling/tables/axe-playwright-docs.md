<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# @axe-core/playwright 包文档 · 3 条（模块：工具与框架）

> 本表由 `core/tables.mjs` 生成，按 ID 字母序。这本书/这份规范贡献：Playwright 集成包的 AxeBuilder 链式 API。
> 表里只有一行摘要；**要动手改的那 3–5 条**再去 `lookup` 取原文（断言、体征、修复、页码引文）。

| ID | 标题 | 概述 | 类型 |
| --- | --- | --- | --- |
| `TOOL-48` | 测试里用 AxeBuilder 扫一遍并断言 violations | `analyze()` 拿结果，不按 violations 断言等于没测 | 检查 P1 |
| `TOOL-49` | 覆盖 WCAG 层级要显式给两个 tag | `withTags` 是限定范围，只给一个 tag 就只扫那一层 | 检查 P1 |
| `TOOL-50` | 排除第三方区域，不要整条关规则 | 误报要缩范围并写理由，否则最后只能整体关掉检测 | 检查 P2 |
