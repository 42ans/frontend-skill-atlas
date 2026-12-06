---
id: ICON-15
type: technique
stance: suggestion
title: 图标边框用 20% 黑，不用浅灰
summary: 图标边框用 20% 透明的黑，随底深浅自适应
domain: color
scope: [web]
platform: any
detect: scanner
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.45"
    relation: quote
    note: 20% 黑边框能与背景融合
  - ref: the-icon-handbook
    loc: "p.45"
    relation: quote
    note: 固定边框换到别的底色上会显得突兀
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
图标需要边框时，用 20% 的黑而不是固定的浅灰：浅灰描边只在白底上成立，换到别的底色上就显得突兀；半透明的黑会随底色透出来。

## 为什么
原书未展开为什么半透明更好；它给的观察是：我们并不总在白底上看它，换到底色上，那道固定边框会显得突兀。

## 体征
favicon 在深色标签栏上顶着一圈浅灰描边，像贴上去的；同一枚图标放到深色页头里，那圈边反而更亮、更抢眼。

## 修复
把边框从固定的 `#e5e7eb` 改成 `rgba(0,0,0,.2)`，让它随背景透出底色；别再加第二层实色描边。

## 正例反例
正例：`border: 1px solid rgba(0,0,0,.2)`；反例：`border: 1px solid #e5e7eb` 用在深浅不定的图标底上。

## 证据与边界
> "using a black at 20% opacity would allow the border to blend in with the background and sit more comfortably" —— p.45
> "However, we will not always view this on a white background, and when viewed on other backgrounds, the border jars badly:" —— p.45

边界：原书只给了「换到别的底色上，固定边框会难看」这个观察，**没有**说 20% 黑在「任何底色上」都成立——不要把它写成全称结论。已知固定白底的界面里，固定浅灰不会出问题。20% 是原书给的数，别自行加重。
