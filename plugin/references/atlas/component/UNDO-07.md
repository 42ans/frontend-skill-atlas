---
id: UNDO-07
type: technique
stance: suggestion
title: 撤销项要写明撤掉的是什么
summary: 「撤销 删除段落」比「撤销」有用得多
domain: component
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: about-face-4
    loc: "p.397 / Ch.15 Preventing Errors and Informing Decisions"
    relation: quote
    note: 带说明的撤销通常比盲撤愉快得多
  - ref: designing-interfaces
    loc: "p.302 / Ch.6 Doing Things: Actions and Commands"
    relation: quote
    note: 用户不懂栈，菜单项必须讲清将要发生什么
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
撤销入口写明下一次撤销的具体操作，通常比一个始终不变的字样更好用。

## 为什么
AF4 把带说明的叫解释型撤销，说它通常比盲撤愉快得多，放在菜单项上很容易；DI 说多数用户根本建立不起「栈」的概念，所以菜单项必须自己把将要发生的事讲清楚，这是在替用户减认知负担。

## 体征
工具栏一个回旋箭头，菜单一项「撤销」；用户点下去才发现撤掉的是三分钟前那次改名，而不是刚刚的删除。连按几下之后，完全不知道还要按几次才到想退的那一步。

## 修复
撤销项文案用「撤销 + 动词 + 对象」，如「撤销 删除 附件」「撤销 移动 卡片」；没有可撤的东西时置灰并写「没有可撤销的操作」；工具栏按钮把说明放进 tooltip（AF4 说这是把说明放上工具栏的好折中），并同步到 `aria-label`。

## 正例反例
正例：菜单写「撤销 删除 3 段」，悬停即知退什么。
反例：灰色回旋箭头，永远只写「撤销」。

## 证据与边界
> "Explanatory Undo is, generally, a much more pleasant feature than blind Undo." —— p.397
> "That’s why the Smart Menu Items are absolutely critical to usability here." —— p.302

边界：原书用的是 "generally" 与 "much more pleasant"，是偏好而非硬规；说明文字对屏幕阅读器是额外噪音，简短的名词短语比整句更好。若用户是命令行老手（DI 同章的 Command History），裸「撤销」也够用。
