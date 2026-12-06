---
id: PUNCT-02
type: rule
stance: constraint
title: 省略号旁不再挂点号
summary: 「图片、视频、……」里的顿号要删；「……等等」只能留一个
domain: typography
scope: [web]
platform: any
detect: scanner
source_tier: book
severity: P2
evidence:
  - ref: tushu-bianji-jiaodui-shouce
    loc: "PDF p.97 / 书页 82 / 标点符号用法规范·省略号"
    relation: quote
    note: 黎洪波、利来友《图书编辑校对实用手册》（第五版）
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

省略号自己就表示停顿与未尽，前后再加点号是重复。句中的省略号前后点号都要删；「等」「等等」「之类」与省略号也只能留一个。

## 为什么

规范写得很直接：句中省略号前后的点号都应删去；如果保留「等」「等等」「之类」，就要删去省略号。界面里最常见的是列举尾巴——「图片、视频、……」——顿号和省略号抢同一个位置。

## 体征

- 「支持图片、视频、……」
- 「加载中……。」
- 「支持 PDF、Word……等等」
- 「已完成、……」这类列举尾部带顿号

## 修复

删掉点号，只留省略号；或者删省略号，留「等」。列举已经列完的，两个都删。

## 正例反例

正例：支持图片、视频……
反例：支持图片、视频、……

正例：支持 PDF、Word 等格式
反例：支持 PDF、Word……等等

## 证据与边界

> "句中省略号前后的点号都应删去。" —— p.97

边界：省略号**前**的句末点号（。？！）按规范可以保留，不算违规；引号、括号这类标号紧邻省略号不归本条管。本条只管逗号、顿号、分号、冒号与「等/等等/之类」。

**这条是机器判的**：`lib/core/scan/rules/cn.mjs` 里 PUNCT-02 查省略号两侧的点号，以及它后面 8 个字内的「等」。
