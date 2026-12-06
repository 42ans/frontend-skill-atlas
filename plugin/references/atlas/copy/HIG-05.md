---
id: HIG-05
type: rule
stance: suggestion
title: 别用「我们」扛事
summary: 「我们无法加载」不如「无法加载内容」
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: apple-hig
    loc: "Writing / Best practices / Use possessive pronouns sparingly"
    relation: quote
    note: 不清楚「我们」指谁，报错里尤其糟
    clause: "Writing > Best practices > Use possessive pronouns sparingly"
    url: "https://developer.apple.com/design/Human-Interface-Guidelines/writing"
conflicts:
  - DS-05（stop-slop / humanizer）：DS-05 把省略主语当体征，本条的边界说中文更常省略主语、省略是加分项。情境同为「谁做了什么是否要紧」：施动者不可知 vs 藏起已知的施动者。两侧都记，不裁决。
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
界面文字尽量不出现人称代词：不写「我们」，少写「我的／你的」；让动作和对象自己说话。

## 为什么
规范说不清楚「我们」指谁，这在错误信息里尤其成问题——「我们无法加载此内容」比「无法加载内容」含糊得多；所有格也常常多余，「收藏」和「你的收藏」说的是同一件事，前者更短。

## 体征
错误条写「我们遇到了一个问题」；标题写「我的账户」「我的订单」；空状态写「你还没有添加任何内容哦」；同一条文案里「你」和「您」来回换。

## 修复
删掉主语：「无法加载内容」而不是「我们无法加载内容」；标题用名词本身（收藏／订单），不挂「我的」；确实要区分归属时才留所有格，且全站人称统一（要么「你」要么「您」）。

## 正例反例
正例：「无法保存，请检查网络后重试。」
反例：「我们这边暂时无法保存你的修改，请稍后再试哦。」

## 证据与边界
> "Avoid using *we* altogether because it may be unclear who the “we” in question refers to." —— HIG / Writing

边界：规范针对 App 界面文案；客服对话、公告这类有明确说话人的文体可以出现「我们」。中文比英文更常省略主语，省略是加分项而非义务——关键是别让「我们」变成推责任的挡箭牌。
