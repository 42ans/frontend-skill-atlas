---
id: TYPO-12
type: rule
stance: constraint
title: 布局不能押在字体的精确尺寸上
summary: 按某款字体的精确字宽字高定死的布局，换回退字体就崩
domain: typography
scope: [web]
platform: web
severity: P1
detect: render
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.36 / Ch.3 Web fonts"
    relation: quote
    note: 布局重度依赖字体精确尺寸时会不可预测地坏掉
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

排版布局不能押在某款字体精确的字宽或字高上：字体没加载成功、或被回退字体接管时，这类布局会以不可预测的方式坏掉。

## 为什么

原书的因果在 FOUT 那一节：webfont 与浏览器默认字体或回退字体差得越多，FOUT 越明显；最坏的情况是字体完全没加载，而布局又依赖它的精确尺寸，于是不可预测地坏。

## 体征

标题容器定死宽高，字体没来时标题换成回退字体排成三行，撑破盒子压住下面的按钮；导航项按 webfont 的字宽算好间距，回退字体下最后一项被挤到第二行，菜单高度跟着变。

## 修复

把定死的文字盒换成内容驱动：宽度用 `max-width` 配 `ch` 或百分比，高度用 `min-height` 或 padding，不用固定 `height`；需要视觉锁定时给容器设 `aspect-ratio`，而不是按字形算死的像素。行高与字距用无单位值，让回退字体自己算。

## 正例反例

- 正例：标题卡 `max-width: 24ch` 配上下 padding，回退字体排成三行时卡片自己长高，不压别的元素。
- 反例：`h1` 定死 `width` 与 `height` 再 `overflow: hidden`，回退字体下标题被裁掉半行，谁也没发现。

## 证据与边界

> "If your layout depends heavily on the precise size of a font, it may break in unpredictable ways." —— p.36

原书这句出现在 FOUT 讨论里，限定是「重度依赖」：轻微依赖字宽（比如按钮的左右 padding）不算违规。它也没说不能用绝对定位或固定画布，只说别让布局的正确性押在字形度量上。字体度量本身随平台变化（p.64–65），所以这条在换了渲染引擎的系统字体上同样成立。
