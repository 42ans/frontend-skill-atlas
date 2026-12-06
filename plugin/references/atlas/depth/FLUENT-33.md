---
id: FLUENT-33
type: rule
stance: constraint
title: 亚克力用在会自己消失的表面上
summary: 半透明材质给 popover、菜单这类轻关闭浮层
domain: depth
scope: [web]
platform: fluent
severity: P2
detect: render
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Material / Acrylic usage"
    relation: quote
    note: 半透明材质限定给临时、轻关闭的表面
    clause: "Material / Acrylic"
    url: "https://fluent2.microsoft.design/material/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

半透明材质（亚克力）用于临时的、轻关闭（light-dismiss）的表面，例如弹出层和菜单。

## 为什么

原文用 Use it for 加两个限定词：transient 与 light-dismiss，例子只给了 popover 与 menu。它没有解释原因，也没有列出全部适用组件。

## 体征

整个页面背景铺一层毛玻璃；侧栏、常驻工具栏、对话框也用半透明，下面的内容一直在透；滚动时正文从半透明底板下穿出来，两层文字叠在一起；同一屏里三块半透明面板互相透视。

## 修复

把半透明收到点一下别处就消失的浮层上：popover、菜单、轻提示；常驻区域（页面背景、侧栏、工具栏）换回不透明底。用了亚克力的地方，文字对比要单独量一遍，别指望半透明底自己够深。

## 正例反例

正例：点「更多」弹出的菜单用亚克力，点空白处即关。反例：整个设置页的背景用亚克力，滚动时表单文字从面板下透出。

## 证据与边界

> "Use it for transient, light-dismiss surfaces such as popovers and menus." —— Material / Acrylic

边界：原文只给用途与两个例子，没有给禁止清单——「常驻区域不该用」是从 transient 反推的（我们的推断，原书未说）。它也不涉及半透明下的文字可读性阈值，那属于对比问题，见 FLUENT-23。材质与阴影层级是两套语言：抬升靠阴影，见 RU-DP-03。
