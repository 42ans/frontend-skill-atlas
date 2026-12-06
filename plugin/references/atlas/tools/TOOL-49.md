---
id: TOOL-49
type: check
stance: constraint
severity: P1
title: 覆盖 WCAG 层级要显式给两个 tag
summary: `withTags` 是限定范围，只给一个 tag 就只扫那一层
domain: tools
scope: [web]
platform: web
detect: scanner
source_tier: guideline
framework: "@axe-core/playwright@4.14.1"
snapshot: "2026-12-01"
evidence:
  - ref: axe-playwright-docs
    loc: "axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#withTags"
    relation: quote
    note: withTags 是白名单，不是追加
    clause: "AxeBuilder#withTags"
    url: "https://github.com/dequelabs/axe-core-npm/blob/v4.14.1/packages/playwright/README.md"
  - ref: axe-core-docs
    loc: "axe-core 文档 / axe.run / Options Parameter Examples / Run only Rules for an accessibility standard"
    relation: quote
    note: A 级与 AA 级是两个 tag，必须一起写
    clause: "axe.run > options > runOnly > type: tag"
    url: "https://github.com/dequelabs/axe-core/blob/v4.14.1/doc/API.md"
  - ref: axe-core-docs
    loc: "axe-core 文档 / Rule Descriptions / WCAG 2.2 Level A & AA Rules"
    relation: quote
    note: 默认关闭的规则说明「默认集合」不随合规目标走
    clause: "Rule Descriptions > WCAG 2.2 Level A & AA Rules"
    url: "https://github.com/dequelabs/axe-core/blob/v4.14.1/doc/rule-descriptions.md"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

用例里显式声明扫哪一层：`withTags(['wcag2a', 'wcag2aa'])` 两个 tag 一起给。只写 `withTags('wcag2a')` 只覆盖 A 级，AA 的成功准则一条都不会跑。

## 为什么

`withTags` 的说明是「把分析限定在给定 tag 的规则上」，它接受单个 tag 字符串或 tag 数组——也就是说这不是「在默认集合上追加」，而是「只留这些」。API 文档补了一句关键：要同时跑 WCAG 2.0 的 A 级和 AA 级，必须把两个 tag 都写出来。漏一个不是少扫一点，是整层没有。

默认集合也不能替你保证层级覆盖：文档写明 WCAG 2.2 的 A/AA 规则默认是关的，实验规则默认也是关的。合规目标（扫 2.0 还是 2.2、要不要 AAA）是每个项目自己的决定，测试里不写清，绿色就没有含义——下一次升级 axe-core，默认集合变了，你的覆盖也跟着变，而用例不会告诉你。

## 体征

`withTags('wcag2a')` 之后号称「AA 也扫了」；只写 `new AxeBuilder({ page })`，从没声明过层级；评审问「我们按哪一版 WCAG 扫」时答不上来；升级 axe-core 后测试结果不变，但规则条数变了。

## 修复

按项目声明的标准写 tag 数组：WCAG 2.0 A 加 AA 用 `withTags(['wcag2a', 'wcag2aa'])`，要更晚的层级再按文档的 tag 表加上 `wcag21a`、`wcag21aa`（同样是两个一起给）。把这份清单收进一个测试辅助函数，别在每个用例里各抄一遍。

## 正例反例

正例：`await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();`

反例：`await new AxeBuilder({ page }).withTags('wcag2a').analyze();` 然后在 PR 里写「WCAG AA 通过」。

## 证据与边界

> "Limits analysis to only those with the specified rule IDs. Accepts a String of a single tag or an Array of multiple tags." —— axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#withTags

> "To run both WCAG 2.0 Level A and Level AA rules, you must specify both" —— axe-core 文档 / axe.run / Options Parameter Examples

> "These rules are disabled by default, until WCAG 2.2 is more widely adopted and required." —— axe-core 文档 / Rule Descriptions / WCAG 2.2 Level A & AA Rules

边界：`withTags` 是白名单，会把 best-practice 规则（如 region、tabindex）一起排除——它们不是 WCAG 成功准则，但漏掉会漏真实问题。要两边都要，就分成两个用例各扫一遍，别在一个调用里假装都覆盖了。tag 表本身随版本增删（`wcag22aa` 这类就是新增的），升级时要回来对一遍。
