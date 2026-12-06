---
id: GDS-02
type: principle
stance: suggestion
title: 写用户要做什么，不写机构管它叫什么
summary: 先写用户动作，再提官方名
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: gds-style-guide
    loc: "A–Z / F / fine"
    relation: quote
    note: 要求描述用户要做什么，不描述政府怎么命名
    clause: "A–Z of GOV.UK style / F / fine"
    url: "https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style#fine"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
处罚、状态、审核结果这类事，先说用户要做什么、会遇到什么（扣分、上法庭、交钱），不要用机构内部给这件事起的名字；只有证据显示用户在搜那个官方名时，才把官方名写出来。

## 为什么
规范把两种写法直接对立：描述用户可能需要做什么，而不是政府管这件事叫什么。它给官方名留了一个口子——只有在有证据显示用户正在搜这个词时，才说「civil penalty」这类名目。

## 体征
页面标题写「不符合规定的后果」，正文写「将启动行政执法程序」；用户读完不知道下一步是交钱、扣分还是上法庭。或者反过来，正文通篇是机构名目，用户动作被塞进最后一句括号里。

## 修复
把句子改成「你会……／你需要……」：写「你会在驾照上扣 3 分」「你需要上法庭」；确需出现官方名时，先写用户动作，再把官方名放在括号里，并确认有搜索数据支持。

## 正例反例
正例：你需要在 28 天内交 50 英镑罚款。
反例：本事项适用 civil penalty 相关规定。

## 证据与边界
> "Describe what the user might need to do, rather than what government calls a thing." —— A–Z 词条：fine / p.5

边界：这条不禁止使用官方名，只要求先写用户动作；规范自己留了「有搜索证据才用官方名」的口子。中文政务与产品文案里的审批事项名、处罚名，同样先写用户要办什么。
