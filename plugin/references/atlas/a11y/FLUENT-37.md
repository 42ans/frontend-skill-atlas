---
id: FLUENT-37
type: rule
stance: constraint
title: 纯图标徽章也要有可访问名
summary: 徽章不是按钮，读屏也得知道它表达什么
domain: a11y
scope: [web]
platform: fluent
severity: P2
detect: scanner
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Badge / Accessibility"
    relation: quote
    note: 只有图标的徽章，信息须由 aria label 传达
    clause: "Badge / Accessibility"
    url: "https://fluent2.microsoft.design/components/web/react/core/badge/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

徽章如果只有一个图标，它承载的信息必须通过 aria label 传达。

## 为什么

原文把条件与手段写在一起：only an icon，就要用 aria label 把信息说出去。它没有规定 label 怎么写，也没说带文字的徽章要不要额外处理。

## 体征

收件箱旁的纯数字小圆点，读屏念出孤零零的「3」；状态徽章只有一个对勾或感叹号图形，念出来是空白或图形名；徽章整个没进无障碍树，用户不知道有未读。

## 修复

给徽章加 aria-label，写清它表达什么（例如「3 条未读」「需要注意」）；图标本身设 aria-hidden，别让它自带的符号名混进播报。纯装饰的小圆点直接从无障碍树里移除。

## 正例反例

正例：`<span class="badge" aria-label="3 条未读">3</span>`。反例：`<span class="badge">3</span>` 加一个 `<svg>` 感叹号，读屏只念「3」。

## 证据与边界

> "If a badge is only an icon, its information needs to be communicated with an aria label." —— Badge / Accessibility

边界：原文只针对「徽章只有一个图标」的情形；带可见文字的徽章不在内，也没有规定 aria-label 的措辞。可访问名称的一般要求见 IDP-05，本条是它在徽章上的具体化。纯装饰徽章（不承载信息）该怎么处理，原文未提，本条按「无信息就不必命名」处理（我们的推断）。
