---
id: FLUENT-23
type: rule
stance: constraint
title: 图标与控件对相邻色至少 3:1
summary: 正文 4.5:1 之外，图标和交互控件另算 3:1
domain: a11y
scope: [web]
platform: fluent
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Accessibility / Color"
    relation: quote
    note: 非文本组件与相邻颜色的对比阈值单列为 3:1
    clause: "Accessibility / Color"
    url: "https://fluent2.microsoft.design/accessibility/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

交互组件与非文本组件（如图标）对相邻颜色的对比度至少 3:1。

## 为什么

同一页把正文的门槛写成 4.5:1，把这条单独列为 3:1，对象也替换成了「交互组件与非文本组件」；原文只给了阈值与适用对象，没有解释为什么图形要低一档。

## 体征

浅灰描边的输入框压在白底上，不凑近看不出边界；浅色图标放在品牌浅蓝底上直接融掉；开关轨道与所在卡片同色，只靠位置关系辨认；把截图转成灰度，按钮轮廓消失。

## 修复

分别量图标、描边、轨道与相邻底色的这一对颜色，把对比提到 3:1 以上；加深前景或改底色都行，别只改一边。正文文字的门槛是另一道（见 RU-CL-05），不能拿图标的达标去抵。

## 正例反例

正例：输入框描边用 `#8a8886` 一类的深灰，白底上量得 3.9:1。反例：输入框用 `#e1e1e1` 描边，白底上约 1.3:1，只有光标提示这里能输入。

## 证据与边界

> "Interactive components and non-textual components (like icons) must have a contrast ratio of at least 3:1 against adjacent colors." —— Accessibility / Color

边界：原文只给阈值与对象，没给测量方法，也没说纯装饰图形是否在范围内——本条不替它扩。它与正文 4.5:1 并列出现在同一节的色域里，说明文字与图形是两个门槛：正文达标推不出图标达标。正文那条见 RU-CL-05；本条只管非文本的可见边缘。相邻色的定义（紧邻的那一层底色，而不是整块页面主色）由测量者判断，原文未细化。
