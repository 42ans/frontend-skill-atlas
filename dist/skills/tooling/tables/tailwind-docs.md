<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# Tailwind CSS v4 官方文档 · 5 条（模块：工具与框架）

> 本表由 `core/tables.mjs` 生成，按 ID 字母序。这本书/这份规范贡献：v3→v4 的写法变更（CSS 入口、CSS-first 配置、Vite 接入、浏览器基线）。
> 表里只有一行摘要；**要动手改的那 3–5 条**再去 `lookup` 取原文（断言、体征、修复、页码引文）。

| ID | 标题 | 概述 | 类型 |
| --- | --- | --- | --- |
| `TOOL-57` | v4 只写 `@import "tailwindcss"`，三条 `@tailwind` 指令已移除 | 留着 `@tailwind base` 三条，在 v4 里等于没引入 | 检查 P1 |
| `TOOL-58` | v4 的主题配置写在 CSS 的 `@theme` 里，旧 JS 配置只能走 `@config` | JS 配置不再自动读取，旧文件要显式 @config 引入 | 规则 P1 |
| `TOOL-59` | Vite 项目接入 v4 用 `@tailwindcss/vite` 插件，不是 postcss 里的 `tailwindcss` | postcss 配置里那行 tailwindcss 在 v4 已不是插件 | 规则 P1 |
| `TOOL-60` | v4 只支持现代浏览器：Safari 16.4 / Chrome 111 / Firefox 128 | v4 依赖 @property 与 color-mix，旧浏览器整包不工作 | 反模式 P1 |
| `TOOL-61` | 任意值里引用 CSS 变量改用圆括号：`bg-(--brand)` | `bg-[--brand]` 在 v4 要写成 `bg-(--brand)` | 检查 P2 |
