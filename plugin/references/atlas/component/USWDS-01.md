---
id: USWDS-01
type: rule
stance: constraint
title: 必填符号要配一句图例
summary: 星号不是自明的，顶部要说它是什么意思
domain: component
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
conflicts:
  - "govuk-design-system / Patterns > Question pages: Never mark mandatory fields with asterisks."
evidence:
  - ref: uswds
    loc: "Form > Identifying required fields"
    relation: quote
    note: 星号必须配表单顶部的文字说明
    clause: "Form > Identifying required fields > Use text descriptions"
    url: "https://designsystem.digital.gov/components/form/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用符号标必填时，表单一开头要给一句说明这个符号的含义，别让用户去猜星号是必填还是脚注。

## 为什么
USWDS 说红色星号本身不自明，要和表单顶部的一段文字说明合起来用，用户才知道它代表「必填」；同一节里，可选字段则把「（optional）」写进标签，让能跳过哪些项一眼可见。

## 体征
每个标签后面都挂一个红色星号，但页面顶部、表单标题周围没有任何解释；或者相反：只标了必填，可选字段毫无标记，用户看不出还能跳过。

## 修复
表单顶部加一行图例，例如「标有红色星号（*）的为必填项」；每个控件补 `required` 属性；可选字段的标签末尾加「（可选）」，不要靠留空表示。

## 正例反例
正例：表单开头一行「标 * 的为必填」，标签「邮箱 *」，另一栏「电话（可选）」。
反例：八栏全带 *，页面没有任何地方解释 * 是什么。

## 证据与边界
> "Combine red asterisks ( * ) with a text description at the top of the form instructing the user of its meaning." —— USWDS / Form

边界：USWDS 明确把「只有一个字段的表单」列为例外，不必标必填。与 GOV.UK 的做法相反——GOV.UK 的 Question pages 明文写「Never mark mandatory fields with asterisks」，只给可选字段加「(optional)」，其姓名模式还说不该在标签里写「(optional)」。两边都是政府设计系统、各有测试依据，这里照录不裁决：采用哪边取决于你的服务面向谁、以及机构内部有没有统一的标记规范。
