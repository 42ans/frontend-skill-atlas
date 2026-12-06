---
id: RU-TY-01
type: pattern
stance: suggestion
title: 字号阶梯底部密、顶部疏
summary: 字号不做等差递增：小字之间跳差小，大字号不必纠结一两像素
domain: typography
scope: [web]
platform: web
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.103 / Establish a type scale"
    relation: quote
    note: 线性阶梯不成立；底部需要更小的跳差
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

字号阶梯不应等差递增：阶梯底部相邻档的跳差要小，到了顶部则不必为 46px 与 48px 这种一两像素的差别花时间。

## 为什么

原书给的因果是效率：线性阶梯在底部浪费掉正文真正需要的中间档，在顶部又让你在肉眼分不出差别的两个值之间反复权衡。

## 体征

字号集合是 12 / 16 / 20 / 24 这种等差序列——正文区找不到 14px 这样的中间档，而 h1 位置同时摆着 44px 与 48px 两个几乎一样的值：底部太疏、顶部太密。

## 修复

把正文段的档位做密（在 12–18px 区间每 2px 留一档），把标题段的档位做疏（24px 以上每档至少跳开 6px），删掉只差 1–2px 的标题档。（应用值，非原书）

## 正例反例

- 正例：正文 14 / 16 / 18 三档，标题 32 / 40 / 52，每一档肉眼都能分出差别。
- 反例：全站只有 12 / 16 / 20 / 24 四档，长标题被迫用 24px，因为上一档 28px 又偏小。

## 证据与边界

> "Smaller jumps between font sizes are useful at the bottom of the scale" —— p.103
> "you don’t want to waste time deciding between 46px and 48px for a large headline" —— p.103

原书先用「线性阶梯不成立」否掉等差，随后同时给出按比例推算与手工挑选两条路（p.103–104），所以这条只约束跳差随字号增大，不规定具体数列——它一个比值都没给。
