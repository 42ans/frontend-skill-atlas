---
id: CLREQ-10
type: rule
stance: constraint
severity: P1
title: 汉字与西文之间最多四分之一字
summary: 中文与西文或数字之间加不超过 1/4 字宽的间隙
domain: typography
scope: [web]
platform: web
detect: render
source_tier: standard
evidence:
  - ref: clreq
    loc: "6.3.3 Mixed text composition in horizontal writing mode（p.101）"
    relation: quote
    note: 中西混排的字距上限为四分之一汉字宽
    clause: "6.3.3 Mixed text composition in horizontal writing mode（横排的中、西文混排配置）"
    url: "https://www.w3.org/TR/clreq/#mixed_text_composition_in_horizontal_writing_mode"
  - ref: clreq
    loc: "p.16"
    relation: quote
    note: 直排时中西间距同样不超过 1/4 汉字宽
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

横排时相邻汉字与西文字母、数字之间可加不超过 1/4 汉字宽的字距或空白；西文落在行首或行尾时不加。

## 为什么

原文写的是「原则上」这样做，并立刻给了行首行尾的例外，没有展开理由——它属于体例约定，不是读得慢才补的空。原文还提醒：这个空不用来分隔中文点号与括号。

## 体征

「用 Figma 做设计」这类混排里，间距靠手打空格，有的地方空、有的地方不空、有的地方打了全角空格；或者中文与英文紧紧相贴，看不出词界。

## 修复

优先让 UA 处理：text-autospace: normal（落地需确认支持）；不支持时不要在文案里塞半角空格去补，交给字体；确实要插时统一用 U+2009 窄空格，全篇一种插法。

## 正例反例

- 正例：汉字与西文之间一条均匀的窄缝，全文一致。
- 反例：文案里手打空格，一处空一格、一处打全角空格、一处不空。

## 证据与边界

> "tracking or spacing between an adjacent Han character and a Western character or a European numerals of up to 1/4 em" —— 6.3.3 Mixed text composition in horizontal writing mode（p.101）
> "Use a spacing of no more than one-quarter of the width of a Han character between Han characters and Western letters or European numerals." —— p.16

来源笔记 CLREQ-SPC-01。边界：1/4 em 是上限不是定值（原文说 up to），最小可挤到 1/8 字宽。text-autospace 长期只有部分浏览器实现，写了不生效是常态，落地需确认支持；行首行尾不加这条最常被漏掉。本条的直排对应表述在 2.1.3。
