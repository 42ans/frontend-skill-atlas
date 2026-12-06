---
id: DSY-02
type: rule
stance: suggestion
title: 用动词定义模式
summary: 说它做什么，而不是它是什么
domain: system
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: design-systems
    loc: "p.74"
    relation: quote
    note: 动词比名词更能拓宽用例、定准目的
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
定义模式时描述它「做什么」——用动词短语，而不是「它是什么」——名词。动词写法能拓宽潜在用例，也能把目的定得更准。

## 为什么
书直接给了理由：用动词而不是名词描述一个模式，有助于拓宽它的潜在用例，并更准确地定义它的目的（p.74）。名词命名把注意力锁在成品形态上，读者只能比对长相，无法判断「换个场景还能不能用」。

## 体征
模式叫 `Card` / `Panel` / `Banner`，条目只写宽高、圆角、阴影；有人问「能不能用它承载一条警告」时，谁也不敢答。

## 修复
标题写成动词短语（「承载一条可选的附加信息」「让用户从一组里挑一个值」），形态描述放正文；名字先回答用途，再回答长相。

## 正例反例
正例：「让用户在一组互斥选项里挑一个」——形态可以是单选、分段控件或下拉。
反例：「胶囊标签」——除了长得像胶囊，说不出它解决什么问题。

## 证据与边界
> "Describing a pattern with a verb rather than a noun can help you to broaden potential use cases for a pattern and define its purpose more accurately." —— p.74

边界：不是禁止名词名（书里也这么起名），禁止的是用名词当唯一定义。命名与条目说明是两件事：名字可以短，说明必须是动词句。
