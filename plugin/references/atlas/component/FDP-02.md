---
id: FDP-02
type: rule
stance: suggestion
title: 填写提示放控件上方，别塞占位符
summary: 占位符一输入就消失，提示该常驻
domain: component
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.25 / Form Design Patterns"
    relation: quote
    note: 用上方提示文本替代 placeholder
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
需要说明格式或填写要求时，把提示文本放在控件**上方**常驻，而不是塞进 placeholder。占位符在用户开始输入的那一刻就消失了。

## 为什么
书的建议是：与其用 placeholder，不如把提示文本放在控件上方（p.25）。placeholder 是「输入前可见、输入后消失」的一次性提示，而格式说明恰恰要在填写过程中一直看得见——尤其是卡住那一刻。

## 体征
输入框里灰字写着「格式：YYYY-MM-DD」，用户一敲键盘就没了，之后靠自己回忆；提示与标签挤在同一行，读屏只会念标签。

## 修复
标签常驻控件上方，格式或约束写成标签下方（或上方）的独立提示文本，用 `aria-describedby` 关联到控件；placeholder 至多用来放一个示例值。

## 正例反例
正例：「生日」标签 + 下方常驻「例：1990-04-12」。
反例：只有 placeholder「请输入生日（YYYY-MM-DD）」，输入后连字段名都不见了。

## 证据与边界
> "So instead of using placeholders, it’s better to position hint text above the control like this:" —— p.25

边界：这条与「占位符不能当标签」（`FORM-07`、`IDP-17`）同源但不同点：那两条管**标签**，这条管**提示**。示例值仍可放 placeholder，但它不能承担说明职责。
