---
name: tooling
description: 动框架、构建链、测试与配置时用它——React 19 入口与已移除 API、Next 15 的 Server/Client 边界·文件约定·环境变量、Vite 入口·VITE_·base、Tailwind v4 的写法变更、Vitest 环境与 CI、Playwright 断言·定位器·截图基线、axe 无障碍扫描、Lighthouse CI 预算、pnpm 依赖声明·workspace、ESLint 9 flat config、tsconfig 的 paths·verbatimModuleSyntax。用户说"白屏了/部署到子目录 404/测试怎么写/Tailwind 不生效/lint 不生效/别名找不到"时用它。不用于：界面排版（ui-design）、交互流程（ux-design）、框架无关的分层与数据流（无出处）。
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


# 工具与框架（tools）

只收**官方文档写明的「当前版本怎么写对」**与版本的硬变化（哪个 API 被移除、换成了什么）；不收「该选哪个框架」（选型没有可引用的资料），也不收框架无关的架构分层。每条带 `framework@version` 与抓取日期。

## 本模块有什么

<!-- ATLAS:INDEX -->

## 怎么用

1. 先确定版本（React 19 / Next 15 / Vite 7 / Tailwind 4 / Vitest 3 / Playwright 1.55 / pnpm 10 / ESLint 9 / TS 5），只看对得上的分区。
2. 读 `tables/<分区>.md`，挑 3–5 条与任务最像的（原文用 `atlas_lookup`）。
3. 改完调 `atlas_check`。

## 这个模块里最容易犯的

- **旧写法还在用**：`ReactDOM.render`/`hydrate` 在 React 19 已移除（`TOOL-11/12`）；CRA 的 `%PUBLIC_URL%` 在 Vite 里不替换（`TOOL-05`）。
- **拿环境变量当前缀**：Vite 只认 `VITE_`（`TOOL-07`）、Next 只认 `NEXT_PUBLIC_`（`TOOL-17`），带前缀的密钥等于公开。
- **Next 边界与文件约定**：整页 `'use client'` 把子组件全打进客户端包（`TOOL-16`）；`route.ts` 按方法名导出（`TOOL-33`）；`metadata` 不能从 client 文件出（`TOOL-34`）；`error.tsx` 自己必须是 Client Component（`TOOL-35`）。
- **Tailwind v4 还留着 v3 写法**：`@tailwind` 三行等于没引入（`TOOL-57`）；JS 配置要显式 `@config`（`TOOL-58`）；Vite 要换 `@tailwindcss/vite`（`TOOL-59`）。
- **测试看着在跑其实没跑**：文件名不合 `.test.`/`.spec.` 静默跳过（`TOOL-20`）；CI 里裸 `vitest` 会挂住（`TOOL-23`）；`vi.mock` 工厂读不到外面变量（`TOOL-42`）。
- **用固定等待代替断言**：`waitForTimeout` 只买来慢或偶发红（`TOOL-26`）；用例靠前一个的残留（`TOOL-41`）。
- **无障碍只做了「看起来没问题」**：axe 扫完要按 `violations` 断言（`TOOL-48`）；`withTags` 只给 A 级扫不到 AA（`TOOL-49`）。
- **预算没进 CI**：档位不设 `error` 拦不住（`TOOL-54`）；单次跑分会抖，取中位数（`TOOL-56`）。
- **依赖没写全**：pnpm 严格布局下漏声明会找不到（`TOOL-32`）；内部依赖用 `workspace:`（`TOOL-45`）；共用版本进 `catalog:`（`TOOL-47`）；`packages` 里漏了成员（`TOOL-62`）。
- **配置格式换了没跟着换**：v9 默认不读 `.eslintrc`（`TOOL-68`）；`ignores` 单独成对象才全局（`TOOL-69`）；`paths` 不改产物、别名要两边配（`TOOL-64`）；类型导入不写 `type` 会留进产物（`TOOL-66`）。

「建议」按情境取舍，「约束」才不许违反。
