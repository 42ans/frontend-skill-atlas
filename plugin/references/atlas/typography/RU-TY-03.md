---
id: RU-TY-03
type: rule
stance: constraint
title: 长文段落每行 45–75 字符
summary: 段落行宽限在 45–75 字符（Web 上约 20–35em）
domain: typography
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.114 / Keep your line length in check"
    relation: quote
    note: 最佳阅读体验对应 45–75 字符/行
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

为获得最好的阅读体验，段落宽度应能容纳每行 45 到 75 个字符。

## 为什么

原书：最常见的错误是让文字去适应布局而不是照顾阅读，结果行总是太长；行越长，眼睛换行时横向跳得越远，越容易看丢行。

## 体征

1440px 宽的容器里正文一行横跨 120 个以上字符；读第二行时要回头找行首，或者不小心把同一行读两遍。

## 修复

给正文列单独限宽（书里给的 20–35em 直接可用；也可以写 `max-width: 65ch`，这个值是应用值，非原书）；正文与图片、宽组件混排时，仍然只对段落限宽，让图片溢出到更宽的容器里。

## 正例反例

- 正例：正文列 `max-width: 32em`，hero 图可以铺满 1200px。
- 反例：正文容器跟着 1200px 栅格走，一行 140 字符，段落读起来像在看表格。

## 证据与边界

> "make your paragraphs wide enough to fit between 45 and 75 characters per line" —— p.114
> "A width of 20-35em will get you in the right ballpark" —— p.114

限定：原书紧接着说略宽于 75 字符「有时也行」，但把它自己标成 risky territory（p.115）；窄于 45 字符它没有讨论，所以这条不覆盖短文案列。
