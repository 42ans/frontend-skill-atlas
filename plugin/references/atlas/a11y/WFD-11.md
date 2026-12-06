---
id: WFD-11
type: rule
stance: constraint
title: 填完再给反馈
summary: 输入第一个字符就报错，是把正常输入判成错误
domain: a11y
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: web-form-design
    loc: "p.251 / Ch.9 Inline Validation"
    relation: quote
    note: 只在明确填完之后给反馈
review: unreviewed
status: draft
conflicts:
  - about-face-4（p.646）：那条主张校验反馈「尽可能接近实时」；本条要求等到用户明确填完（如离开字段）才给反馈。同一情境，结论相反，不裁决。
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
行内反馈必须等到用户明确填完（例如离开该字段）才触发。不要在输入第一个字符时就报错——那等于把正在正常输入的人判成出错。

## 为什么
书给的替代方案是：只在能看出某人已经填完答案的时候给反馈（p.251）。提前报错的代价不只是烦：它让用户怀疑自己的输入方式，而读屏用户更是每敲一个字就被打断一次（见 `IDP-11`）。

## 体征
输入第一个字母就出现红色「格式不正确」；还没打完邮箱就提示「域名无效」；输入过程中错误信息不断闪动。

## 修复
在 `blur` 或明确的「下一步」时校验单字段，提交时整体校验；已经报过错的字段可以在后续输入中实时清错——两条方向的时机不同。

## 正例反例
正例：输入完手机号、焦点离开时提示「位数不对」。
反例：刚打三个数字就红字报错。

## 证据与边界
> "A much better approach is to only provide feedback when it’s clear someone is done providing an answer." —— p.251

边界：这条与 `FORM-11`（接近实时）确实冲突，与 `FDP-05`（别把实时校验当默认）同向；本库两边都收，折中做法是「停手或离开字段后再校验」，不冒充任何一方的原话。字符计数器这类不判对错的提示不受此限。
