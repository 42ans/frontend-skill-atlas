---
id: VOICE-12
type: rule
stance: constraint
title: 交互文案里没有分号这种东西
summary: 一句靠分号缝两半，说明写的是文件不是对话
domain: copy
scope: [web]
platform: any
severity: P2
detect: scanner
source_tier: book
evidence:
  - ref: conversational-design
    loc: "p.19 / Ch.1 The Human Interface"
    relation: quote
    note: 口文化与书面文化的标点分界
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
界面文案按说话的结构写：一个句子靠分号把两个分句缝起来，就是把书面语的结构搬进了对话。原书说口语里没有分号这种东西，那种写法「对精确极好，对交互一点也不好」。

## 为什么
分号服务的是一次成稿、看不到读者反应的书面写作——同页那位 1688 年的作者就在长句里堆从句，因为他无从知道未来读者是谁。交互文案有人在场、会回话，前提不成立。

## 体征
提示写成「已保存；你可以在设置里修改；修改会在下次登录生效。」一条提示里两级条件用分号串起来，读完要回头拆。

## 修复
遇到分号就断句：把分号换成句号，或拆成两条独立信息；一条提示只留一个动作。

## 正例反例
正例：已保存。要改的话去设置。
反例：已保存；你可以在设置里修改；下次登录生效。

## 证据与边界
> "There’s no such thing as an oral semicolon." —— p.19

边界：原书这句是在对比口文化与书面文化，并没有下「禁止分号」的禁令。本条把它收紧成可扫的规则；代码、版本号、法条等非对话文本不在此列。中文里对应的毛病是长句里层层用分号并列。
