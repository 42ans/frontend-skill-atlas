---
id: TYPO-03
type: rule
stance: suggestion
title: 小屏行短，行高可收到 1.2–1.3
summary: 手机上行长变短，沿用的 1.5 会显松散，断点里收一档
domain: typography
scope: [web]
platform: web
detect: render
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.120 / Ch.6 Responsive typography"
    relation: quote
    note: 短行不需要那么多行间呼吸，行高可下调
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

小屏上行长更短，行高可以从桌面的 1.5 往下收到 1.2–1.3；行距要跟着行长走，行长变短就不需要那么多行间呼吸。

## 为什么

原书给的理由就是行长：小屏的行更短，换行后眼睛要走的距离本来就短，不需要桌面那么大的行距，沿用 1.5 会显得过大。

## 体征

手机上正文还是桌面那条 1.5，一行只放得下二十来个字，段落看起来像被拉开的一串单行；一屏读不到两三句，读者要不停滚动，而桌面同样的行高在长行上刚刚好。

## 修复

在窄断点里覆盖行高：`@media (max-width: 40em) { body { line-height: 1.3 } }`，把桌面那条 1.5 收下来。（40em 断点为应用值，非原书。）收完要目视复核上下伸部有没有顶到一起，字体 x-height 大时 1.3 可能已经太紧。

## 正例反例

- 正例：桌面 `line-height: 1.5`，`max-width: 40em` 以下切到 1.3，行距与短行匹配。
- 反例：全站一条 1.5 继承到手机，行距明显大于字高，正文读起来像条目列表。

## 证据与边界

> "If you’re sticking with a typical line-height of 1.5, you might nudge it down to 1.2 or 1.3 on smaller screens" —— p.120

原书用的是「might nudge」（可以往下挪），不是必须；同页它给的实例是另一组按断点下调的字号与行高，说明 1.2–1.3 是它点名的区间，不是唯一解。行高还取决于字体本身（x-height、上伸下伸部，p.100），所以这条的前提是「行长确实变短了」，不是「屏幕小就该收」。
可检测性：需真渲染——行宽与行高比要按视口量，`render-check 脚本` 并排跑 1280 与 375 两个视口后比较。
