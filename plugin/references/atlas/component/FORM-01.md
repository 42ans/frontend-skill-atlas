---
id: FORM-01
type: principle
stance: suggestion
title: 能不做表单就不做
summary: 表单本身不是目的，能绕开就整个绕开
domain: component
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: designing-interfaces
    loc: "p.30 / Ch.1 What Users Do"
    relation: quote
    note: 填表几乎从不是目标，能绕开就整个去掉
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
填表几乎从不是用户的目标；只要有办法不让用户经过这张表单就完成事务，就把表单整个去掉。

## 为什么
原书说人填表只是为买东西、续驾照或装软件，是在完成某笔交易；把表单去掉能让用户更少时间、更少力气地到达目标，开发者这边可能也省。

## 体征
「填写资料后查看报价」：姓名、邮箱、公司规模三栏挡在报价前面，而报价本来可以直接显示。或者下载白皮书前先弹一张必填表单，用户还没看到任何内容就先交出了信息。

## 修复
把表单能产出的结果直接给出来：报价页先显示价格，联系方式改成结果页上的一个可选输入；下载直接给文件，把「留邮箱换资料」挪到下载之后。若某字段的值可由上下文得到（登录态、URL 参数、IP），不要再问。

## 正例反例
正例：价格页直接列出报价，底部一行「想要详细方案？留个邮箱」。
反例：先填五栏「获取报价」，提交后才看到价格。

## 证据与边界
> "If there’s any way to finish the transaction without making the user go through that form at all, get rid of it altogether." —— p.30

边界：这是给设计者的取舍建议，不是禁令——身份验证、支付、法定申报这类事务绕不开表单。原书限定在「用户目标是完成一笔交易」的语境（第 1 章），不是说所有表单都该删。
