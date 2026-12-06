---
id: VOICE-18
type: rule
stance: constraint
title: 按钮一到两个词
summary: 英文一两个词的按钮被点得更多，泛化词没人点
domain: copy
scope: [web]
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: strategic-writing-for-ux
    loc: "p.68 / Ch.4 Apply UX Text Patterns"
    relation: adaptation
    note: 按钮词数与使用频次的关系
context: en
adaptation_note: "原书测的是英文按钮；中文的「词」与英文不同，按「一个动作短语」折算，属改编。"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
英文按钮文字压到一到两个词：该书测过的体验里，一到两个词的按钮比更长的按钮被使用得更多；用用户真会说出口的词，又优于泛化词。

## 为什么
原书说按钮的难点在于三个条件要同时满足——可辨认、具体、只一到两个词长。理由是人要找的是「我在对话里会说的那个词」，词越多越要读、越难认。

## 体征
按钮写「立即免费注册并开始体验」；一排按钮里全是「提交」「确定」「继续」这类泛化词；主行动被解释性小字包住。

## 修复
把按钮压成一个动词短语（最多两个词），用用户会说的那个词；解释挪进标题或描述。

## 正例反例
正例：「保存」/「换日期」
反例：「点击此处以确认并提交」

## 证据与边界
> "buttons that are one or two words long were more frequently used than any buttons longer than two words" —— p.68

边界：这是使用频次的观察，不是「超过两词即错」的硬判据；同一本书的评分卡把上限放宽到三个词（p.136），两处尺度不同。中文的「词」与英文不同，按「一个动作短语」折算。
