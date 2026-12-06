---
id: IDP-17
type: rule
stance: constraint
title: placeholder 不能当标签
summary: 拿占位符当标签，一开始输入它就没了
domain: component
scope: [web]
platform: web
severity: P0
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.269 / A Registration Form"
    relation: quote
    note: 占位符只提供补充信息，本身不是标签方法
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
placeholder 不能独自承担字段标签的职责，只能用来提供补充信息。

## 为什么
原书说 placeholder 是为「提示该填什么类型的内容」而加的，关键词是 hint：它不是一种标签方法，只应提供补充信息（p.269）。标签还会在用户开始输入后消失，回看时就看不出这个框是干什么的。

## 体征
`<input placeholder="邮箱">` 外面没有 label：没输入时看着像有标签，一敲字提示就没了，用户回看时对不上字段；读屏念「编辑框」；提交出错时提示与字段对不上号。

## 修复
加一个真正的 `<label for="…">`（见 `IDP-16`），placeholder 只留格式示例，例如 `placeholder="name@example.com"`；必填、格式要求这类信息写在标签或关联的说明里，不要只放在 placeholder。

## 正例反例
正例：`<label for="email">邮箱</label><input id="email" placeholder="name@example.com">`。
反例：`<input placeholder="请输入邮箱">`，没有标签。

## 证据与边界
> "the placeholder is not a labeling method by itself and should only be used to provide supplemental information." —— p.269

边界：原书没有禁用 placeholder（p.269）。把标签做成浮动标签、与占位符合一是另一种模式，作者指出那样就没机会再给示例或提示（p.272）——这不违反本条，但会牺牲补充信息的位置。
