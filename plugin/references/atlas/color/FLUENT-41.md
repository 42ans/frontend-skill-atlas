---
id: FLUENT-41
type: rule
stance: constraint
title: 焦点态加粗描边，不换控件颜色
summary: 焦点来了，变粗的是容器描边，控件本体颜色不动
domain: color
scope: [web]
platform: fluent
severity: P2
detect: render
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Color / Focus states"
    relation: quote
    note: 焦点态只加粗容器描边，控件颜色保持不变
    clause: "Color / Focus states"
    url: "https://fluent2.microsoft.design/color/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

焦点态下，控件的颜色不变，变化的是容器上被加粗的描边。

## 为什么

原文用 does not change 与 but gets 把两种做法对照起来：改颜色不算，改描边粗细才算。它没有解释原因，也没给描边宽度与颜色。

## 体征

聚焦时按钮整块从灰变蓝；输入框 focus 后底色反转；焦点与选中看起来一样，用户分不清是「马上要操作」还是「已经选中」；焦点只靠阴影变化，截图里看不出来。

## 修复

保留控件本体的填充与文字色，把变化放在容器描边：加粗、加外描边或加一圈 outline。焦点描边的对比要单独量（见 FLUENT-23），别用与底色相近的品牌色；焦点与选中用两套可视语言。

## 正例反例

正例：输入框获得焦点，底色与文字不变，外圈描边由 1px 变 2px。反例：输入框 focus 后整个底色换成品牌蓝。

## 证据与边界

> "For focus states, the color of the control does not change, but the container gets a thicker stroke" —— Color / Focus states

边界：这是 Fluent 对焦点可视语言的写法，没给描边宽度、颜色与偏移量——本条不补数值。它不涉及焦点样式能不能被替换：删掉焦点样式而不给替代仍属违规，见 IDP-01。焦点与选中是两个状态，不能合并，见 APG-10。
