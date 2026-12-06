---
id: PUNCT-03
type: rule
stance: constraint
title: 省略号写六个点
summary: 「加载中...」「加载中…」都不对——中文省略号是「……」
domain: typography
scope: [web]
platform: any
detect: scanner
source_tier: book
severity: P2
evidence:
  - ref: tushu-bianji-jiaodui-shouce
    loc: "PDF p.104 / 书页 89 / 标点符号用法规范·省略号"
    relation: quote
    note: 黎洪波、利来友《图书编辑校对实用手册》（第五版）
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

中文的省略号是两个三连点，占两个字位，写作「……」。一个点「…」和三个半角句点「...」都不是中文省略号。

## 为什么

规范原话说「用两个三连点」——它要的就是六个点、两个字宽。界面上常见的 `加载中...` 往往来自代码里的英文习惯：三个半角点在等宽字体里宽度不足，在中文句子后面既不像省略号，也不像句号。

## 体征

- `加载中...`
- `更多...`
- `加载中…`（只有一个点）
- `......`（六个半角点）

## 修复

统一写「……」。在 CSS 里要视觉上对齐，用 `text-overflow: ellipsis` 之类的排版手段，不要在文案里补点。

## 正例反例

正例：加载中……
反例：加载中...

正例：查看更多……
反例：查看更多…（单点）

## 证据与边界

> "在文句上表示意思未完，用两个三连点" —— p.104

边界：这条只管**中文语境**——同一段文字里没有汉字时，英文省略号照 English 的写法，不归本条。代码示例、目录里的连接点线也不算。

**这条是机器判的**：`lib/core/scan/rules/cn.mjs` 里 PUNCT-03 先确认文本节点里有汉字，再找单点「…」或两个以上的半角点。
