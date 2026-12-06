---
id: TOOL-48
type: check
stance: constraint
severity: P1
title: 测试里用 AxeBuilder 扫一遍并断言 violations
summary: `analyze()` 拿结果，不按 violations 断言等于没测
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@axe-core/playwright@4.14.1"
snapshot: "2026-12-01"
evidence:
  - ref: axe-playwright-docs
    loc: "axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder"
    relation: quote
    note: 构造参数被文档写死为 Playwright 的 page 实例
    clause: "AxeBuilder({ page })"
    url: "https://github.com/dequelabs/axe-core-npm/blob/v4.14.1/packages/playwright/README.md"
  - ref: axe-playwright-docs
    loc: "axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#analyze()"
    relation: quote
    note: analyze 的职责是交回错误或结果对象
    clause: "AxeBuilder#analyze()"
    url: "https://github.com/dequelabs/axe-core-npm/blob/v4.14.1/packages/playwright/README.md"
  - ref: axe-core-docs
    loc: "axe-core 文档 / axe.run / Results Object / result arrays"
    relation: quote
    note: violations 的定义就是「失败了哪些元素」
    clause: "axe.run > Results Object > violations"
    url: "https://github.com/dequelabs/axe-core/blob/v4.14.1/doc/API.md"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

Playwright 测试里用 `@axe-core/playwright` 的 `new AxeBuilder({ page }).analyze()` 扫当前页面，并把返回结果的 `violations` 当断言对象：非空就失败。只把 `results` 打进日志不算测过。

## 为什么

README 把 `AxeBuilder` 的构造参数写死为 Playwright 的 page 实例，`analyze()` 的职责是「做分析并把错误或结果对象交回来」。结果对象里 `violations` 的定义是「哪些元素没通过规则」。两句合起来就是：扫描跑完了，但没有人对 `violations` 做断言，报告只存在于日志里，CI 不会因为无障碍问题变红——这和无障碍本身没关系，是测试没有失败通道。

另一个容易漏的点：`analyze()` 会把注入失败、页面跳走这类错误交回来。只写 `await` 不接错误，测试会以「超时」或「undefined」的方式红，看起来像扫描器坏了，实际是错误没被分类。

## 体征

测试里只有 `console.log(results)` 或 `expect(results).toBeTruthy()`；断言了 `results.passes.length > 0`；页面明显缺 `alt`、缺 `label` 时用例照样绿；`new AxeBuilder({ page }).analyze()` 前面没有 `await`，断言的是一个 Promise 对象。

## 修复

写成 `const results = await new AxeBuilder({ page }).analyze();` 再 `expect(results.violations).toEqual([]);`。失败时想直接看懂原因，就把 `violations` 映射成 `id` 加 `help` 的字符串数组再断言，别只打印整个对象。

## 正例反例

正例：`await page.goto('/settings'); const r = await new AxeBuilder({ page }).analyze(); expect(r.violations).toEqual([]);`

反例：`const r = new AxeBuilder({ page }).analyze(); console.log(r);`——既没等结果，也没有断言。

## 证据与边界

> "Constructor for the AxeBuilder helper. You must pass an instance of Playwright as the first argument." —— axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder

> "Performs analysis and passes any encountered error and/or the result object." —— axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#analyze()

> "These results indicate what elements failed the rules" —— axe-core 文档 / axe.run / Results Object / result arrays

边界：README 的示例是独立脚本、只 `console.log(results)`，它没规定断言写法；本条说的是「既然放进测试，就要让 violations 有失败通道」，断言形态（整体 `toEqual([])` 还是逐条带 message）由项目定。另外 `analyze()` 只看扫描那一刻的 DOM：模态框、菜单没打开就扫不到，扫描前要先把页面点到目标状态（见 TOOL-51）。
