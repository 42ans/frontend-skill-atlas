---
id: WCAG-05
type: rule
stance: constraint
severity: P1
title: 用户改行距字距后内容不能被切
summary: 覆盖字距词距后文字被裁或叠在一起，就是失败
domain: a11y
scope: [web]
platform: web
detect: render
source_tier: standard
evidence:
  - ref: wcag
    loc: "SC 1.4.12 Text Spacing（normative text）"
    relation: quote
    note: 覆盖四个间距属性且不改别的属性时不得丢内容
    clause: "SC 1.4.12 Text Spacing"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing"
  - ref: wcag
    loc: "SC 1.4.12 Text Spacing（normative text）"
    relation: quote
    note: 要求是能承受覆盖，不是把值写死
    clause: "SC 1.4.12 Text Spacing"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing"
  - ref: wcag
    loc: "SC 1.4.12 Text Spacing（normative text）"
    relation: quote
    note: 行高下限是 1.5 倍字号
    clause: "SC 1.4.12 Text Spacing"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

用户把行高、段距、字距、词距覆盖成规范给的四个下限、且不改其他样式时，内容与功能都不能丢：文字不能被裁掉，也不能压到别的元素上。

## 为什么

四个下限（行高 1.5 倍字号、段距 2 倍、字距 0.12 倍、词距 0.16 倍）是用户侧覆盖的**基准**，不是作者该写死的值。规范反复强调这一点：作者既不该挡住用户覆盖，也要保证覆盖之后不出现「文字被切」或「文字重叠」那两种崩坏（Understanding 的图 1–3 就是这两种）。McLeish 的字距研究是这些数值的来源——超过某个点读速就不再涨，所以取的是下限而非「越大越好」。

## 体征

应用字距覆盖后，按钮里第二个字被裁掉一半；两行标题叠到下面那段正文上；导航项高度写死，行高调大后各行的字互相压住；卡片标题只显示到省略号且没有展开途径；同一页面里有的区块重排正常、有的区块文字溢出后被隐藏溢出悄悄吃掉。

## 修复

把单行写死的固定高度、固定行高换成无单位行高与最小高度；容器不要靠裁剪来兜溢出；截断处必须给「聚焦或点击后可看全文」的通路；用一份用户样式表把四个下限覆盖一遍再做回归（行高至少 1.5 倍字号，其余三个下限同理），覆盖时只改这四个属性，不要顺手改别的。

## 正例反例

正例：按钮用最小高度、行高无单位，覆盖后按钮变高、文字完整。
反例：按钮写死高度并用隐藏溢出裁掉多余部分，覆盖后只剩半行字。

## 证据与边界

> "no loss of content or functionality occurs by setting all of the following and by changing no other style property" —— SC 1.4.12 Text Spacing
> "Content is not required to use these text spacing values." —— SC 1.4.12 Text Spacing
> "Line height (line spacing) to at least 1.5 times the font size" —— SC 1.4.12 Text Spacing

边界：规范不要求作者把正文设成这四个值，也不要求提供调节间距的界面——不提供不算失败，只有「用户覆盖后坏掉」才算。语言或文字系统不使用某个属性时（例如日文不设段后距），该属性不适用，只要求其余属性不破版。PDF 这类非标记语言实现的格式不在适用范围内；视频内嵌字幕、图片文字、canvas 画的字按图片文字处理，同样不适用。省略号截断本身不算失败，前提是全文仍能取到。
