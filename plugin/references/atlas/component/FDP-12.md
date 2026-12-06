---
id: FDP-12
type: rule
stance: constraint
title: 最后一步按钮写清动作
summary: 不写「提交」，写「下单」这种具体动词
domain: component
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.110 / Form Design Patterns"
    relation: quote
    note: 流程最后一步的按钮文案写具体动作
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
多步流程最后一步的按钮文案要写明具体动作（如「下单」「确认预订」），而不是泛泛的「提交」「下一步」。

## 为什么
书的例子把这句写进结账流程：既然是流程的最后一步，按钮文字就该是「Place order」这类具体动作（p.110）。最后一步是「承诺点」——用户按下去会真的发生事情；泛称按钮让他无法确认自己承诺的到底是什么。

## 体征
最后一步仍是「提交」或「完成」，用户要回忆前面填了什么；「提交」与「下一步」在同一流程里外观相同，分不清哪次会扣款。

## 修复
按钮文案用「动词 + 对象」：下单、支付、发布、确认预订；把流程内位置（第 3 步／共 3 步）单独用进度表达，不要塞进按钮。

## 正例反例
正例：核对页按钮写「支付 199 元」，金额与动作都在按钮上。
反例：核对页按钮写「提交」。

## 证据与边界
> "As this is the final step in the flow, the button’s text should be set to “Place order” or similar." —— p.110

边界：这条只管**最后一步**；中间步骤用「继续」是合理的，因为此时用户没有做出不可逆承诺。
