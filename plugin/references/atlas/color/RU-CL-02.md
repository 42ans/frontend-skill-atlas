---
id: RU-CL-02
type: pattern
stance: suggestion
title: 灰色备 8–10 级
summary: 灰阶要 8–10 档；三四档不够用，但也不用多到 77 与 78
domain: color
scope: [web]
platform: any
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.144 / You need more colors than you think"
    relation: quote
    note: 实践中灰需要 8–10 个档位
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

灰色的档位在实践中需要 8 到 10 个，而不是三四个——三四档听起来足够，很快就会想要「比第 2 档深一点、又比第 3 档浅一点」的那一档。

## 为什么

原书：档位太少会逼你在没合适的档位上做妥协；档位太多（在第 77 与第 78 档之间选）又会浪费决策时间，所以存在一个合适的数量区间。

## 体征

全站只有 3 个灰（如近黑 / 中灰 / 近白），于是边框、占位符、禁用文字、次要说明全都挤在同一个灰上，几种不同性质的弱化看起来一样弱。

## 修复

把灰阶铺成 9 档（900 最深到 100 最浅，这套编号沿用原书 p.150 的 100/500/900 叫法），按用途分配：文字用 700–900，次要文字用 500–600，边框用 200–300，背景与 hover 用 50–100。（档位与用途的对应关系是应用值，非原书）

## 正例反例

- 正例：9 档灰，正文取 800、次要说明取 500、分隔线取 200、页面底取 50。
- 反例：只有 900 与 500 两个灰，于是禁用态、占位符、辅助说明三者的灰度完全一样，弱化层级消失。

## 证据与边界

> "In practice, you want 8-10 shades to choose from" —— p.144

限定：原书写的是「In practice」，是经验区间而非规范；同一段也提醒别多到要在 #77 与 #78 之间挑。它另给了起点建议：真黑看着不自然，从很深的灰起步、向白均匀推进（p.144）。
