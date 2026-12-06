---
id: FORM-10
type: rule
stance: suggestion
title: 缺必填项不必打断录入
summary: 缺一项就把流程停下，代价更大
domain: component
scope: [web]
platform: any
detect: render
source_tier: book
conflicts: [FORM-08, FORM-13]
evidence:
  - ref: about-face-4
    loc: "p.358 / Ch.14 Rethinking Data Entry"
    relation: quote
    note: 缺必填项时不一定适合停下录入流程
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
必填项还空着时，不一定适合把用户停下来指出这一项；可以用非模态的反馈让他先继续。

## 为什么
原书把「因为缺一项就锁死流程」比作挡风玻璃水少了就锁方向盘：用户可能手头还没有全部资料，先录已有的、之后再补更顺；提示可以用非模态的丰富反馈，不必停下一切。

## 体征
录到第三行时弹出模态框「发票金额不能为空」，不关掉就不能录下一张单；或者刚离开空字段就弹窗报错，光标被拽回去。

## 修复
缺项用非模态手段标：字段旁的小图标或文字、页面顶部的汇总条、状态栏计数；让「保存草稿」「下一步」保持可用，提交时才汇总拦截。模态只留给不可逆操作。

## 正例反例
正例：缺金额的行右侧标一个小图标，底部状态栏写「3 项待补」，录入不中断。
反例：缺一项就弹模态框，必须点确定才能回到表单。

## 证据与边界
> "it isn’t necessarily appropriate for the application to stop the clerk and point out this failure" —— p.358

边界：原书说的是「不一定合适」（isn't necessarily appropriate），不是一律禁止模态提示。对一次性网页表单，DI 反过来建议未完成就禁用提交（FORM-13），两种做法对应不同情境：高吞吐的熟练录入 vs 单次在线提交；原书的例子是天天录发票的采购录入员。
