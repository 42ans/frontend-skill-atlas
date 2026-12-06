---
id: FORM-09
type: principle
stance: suggestion
title: 必填项越少越好
summary: 每多一个必填，就多一个放弃的理由
domain: component
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: designing-interfaces
    loc: "p.41 / Ch.1 What Users Do"
    relation: quote
    note: 必填项别设太多，让用户能跳过可选项
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
必填字段本身要尽量少；能留到以后再问的，不要在这一步设成必填。

## 为什么
原书把「必填项别太多」和「让用户跳过可选项」放在同一条建议里：必填项挡住的是整个流程的完成，可选项只是少填一点。

## 体征
注册页八个字段全带星号，其中「头像」「公司规模」「邀请码」与当前任务无关；用户只想先试用，却必须先填完它们。

## 修复
逐个字段问「不填这一栏，这单能不能完成」：不能的留 `required`，能的下移为可选或移到后续设置页。被推迟的字段要给一个之后能回来的入口，别让用户找不到。

## 正例反例
正例：注册只要邮箱和密码，头像与称呼放进设置页。
反例：注册要邮箱、密码、姓名、公司、职位、电话、头像、邀请码，全部必填。

## 证据与边界
> "clearly mark the required fields, and don’t make too many of them required" —— p.41

边界：原书没给「多少算太多」的数；判断靠业务：这一步不填是否真的无法完成交易。与 FORM-08 同源但讲的事不同：那条讲缺项时要标清楚，这条讲从源头减少必填；与 FORM-10 不同，那条讲缺项时别打断录入。
