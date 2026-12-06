---
id: TOOL-50
type: check
stance: constraint
severity: P2
title: 排除第三方区域，不要整条关规则
summary: 误报要缩范围并写理由，否则最后只能整体关掉检测
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@axe-core/playwright@4.14.1"
snapshot: "2026-12-01"
evidence:
  - ref: axe-playwright-docs
    loc: "axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#exclude"
    relation: quote
    note: exclude 只把选择器加进「不分析的元素」列表
    clause: "AxeBuilder#exclude"
    url: "https://github.com/dequelabs/axe-core-npm/blob/v4.14.1/packages/playwright/README.md"
  - ref: axe-playwright-docs
    loc: "axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#disableRules"
    relation: quote
    note: disableRules 跳过的是整条规则，不是某块区域
    clause: "AxeBuilder#disableRules"
    url: "https://github.com/dequelabs/axe-core-npm/blob/v4.14.1/packages/playwright/README.md"
  - ref: axe-playwright-docs
    loc: "axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#options"
    relation: quote
    note: options 会覆盖 withRules / withTags 这类链式配置
    clause: "AxeBuilder#options"
    url: "https://github.com/dequelabs/axe-core-npm/blob/v4.14.1/packages/playwright/README.md"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

不由本页负责的区域（第三方嵌入、广告位、供应商注入的 widget），用 `exclude('.selector')` 缩范围；只有确认整条规则对本项目不适用时才 `disableRules('rule-id')`。两种调用旁边都要写清理由：哪一家、为什么不可控、谁能删。

## 为什么

README 把两件事分得很清：`exclude` 是「把 CSS 选择器加进不分析的元素列表」，`disableRules` 是「跳过对给定规则的验证」。前者缩的是范围——同一页其他部分照扫；后者关的是整条规则——所有元素都不再看。误报最常见的处理错位，就是在该用前者的地方用了后者：一条规则被整条静音，此后同类真问题也一起消失。

排除本身不是问题，没有理由的排除才是。链条上就一行 `.exclude(...)`，半年后没人知道那个选择器为什么在；下一次误报来时，最省事的动作就是把整块检测注释掉——这就是「误报让人整体关掉检测」的路径。

## 体征

`disableRules('color-contrast')` 后面没有任何注释；exclude 的选择器是 `#app`、`body` 这种整页范围；被排除的组件已换成自有实现，排除还在；排除清单散落在各个用例里。

## 修复

第三方区域写成 `new AxeBuilder({ page }).exclude('.third-party-widget').analyze()`，上一行注释写清「供应商嵌入、DOM 不可控、由谁跟进」。规则级豁免用 `disableRules('rule-id')` 时同样注释，并附豁免记录链接。排除清单集中一处，别散在用例里。

## 正例反例

正例：`new AxeBuilder({ page }).exclude('.cookie-consent iframe')`，注释写「同意管理组件由第三方注入，等供应商修」。

反例：`disableRules('color-contrast')`，理由是「它老是报」。

## 证据与边界

> "Add a CSS selector to the list of elements to exclude from analysis" —— axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#exclude

> "Skips verification of the rules provided." —— axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#disableRules

> "Will override any other configured options." —— axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#options

边界：文档只规定 API 语义（exclude 缩范围、disableRules 跳规则），不规定「什么时候该排除」「注释怎么写」——后半句是本条给的工程约定，不是上游要求。exclude 也不能替代修：第三方组件如果在自有页面里可配置（标题、alt、对比度），先去配置。`options()` 会覆盖之前的 `withRules`/`withTags`，两套写法别混着用，否则你以为的扫描范围可能没生效。
