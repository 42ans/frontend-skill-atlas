---
id: HIG-01
type: principle
stance: suggestion
title: 按钮和链接写动词，不写气氛
summary: 「立即开启」不如「保存」，可点文字写动作
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: apple-hig
    loc: "Writing / Best practices / Be action oriented"
    relation: quote
    note: 给按钮和链接起名时几乎总该用动词
    clause: "Writing > Best practices > Be action oriented"
    url: "https://developer.apple.com/design/Human-Interface-Guidelines/writing"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
按钮与链接的文字，几乎总是用动词最好，直接说明按下去会发生什么；主动语态优先，别用氛围词代替动作。

## 为什么
规范说给按钮和链接起名时「几乎总是」用动词最好，并提醒别为了俏皮牺牲清晰——「发送」通常比「就这么干吧！」管用；用主动语态和清楚的标签，人才知道怎么从一步走到下一步。

## 体征
主按钮写「立即体验」「开始你的旅程」「一键开启」；链接写「点这里」「了解更多」；同一个动作在流程里换三种叫法（下一步／继续／确认）。

## 修复
把每个可点文字改写成「动词＋对象」：保存／保存并继续／删除这条记录；删掉修饰词和感叹号；一个流程内统一用同一批动词，不换同义词。

## 正例反例
正例：主按钮「保存并继续」，次按钮「返回上一步」。
反例：主按钮「确定」，弹窗标题「温馨提示」。

## 证据与边界
> "When labeling buttons and links, it’s almost always best to use a verb." —— HIG / Writing

边界：规范面向 App 内的按钮与链接，讲的是选词本身，不限平台。品牌落地页的主视觉标语不是「可点文字」，不受这条约束；但标语下的 CTA 按钮仍然要写动词。
