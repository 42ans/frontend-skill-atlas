---
id: FDP-04
type: rule
stance: suggestion
title: 错误信息要能被读屏就地念出
summary: 嵌进标签，聚焦时就听到，不必回头找摘要
domain: a11y
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.59 / Form Design Patterns"
    relation: quote
    note: 把错误并进字段标签，聚焦时即在上下文里听到
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
把字段级错误信息并入该字段的标签（或通过 `aria-describedby` 关联），让读屏用户在聚焦这个字段时就在上下文里听到错误，而不必返回页首去找摘要。

## 为什么
书的做法是把错误放进字段的标签结构里：字段获得焦点时，读屏用户会在上下文里听到这条信息，从而不必回头参照摘要（p.59）。摘要只解决「一次看全」，字段级错误要解决「改这一处时知道为什么」。

## 体征
错误只在页首摘要里出现，字段本身没有关联；读屏聚焦到出错字段时只念标签，不念错误；用户要记住摘要再回到字段。

## 修复
错误文本通过 `aria-describedby` 与控件关联（或在标签内注入），并在提交失败后把焦点移到错误摘要；两处内容必须一致。

## 正例反例
正例：聚焦「邮箱」时读屏念「邮箱，格式不正确，例：name@example.com」。
反例：只有页首一条「有 1 处错误」，字段本身毫无标记。

## 证据与边界
> "When the field is focused, screen reader users will hear the message in context, so they can freely move through the form without having to refer to the summary." —— p.59

边界：这不替代摘要——`FLUENT-10`（先汇总错误再逐字段标错）要求两者都在，一个是总览一个是就地说明。
