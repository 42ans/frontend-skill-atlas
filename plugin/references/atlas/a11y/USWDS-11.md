---
id: USWDS-11
type: rule
stance: constraint
title: 关闭按钮放最后，别让读屏先念它
summary: DOM 里先出现的先被念，× 抢在主内容前面
domain: a11y
scope: [web]
platform: web
severity: P2
detect: scanner
source_tier: guideline
evidence:
  - ref: uswds
    loc: "Modal > Accessibility guidance > Include the X close button at the end of the modal code"
    relation: quote
    note: 关闭按钮放 DOM 末尾，读屏就不会先念它
    clause: "Modal > Accessibility guidance > Include the X close button at the end of the modal code"
    url: "https://designsystem.digital.gov/components/modal/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
弹窗的「×」关闭按钮在 HTML 里要排在弹窗内容之后，视觉上仍可以放在右上角。

## 为什么
USWDS 说 CSS 会把关闭按钮显示在右上角，但如果把它写在 HTML 开头，部分读屏会先念「关闭 按钮」，用户得再按几次才听到标题和正文。把它写在内容末尾，读屏会先读弹窗标题，也方便直接进入正文。

## 体征
打开弹窗，读屏第一句是「关闭 按钮」，弹窗标题要再跳一次才听到；键盘 Tab 的第一站也是关闭，而不是弹窗里的主操作。

## 修复
把关闭按钮的标记移到弹窗内容末尾，用绝对定位固定到右上角；弹窗容器加 `aria-labelledby` 指向标题 `id`，需要时再用 `aria-describedby` 关联说明段。

## 正例反例
正例：标题、正文、按钮在前，「×」标记在末尾、视觉右上。
反例：「×」写成弹窗容器的第一个子元素，读屏先念关闭。

## 证据与边界
> "placing the close button at the bottom of the modal will prevent some screen readers from reading the close button first" —— USWDS / Modal

边界：这是给读屏朗读顺序做的取舍，不影响视觉位置；如果项目的弹窗组件自动把关闭按钮插到最前，需要改组件而不是逐页改。命令式弹窗（必须做完选择才能关）本就不显示「×」，不适用。
