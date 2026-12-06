---
id: UNDO-14
type: principle
stance: suggestion
title: 不许撤销时，给调整途径和审计痕迹
summary: 财务病历类记录不能撤，但能改回来
domain: component
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: about-face-4
    loc: "p.405 / Ch.15 Preventing Errors and Informing Decisions"
    relation: quote
    note: 不能撤销时仍可给反向或调整途径并留审计痕迹
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
当业务规则或制度不允许撤销时，仍应提供反向或调整该动作的途径，并留下审计痕迹。

## 为什么
AF4 说财务流水、病历这类记录确实不该给撤销，但那不等于让用户卡在原地：可以给「冲正 / 更正」这类反向动作，同时把谁在什么时候改了什么记下来，这样既守住制度，也守住人的目标与心智模型。

## 体征
开错的发票只能整张作废重开，系统里没有冲正、也没有备注字段；用户于是去找管理员改库，或者干脆不动，让错误留在账上。

## 修复
用反向单据代替删除或改值：红冲、更正单、补充记录，一条记录上同时留原值与新值、操作者与时间；界面把这个动作放在原操作旁边，文案写「冲正这笔」「提交更正」，不要叫「撤销」。审计视图要能按记录追到全部反向动作。

## 正例反例
正例：「冲正」生成一条方向相反的记录，两条都留档。
反例：直接改掉原记录的值，事后查不到谁改的。

## 证据与边界
> "providing a way to reverse or adjust the action while leaving an audit trail" —— p.405

边界：原书的前提是「确实不能撤销」（制度或物理限制），不是「实现起来麻烦」——它同页也说很多「不能撤销」其实只是开发没做。可撤销与可冲正是两套机制，同一系统里不要混用：普通字段改动走撤销，账目类记录走冲正。
