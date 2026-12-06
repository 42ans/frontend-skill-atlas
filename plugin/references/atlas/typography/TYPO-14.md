---
id: TYPO-14
type: rule
stance: constraint
title: 字体里要有三套破折号与真弯引号
summary: 选字体先查标点覆盖：三种破折号与弯引号缺一种就露馅
domain: typography
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.47 / Ch.3 Numbers, punctuation, and special characters"
    relation: quote
    note: 字体须含句末标点、三种破折号与弯引号
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

字体要覆盖句末标点、三套破折号（hyphen、en dash、em dash）与真正的弯引号；缺哪一种，正文里的标点就会掉进回退字体，字形与正文不搭。

## 为什么

原书的因果是「标点是一个系统」：弯引号、撇号与逗号句号同属一套设计，直引号不属于；破折号同理，三种长度各有其位，一个连字符顶不了。

## 体征

正文里的 em dash 比周围文字细一号、基线偏上，因为 webfont 没有这个字形，浏览器沿字体栈下坠到 Georgia 去取；标题里的撇号是直的，正文里的却是弯的，混在同一行里。

## 修复

选型阶段先查字符集：用字体编辑工具或 `document.fonts.check` 逐字确认连字符、en dash、em dash、弯引号与撇号都有字形，缺就换字体或补子集；页面里按位使用三种破折号，不要用连字符打天下。

## 正例反例

- 正例：webfont 自带 hyphen / en dash / em dash 与弯引号全套，标点与正文同粗细、同基线。
- 反例：只含基本拉丁的免费 webfont，正文里的 em dash 与撇号从 Georgia 借来，一处偏细一处偏斜。

## 证据与边界

> "make sure your fonts contain the basic forms you’ll need for sentences (period, question mark, etc.), a set of dashes (hyphen, en dash, and em dash), and proper quotation marks" —— p.47

原书这条写成「确保」（make sure），给的是底线清单而不是全集：它随后又把 prime（角分符号）从直引号里单独分出来（p.49），说明同类问题还有别的字符要查。中文排版不适用同一套字符，这条只在西文标点的内容里生效；中文页面要查的是全角标点是否齐全。
