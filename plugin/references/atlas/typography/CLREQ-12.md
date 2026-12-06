---
id: CLREQ-12
type: pattern
stance: suggestion
title: 行距取字高的五成到一倍
summary: 版心行距多在字高 50%–100%，行短或字小取小值
domain: typography
scope: [web]
platform: web
detect: scanner
conflicts: [TYPO-03]
source_tier: guideline
evidence:
  - ref: clreq
    loc: "7.1.1.5 Considerations when designing the type area（p.115）"
    relation: quote
    note: 版心行距的常用区间为字框高度的 50%–100%
    clause: "7.1.1.5 Considerations when designing the type area（7.1.1 Page design）"
    url: "https://www.w3.org/TR/clreq/#considerations_in_designing_type_area"
  - ref: clreq
    loc: "p.115"
    relation: paraphrase
    note: 行高 = 字号 + 行距，百分比按这个定义换算
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

版心行距通常取字框高度的 50%–100%；行长较短或字号较小时取小值，超过字高也不会更好读。

## 为什么

原文的取舍依据是行长与字号：行长越短、字越小，行距取得越小；它明确说超过字高（即 100%）不会更易读，所以松行距不是「越松越舒服」。

## 体征

行与行之间能塞下一整行字（line-height 2.2 以上），段落发飘、眼球回行找不到起点；或行几乎相贴，中文笔画密，扫读时串行。

## 修复

正文 line-height 取 1.5 到 2.0（1.5 约对应行距 50%，2.0 对应 100%；应用值，非 clreq）；行短往下取、行长长的桌面正文往上取，别全站一个值。

## 正例反例

- 正例：40em 行宽的中文正文用 line-height: 1.8。
- 反例：手机窄栏沿用 1.9，一屏正文只剩六七行。

## 证据与边界

> "commonly set to a value between 50% and 100% of the height of the character frame" —— 7.1.1.5 Considerations when designing the type area（p.115）

来源笔记 CLREQ-SPC-11。边界：50%–100% 是从纸面版心统计出的参考区间，不是硬下限；屏幕上的 line-height 含上下半字框，不能与印刷的行距量法直接换算。中文行距普遍比西文建议的 1.4–1.5 松，两套数不要混着套用。与 TYPO-03（小屏行高可收到 1.2–1.3）表面冲突：那条按西文 x 高度量，本条按汉字字框高度量，情境不同，不裁决。

另见 clreq p.115：行高定义为字号加行距，所以这里的百分比说的是行高与字高之比，不是行距本身。
