---
id: RU-TY-04
type: rule
stance: suggestion
title: 行高与字号成反比
summary: 小字用更高行高，大字用更矮行高；标题可以到 1
domain: typography
scope: [web]
platform: web
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.125 / Line-height is proportional"
    relation: quote
    note: 行高与字号反比，小字更松、大字更紧
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

行高与字号成反比：小字用更高的行高，大字用更矮的行高。

## 为什么

原书：字小时眼睛在换行处更容易找错行，需要更多行距帮忙；字大了眼睛不需要这份帮助，所以大标题甚至可以不加额外行距、line-height 取 1。

## 体征

全站一条 `line-height: 1.5` 继承到所有字号：48px 标题上下各空出一大片、像两段，而 12px 的说明文字仍然挤在一起。

## 修复

按字号分档写行高：正文 1.5–1.6；12–13px 小字 1.6–1.7；30px 以上标题 1.1–1.2；超大标题取 1。（这一组分档数值是应用值，非原书）

## 正例反例

- 正例：`h1 { font-size: 3rem; line-height: 1 }`，`p { font-size: 1rem; line-height: 1.6 }`。
- 反例：`body { line-height: 1.5 }` 一路继承到 48px 标题，标题上下空得像被拆成两块。

## 证据与边界

> "Line-height and font size are inversely proportional — use a taller line-height for small text and a shorter line-height for large text." —— p.125
> "you might not need any extra line spacing" —— p.124

限定：上一节还要求行高随行宽变化（窄内容可 1.5，宽内容可能要高到 2，p.123），所以这条只管字号这一维，不能单凭它把行高定死；原书对超大标题用的是「可能不需要」的措辞，不是必须。
