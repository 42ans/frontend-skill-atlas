---
id: ATOM-04
type: rule
stance: constraint
title: 删组件要给过渡
summary: 退役先标弃用并给替代，别把依赖方脚下的地毯抽走
domain: system
scope: []
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: atomic-design
    loc: "p.144 / Ch.5 Maintaining Design Systems"
    relation: quote
    note: 移除模式不能抽掉依赖方的地毯
  - ref: atomic-design
    loc: "p.144 / Ch.5 Maintaining Design Systems"
    relation: quote
    note: 有弃用计划是好主意，提前打招呼并给替代
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
从系统里移除组件不能直接拿掉：先给弃用信号，并指定一个替代，让还在用它的人有时间迁走。

## 为什么
原书把问题问成「怎么移除模式而不把依赖它的人脚下的地毯抽走」：弃用要提前打招呼，并推荐替代模式。否则依赖方的应用会在某次更新里突然坏掉，这正是系统被一次性的临时改动磨蚀的方式。

## 体征
某次发版后几个产品页面同时报样式错，因为它们引用的组件被静默删除；或者库里的条目先消失，才有人在群里问「那个卡片哪去了」；文档里还写着已被删掉的组件。

## 修复
给组件加弃用标记：条目顶部写弃用原因与替代，列表里标记 deprecated，并列出仍在使用的页面。依赖清零后再真正删除；替代没就位之前不宣布弃用。

## 正例反例
正例：旧卡片标为弃用、文档指向新卡片，等使用处迁完再清理。
反例：直接删组件，让下游自己从编译失败里发现。

## 证据与边界
> "how do you remove patterns from the design system without pulling the rug out from under people" —— p.144

> "Having a plan for deprecating patterns is a great idea." —— p.144

边界：原书这句是反问，紧接着说「有弃用计划是好主意」，并拿 Salesforce 的弃用标记工具举例。我们把这个做法写成规则，但具体手段（标记方式、公告渠道、过渡多久）原书没给，由团队定。
