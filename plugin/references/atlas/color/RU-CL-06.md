---
id: RU-CL-06
type: rule
stance: constraint
title: 颜色不能是唯一编码
summary: 颜色可以支持信息、也可以做装饰，但不能独自承载信息
domain: color
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.168 / Don’t rely on color alone"
    relation: quote
    note: 颜色用来辅助信息，不能作为唯一传达手段
  - ref: designing-interfaces
    loc: "p.314"
    relation: quote
    note: 颜色加形状的冗余编码帮助用户把数据分成几组
  - ref: the-icon-handbook
    loc: "p.65"
    relation: quote
    note: 图标的颜色只强化含义，须与其他标识并用
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

颜色不能是传达信息的唯一手段；它可以用来支持设计已经表达的内容，也可以用来做装饰与氛围，但不能独自承载信息。

## 为什么

原书：红绿色盲用户无法只凭颜色判断某个指标是变好还是变坏；而浅与深的明度差异，比两个不同色相之间的差异更容易分辨（p.167）。

## 体征

涨跌、状态、图表系列只靠红/绿或只靠色相区分，图标与文案都不变；把截图转成灰度后，信息全部丢失。

## 修复

给每处靠颜色区分的信息加第二重编码：涨跌加 ↑ / ↓ 或正负号，状态加图标加文字标签，多系列图表改用明度差而不是纯色相差。

## 正例反例

- 正例：指标卡写 +12% 并带向上箭头与「较上周」，颜色只是第三重提示。
- 反例：三个状态标签只有红/黄/绿三色，文字都写「状态」，灰度打印后完全无法区分。

## 证据与边界

> "Always use color to support something that your design is already saying; never use it as the only means of communication." —— p.168
> "The redundant encoding helps a user visually separate the three data groups." —— p.314
> "The key is not to use colour alone to convey the message, but to use it in conjunction with other identifiers." —— p.65

这是全书少见的无条件措辞（always / never），所以这里写成约束而非建议。限定：原书给的替代手段是图标（p.166）与明度对比（p.167）两种。**它没有禁止装饰色**——p.224–233 另有专章教用彩色强调边与背景营造氛围，与本条不冲突：本条禁的是「只有颜色、没有别的信号」。

另见 inclusive-design-patterns p.281（错误提示不能只靠红色判定）与 p.134（当前页除颜色外要加下划线等标记）：都是本条在具体状态上的实例。
