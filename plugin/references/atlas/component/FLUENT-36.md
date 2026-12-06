---
id: FLUENT-36
type: rule
stance: constraint
title: 字段禁用只灰控件，别连标签一起灰
summary: 标签还要读得清，否则用户不知道这行是什么
domain: component
scope: [web]
platform: fluent
severity: P2
detect: render
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Field / Disabled"
    relation: quote
    note: 只有表单控件本体呈现禁用外观
    clause: "Field / Disabled"
    url: "https://fluent2.microsoft.design/components/web/react/core/field/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

字段被禁用时，只有表单控件本身显示为禁用，标签不跟着变成禁用外观。

## 为什么

原文用 only 划清了范围：出现禁用外观的是 the form component，不是整个字段。它没有说明理由，也没规定标签该保持什么颜色。

## 体征

禁用的输入框连同标签一起降到很低的透明度，整行糊成一片；用户分不清被禁用的是哪个字段，标签文字也读不出来；整个表单区被包进一个 `opacity: .4` 的容器里。

## 修复

禁用样式只作用在 `input`/`select` 本体（底色、文字、边框）；标签保持正常前景色与对比度，必要时另加一行说明为什么不可用。别用整块容器的透明度来表现禁用。

## 正例反例

正例：标签仍是正常深灰，输入框底色变浅、文字变淡。反例：整个 `field` 容器加 `opacity: .4`，标签和输入框一起淡掉。

## 证据与边界

> "If a field is disabled, only the form component will appear disabled." —— Field / Disabled

边界：原文只说控件单独呈现禁用态，没有规定标签保持多高的对比——可读性下限仍按通用对比要求（见 RU-CL-05）。它也不涉及禁用控件能不能被聚焦，那是另一个问题（见 M3-07）。整组字段因权限不可用时，需要额外说明，原文未展开。
