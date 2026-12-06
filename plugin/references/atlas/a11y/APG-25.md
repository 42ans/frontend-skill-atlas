---
id: APG-25
type: rule
stance: constraint
title: 说明放描述，别塞名字
summary: 格式要求写进标签，读屏每经过一次就念一遍长句
domain: a11y
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "What ARE Accessible Names and Descriptions?"
    relation: quote
    note: 说明与格式要求这类附加信息，由描述承载
    clause: "APG — What ARE Accessible Names and Descriptions?"
    url: "https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

元素需要挂额外说明（比如输入框要什么格式）时，这份信息由描述承载。

## 为什么

引文把描述定位成挂附加信息的地方，举的例子正是输入框的格式要求。名称和描述是两个播报时机：名字每次经过都念，描述按需念（机制推断：所以格式要求塞进名字，等于每次经过都要听一遍）。后果是扫读变慢，真正要认的那个词被长句淹掉。

## 体征

- 标签写成「手机号（11 位，不带空格）」，控件列表里每一项都拖着一段要求。
- 错误提示、格式说明全写进 `aria-label`，读屏一次念出整句。
- 输入框下方的说明文字是可见的，但没关联，读屏直接跳过。

## 修复

说明单独写成一个元素，用 `aria-describedby` 指过去：`aria-describedby="hint-tel"` 配 `<p id="hint-tel">11 位数字，不带空格</p>`。

## 正例反例

正例：`<input aria-describedby="hint">` 配 `<p id="hint">11 位数字</p>`。
反例：`<input aria-label="手机号 11 位数字 不带空格">`。

## 证据与边界

> "Authors supply a description when there is a need to associate additional information with an element, such as instructions or format requirements for an input field." —— APG — What ARE Accessible Names and Descriptions?

边界：引文只说描述该承载额外信息，没说名称里一个补充词都不许带；也没说描述该多长、什么时候念。哪个词算「名称」、哪个算「说明」，它没给判据——我们的推断是：认出控件是什么的词归名称，填之前才需要的规则归描述。相邻：APG-20 管名称的取词，本条管另一条通道；IDP-12 管「说明有没有关联上」，本条管「哪些信息该走说明」，两者一个查关联、一个查分工。对话框的主旨说明、表格的 caption 都走这条通道，是同一句在别的控件上的落地，未另立条目。
