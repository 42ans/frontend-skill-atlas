---
id: HIG-02
type: principle
stance: suggestion
title: 先说最重要的，一屏一件事
summary: 结论放第一行，一屏只承担一个目的
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: apple-hig
    loc: "Writing / Best practices / Consider each screen’s purpose"
    relation: quote
    note: 注意元素顺序，把最重要的信息放最前
    clause: "Writing > Best practices > Consider each screen’s purpose"
    url: "https://developer.apple.com/design/Human-Interface-Guidelines/writing"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
先想清这一屏的目的是什么，把最重要的信息放最前面；一屏想说的意思不止一个，就拆到多屏去说。

## 为什么
规范让人先想清楚这一屏是干什么的：注意元素的顺序、把最重要的信息放在最前、把文字排得容易读；如果一屏想说的事超过一件，就考虑拆成几屏，并想清楚几屏之间的信息流。

## 体征
详情页开头先来一段「关于我们」；表单页既能改手机号又能改地址还能退订；成功或失败压在第三段，第一屏全是背景介绍。

## 修复
把这一屏要说的那一句写在第一行（结论、状态、下一步），其余按重要性往后排；发现一屏挂着两个不相关的任务，就拆页，让每一页只回答一件事。

## 正例反例
正例：第一行「退款已提交，3 个工作日内到账」，下面是退款单号。
反例：第一行「尊敬的客户，感谢您一直以来对我们的信任……」到第三屏才看到「提交失败」。

## 证据与边界
> "Pay attention to the order of elements on a screen, and put the most important information first." —— HIG / Writing

边界：拆屏只针对 App 内的多步流程。营销长页、帮助文档本来就要在一页里讲完一件事，不适用「一屏一义」——但「结论在前」仍然成立。
