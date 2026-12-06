---
id: FLUENT-24
type: principle
stance: suggestion
title: 深色主题要连饱和度一起调
summary: 深色模式下共享色板整体下调亮度与饱和
domain: color
scope: [web]
platform: fluent
detect: render
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Color / Dark mode"
    relation: quote
    note: 深色模式下共享色板在饱和度与亮度上整体偏移
    clause: "Color / Shared palette"
    url: "https://fluent2.microsoft.design/color/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

深色模式下，共享色板的颜色要在饱和度与亮度上一起调整，目的是减轻眼睛疲劳。

## 为什么

原文把偏移写成两个维度——饱和度与亮度——并给出目的：reduce eye strain。它没有给幅度，也没有点名哪些颜色必须动，也就是说这是整体倾向，不是逐色的硬指标。

## 体征

深色主题上线后，品牌蓝在深底上亮得发荧光，白字边缘泛晕；辅助色在深底上饱和度反而更高，一屏里最扎眼的是次要状态；同一套色值在浅色下正常，切深色后每个组件都得单独手改。

## 修复

为深色主题单独出一份共享色板：亮度降下来、饱和度也降一档，别只把浅色值调暗；语义角色（主色、危险、成功）保持不变，只换底层值。组件层不动，改令牌映射。

## 正例反例

正例：浅色主题的强调蓝在深色主题里换成明度更低、饱和度更弱的一支，面积与位置不变。反例：深色主题直接复用浅色色值，只把背景刷黑。

## 证据与边界

> "In dark mode, the colors of the shared palette shift in saturation and brightness to reduce eye strain" —— Color / Shared palette

边界：原文说的是共享色板（shared palette）整体偏移，没给具体数值、也没说每个语义色都必须改；本条不补幅度。它只解释目的是减轻眼疲劳，没有展开机制——把这条读成「深色一律低饱和」是过度引申，危险色这类需要被立刻看见的角色仍要保住识别度。可读性与对比下限另见 RU-CL-05 与 FLUENT-23。
