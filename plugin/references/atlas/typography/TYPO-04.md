---
id: TYPO-04
type: rule
stance: suggestion
title: 正文基准 16–18px，别搬印刷点数
summary: 屏幕正文基准取 16 或 18px；印刷品 10pt（约 13px）偏小
domain: typography
scope: [web]
platform: web
detect: scanner
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.97 / Ch.5 Type size"
    relation: quote
    note: 按屏幕阅读距离，基准取 16 或 18 像素
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

屏幕正文的基准字号取 16 或 18px（约 1–1.2em）。印刷品常见的 10pt（约 13px）是按更短的阅读距离定的，直接搬到屏幕上就偏小。

## 为什么

原书的因果是阅读距离：桌面屏的观看距离比印刷品远，离得越远，字号的可感大小越小，所以要按屏幕距离重设，而不是沿用印刷稿的点数。

## 体征

正文 13px，一屏塞进五六十行；读者要么凑近屏幕，要么把浏览器缩放调大才看得清，长文读到第三屏开始串行。

## 修复

把正文基准提到 16px 或 18px（原书两个值都算对，长文取 18px），并让字号阶梯整体随之上移一档，别只改正文一处；小屏不要因为空间紧张把基准压回 13px。

## 正例反例

- 正例：`body { font-size: 18px }`，正文列 65ch，行高与行长按新基准重算。
- 反例：沿用印刷稿的 10pt，正文 13px 配 1.5 行高，一屏五六十行，读三行就开始跳行。

## 证据与边界

> "Considering the typical distance and common text sizes in printed matter—about 10 points or roughly 13 pixels, which reflects shorter reading distances—I tend to make my base type size 16 or 18 pixels, or 1–1.2 ems." —— p.97

16 与 18 是作者的习惯值（「我倾向于」I tend to），不是测量结论；他明确说列出像素只是为了给大家一个共同尺度，随后又建议实际用 em/rem/百分比。这条定的是基准视觉大小，不规定单位形态，也不覆盖阶梯各档与行高。
