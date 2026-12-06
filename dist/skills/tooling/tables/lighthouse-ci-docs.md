<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# Lighthouse CI 官方文档 · 4 条（模块：工具与框架）

> 本表由 `core/tables.mjs` 生成，按 ID 字母序。这本书/这份规范贡献：lighthouserc 的 collect/assert/upload 与断言档位。
> 表里只有一行摘要；**要动手改的那 3–5 条**再去 `lookup` 取原文（断言、体征、修复、页码引文）。

| ID | 标题 | 概述 | 类型 |
| --- | --- | --- | --- |
| `TOOL-53` | lighthouserc 的三段：collect / assert / upload | 采集、判定、上报各归各段，阈值不属于 collect | 规则 P2 |
| `TOOL-54` | 断言键用审计 ID 或 `categories:<id>`，`error` 档才拦构建 | 键分审计与分类两层，档位不为 error 就拦不住 | 规则 P1 |
| `TOOL-55` | 断言分 `error` 与 `warn` 两档，别全塞 `error` | 全 error 把抖动审计变成天天红的噪音 | 建议 |
| `TOOL-56` | 每个 URL 跑多次，断言按中位数判定 | 单次跑分天生会抖，多次加 median 才守得住阈值 | 建议 |
