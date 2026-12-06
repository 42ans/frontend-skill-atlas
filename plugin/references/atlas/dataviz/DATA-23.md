---
id: DATA-23
type: rule
stance: suggestion
title: 换暗底要重算强调色
summary: 白底越深越突出，黑底越浅越突出，换底必须重算
domain: dataviz
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.225 / 换暗底要重算强调色"
    relation: quote
    note: 白底上颜色离白越远越突出，换黑底后基准变成黑，突出逻辑反转
  - ref: storytelling-with-data
    loc: "p.225"
    relation: quote
    note: 白底忌用的黄色，黑底上反而极抢眼
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

换底色要重算强调色：白底上离白越远越突出；黑底上原本在白底里刺眼的颜色反而抢眼。

## 为什么

作者的依据是突出与否取决于颜色离底色有多远：白底上离白越远越突出。换成黑底，基准变成黑，这套逻辑随之反转。

## 体征

深色主题里强调色仍是白底那支深蓝，与背景糊在一起；同一张图切到暗色后重点消失；浅灰文字反而比重点数据更亮。

## 修复

把强调色拆成 light / dark 两组值，按底色切换；暗底上取同色相更浅的一档，改完重新检查它与背景的明度差是否仍然最大。

## 正例反例

正例：白底用深蓝强调，暗底换成同色相的浅蓝，重点始终在最前。
反例：暗色主题直接沿用白底的深灰蓝，强调线与网格线一样看不见。

## 证据与边界

> "With a white background, the further a color is from white, the more it will stand out" —— p.225
> "some colors that are typically verboten with a white background (for example, yellow) are incredibly attention grabbing against black" —— p.225

边界：讲的是强调色与底色的相对明度关系，不涉及品牌色是否允许换色号；品牌锁定单一色值时，只能靠位置、粗细、标注补足。（我们的判断）
