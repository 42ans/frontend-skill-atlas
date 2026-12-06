---
id: RWD-09
type: rule
stance: suggestion
title: 优先缩放而非裁剪
summary: 绝大多数情况下 max-width 比 overflow 有用
domain: layout
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.67 / Ch.3 Flexible Images"
    relation: quote
    note: overflow 很少比缩放更合适
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
处理图片与容器的宽度冲突时，优先用 `max-width` 缩放，而不是用 `overflow` 裁切。

## 为什么
书的经验判断是：在绝大多数情况下，裁切（overflow）通常不如用 `max-width` 缩放有用（p.67）。裁切会丢掉画面的一部分——而且是不可预期的一部分；缩放在任何宽度下都保留完整内容，只是变小。

## 体征
窄屏把图片右半边裁掉；头像被裁成半个脸；用 `object-fit: cover` + 固定高宽比硬裁。

## 修复
图片默认 `max-width: 100%; height: auto`；确实需要固定比例的封面图时，才用裁切，并确认裁掉的部分不重要。

## 正例反例
正例：详情图在小屏整体缩小，内容完整。
反例：固定高度 + `object-fit: cover`，窄屏裁掉主体。

## 证据与边界
> "In fact, I’ve found that in the overwhelming majority of cases, overflow is generally less useful than scaling the image via max-width." —— p.67

边界：「大多数情况」不是全部——需要统一视觉比例的卡片封面、视频封面用裁切是对的；判据是「被裁掉的部分是否承载信息」。
