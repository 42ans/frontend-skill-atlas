---
id: RU-LY-07
type: rule
stance: suggestion
title: 大元素在小屏要缩得更快
summary: 小屏上大字号降幅要大于正文字号，别按同一比例缩
domain: layout
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.94 / Ch.3 Layout and Spacing"
    relation: quote
    note: 原书说大屏上的大元素该缩得更快
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
大屏上比较大的元素，到小屏时要缩得比本来就比较小的元素更快。

## 为什么
原书算过这笔账：桌面正文 18px、标题 45px（2.5 倍关系），小屏正文降到 14px 时标题若仍是 2.5 倍就是 35px，太大；合适的标题大约 20–24px，只是正文的 1.5–1.7 倍（p.92–94）。所以小屏上大小元素之间的差距应该更小。

## 体征
375px 屏上 H1 仍是 45px、占三到四行；正文从 18px 缩到 14px，标题几乎没变，小屏上的标题/正文比例比桌面更夸张；按钮内边距跟着字号等比缩放，小按钮看起来像缩略图。

## 修复
在小屏断点单独给标题字号：桌面 45px 的标题降到 20–24px，正文 18px 只降到 14–16px（45px、18px 取自原书 p.92，20–24px、14px 取自原书 p.93，16px 一档为应用值，非原书）；不要用 em 或百分比让标题跟随正文，按钮内边距也按档位单独调，不随字号等比缩。

## 正例反例
正例：标题 24px、正文 16px，小屏比例约 1.5 倍。
反例：标题写 2.5em，正文降到 14px 后标题变成 35px，小屏上占满三行。

## 证据与边界
> "elements that are large on large screens need to shrink faster than elements that are already fairly small" —— p.94

原书把这条称为「一般规则」（as a general rule），不是定律。单行短标题、超大展示字（hero）本来就该占大比例；等宽字体表格里的数字排版也不适用。
