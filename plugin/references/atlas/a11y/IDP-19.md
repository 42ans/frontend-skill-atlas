---
id: IDP-19
type: rule
stance: constraint
title: fieldset 没有 legend 就没意义
summary: 单选组用 div 拼，读屏听不出这是一道题
domain: a11y
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.274 / A Registration Form"
    relation: quote
    note: 没有 legend 的 fieldset 无意义；单组时反而是噪音
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
fieldset 通常只在表单里确实存在多组字段、且能给出有意义的 legend 时才用；没有 legend 的 fieldset 没有意义。按经验，组内只有一个字段时通常不必加 fieldset。

## 为什么
原书说 legend 的内容会与组内每个字段的 label 拼在一起被念出（p.273）；同时给了三条经验法则：表单里是否有多组字段、这一组是否只有一个字段、legend 是否能帮助理解（p.274）。第二条是：组内只有一个字段时，你不需要 fieldset。整个注册表单只有一个组时加 fieldset，每个字段前都被念一遍「Registration」，作者说这种冗余「probably shouldn't be there」。

## 体征
单选或复选组用 `<div>` 加若干 `<label><input>` 拼成，组标题是个 `<p>`：读屏逐个念选项时听不出它们属于同一个问题，也不知道这组有几个选项。反过来的错误也存在：整个表单被一个 fieldset 包住，每个字段前都被加上同一句组名。

## 修复
确实有多组字段时写 `<fieldset><legend>配送方式</legend>…</fieldset>`；只有一组时通常不加 fieldset，把组标题写成普通标题或说明文字。组内只有一个字段时也不必加。用了 fieldset 就必须写 legend。

## 正例反例
正例：`<fieldset><legend>配送方式</legend><label><input type="radio" name="ship"> 标准</label>…</fieldset>`。
反例：`<div><p>配送方式</p><label><input type="radio" name="ship"> 标准</label>…</div>`。

## 证据与边界
> "Bearing in mind that <fieldset>s are pointless without <legend>s" —— p.274
> "the <fieldset> and <legend> create too much verbosity for little to no gain, so probably shouldn’t be there." —— p.274

边界：原书明确说这不是「技术上有效就该用」的问题（p.273–274）；三条判断标准是经验法则，不是公式。分组到底有没有帮助理解，需要人判断。
