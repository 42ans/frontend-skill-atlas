---
id: RU-CL-05
type: rule
stance: constraint
title: 正文对比度 4.5:1，大字 3:1
summary: 正文（约 18px 以下）对比度至少 4.5:1，较大文字至少 3:1
domain: color
scope: [web]
platform: web
severity: P0
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.162 / Accessible doesn’t have to mean ugly"
    relation: quote
    note: WCAG 推荐值：正文 4.5:1，大字 3:1
  - ref: accessibility-for-everyone
    loc: "p.68"
    relation: quote
    note: 低对比之苦不限于低视力读者：旧显示器与强光下人人受影响
  - ref: accessibility-for-everyone
    loc: "p.69"
    relation: quote
    note: 字大或加粗后可以改用对比稍低的颜色
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

正文（约 18px 以下）与其背景的对比度至少 4.5:1，较大文字的对比度至少 3:1。

## 为什么

原书引的是 WCAG 的推荐值，并指出深字浅底很容易达标，一旦把文字或底换成彩色，达标就变难了。

## 体征

浅灰说明文字压在浅灰底上（如 #9ca3af on #f9fafb，约 2.43:1）；或者白字压在品牌蓝按钮上（#fff on #3b82f6，约 3.68:1），正文尺寸下都不达标。

## 修复

逐个测「文字色 / 实际底色」的对比度，不到 4.5:1 就把文字往同一色系更深一档挪；彩色底上的浅色文字改成深色文字压在浅色底上（原书的翻转做法，p.164）。

## 正例反例

- 正例：正文 #1f2937 on #ffffff（约 14.68:1），次要文字 #4b5563 on #ffffff（约 7.56:1）。
- 反例：白字 #fff 压在 #3b82f6 上做按钮文案，实测约 3.68:1，正文尺寸不达标。

## 证据与边界

> "normal text (under ~18px) has a contrast ratio of at least 4.5:1, and that larger text has a contrast ratio of at least 3:1" —— p.162
> "all readers struggle with low-contrast text, especially if they’re using old displays or sitting in bright sunlight." —— p.68
> "This frees you up to use slightly lower-contrast colors" —— p.69

限定：原书用的是 WCAG 的「推荐」措辞，是推荐门槛而非法律要求；「~18px」也带着约数。这条只管静态对比度，不覆盖 hover / 禁用态，也不覆盖图片上的文字（那是 p.203–206 的另一套做法）。

另见 accessibility-for-everyone p.68–69：低对比不只困扰低视力读者，旧屏与强光下所有人都会吃力；反过来，大字加粗本身已够突出，才允许退到 3:1 这一档。
