---
id: TYPO-05
type: rule
stance: suggestion
title: 基准字号用 em / rem / 百分比
summary: 正文基准值用相对单位；px 只给确需固定尺寸的元素
domain: typography
scope: [web]
platform: web
detect: scanner
source_tier: book
conflicts: [RU-TY-02]
evidence:
  - ref: on-web-typography
    loc: "p.97 / Ch.5 Type size"
    relation: quote
    note: 基准字号最好用相对单位以适配设备与缩放
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

正文的基准字号宜用 em、rem 或百分比定义，让它能对上一整排视口与设备，也保住用户在浏览器里放大文字的余地；只有确实需要固定尺寸的元素才写 px。

## 为什么

原书的因果是响应面：相对单位让整套字号随设备与视口伸缩，也让用户自己的缩放设置生效；像素值只适合「这个元素就是要这个尺寸」的场合。

## 体征

`html { font-size: 16px }` 写死之后，用户把浏览器默认字号从 16 调到 20，全站正文纹丝不动；换成百分比基准后，同一操作会让全站等比放大。

## 修复

把 `html` 上写死的 px 基准换成 `html { font-size: 100% }`（跟随浏览器默认字号），阶梯各档仍用 rem 表达；确需钉死的图标按钮字号才保留 px。

## 正例反例

- 正例：`html { font-size: 100% }`、`body { font-size: 1.125rem }`，用户放大默认字号时全站等比放大。
- 反例：`html { font-size: 16px }`，用户把默认字号设成 20px 后，页面正文仍卡在 16px。

## 证据与边界

> "it’s still best to use ems, rems (root em, whose value is relative to the html element), or percentages" —— p.97

冲突记录（不裁决）：与 RU-TY-02「字号阶梯用 px/rem、不用 em」表面矛盾，但作用域不同——本条管的是**基准值**（html 根字号这一次设定），RU-TY-02 管的是**阶梯各档**（h1、卡片标题那些具体档位）。基准写成百分比或 rem 只是把根定成一个可缩放的锚，阶梯各档用 rem 就不会随父级字号跑偏。原书措辞是「仍然最好」（still best），紧接着又说元素需要特定尺寸时仍可用 px，px 并未被排除。
