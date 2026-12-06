---
id: IMO-03
type: rule
stance: suggestion
title: 先用占位图给出预览
summary: 慢网络下先给近似图，再换完整图
domain: perf
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: image-optimization
    loc: "p.35 / The Humble img Element"
    relation: quote
    note: 内联 SVG 或低质量占位图先顶上
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
慢网络下可以用内联 SVG 或低质量占位图先给出近似预览，等完整图片就绪再替换。用户感知的首屏速度会明显好转。

## 为什么
书的说法是：这能让用户即使在慢速网络上也能快速看到图片的近似预览，之后再让更清晰的最终图替换它（p.35）。感知速度与实际字节数不是一回事——先给「形状对了」的东西，等待就不那么难熬。

## 体征
首屏大图加载时一片空白或灰块；LQIP 占位与最终图尺寸/构图不一致，替换时跳动；占位图本身就有几十 KB。

## 修复
用内联 SVG（形状/主色）或极小的 LQIP 做占位，尺寸与最终图一致；图片就绪后淡入替换，避免布局位移。

## 正例反例
正例：先出一张 1KB 的主色模糊图，再淡入完整图。
反例：占位图 40KB，图片替换时还塌陷一下。

## 证据与边界
> "This allows users to get a very quick preview of the image, even on slow network connections, before the sharper final image loads in to replace it." —— p.35

边界：占位图省的是**感知时间**，不是网络时间——LCP 不会因此变好（见 `IMO-18`）。小图或首屏外图片做占位收益有限。
