---
id: TYPO-06
type: technique
stance: suggestion
title: 标题字号从正文的 2–3 倍起
summary: 先按正文 ×2 或 ×3 取标题起手值，再按排布微调
domain: typography
scope: [web]
platform: web
detect: scanner
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.103 / Ch.5 Headlines"
    relation: quote
    note: 用翻倍或翻三倍的简单倍数找标题字号
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

标题字号可以从正文的 2 倍或 3 倍取起点，再在这个比值上按实际排布微调；原书给的做法是先定正文、翻倍或翻三倍得到标题，副题落在两者中间。

## 为什么

原书没解释倍数本身，只说标题通常设在比正文大的某个比例上；用简单的倍数推算比凭感觉猜快，也能顺带把副题塞进中间那一档。

## 体征

h1 只比正文大一点点，标题与正文挤在同一视觉档位；读者要靠位置和字重才认出这是标题，扫读时先把它跳过去，读完标题还要再回头确认这是不是标题。

## 修复

把标题字号从「正文 +4px」改成「正文 ×2 或 ×3」：正文 18px 时 h1 取 36px 或 54px 起跳，副题在两者之间取一档，再按排布收。（18 / 36 / 54 为应用值，非原书；原书举的例是正文 12px、标题 32px。）

## 正例反例

- 正例：正文 18px、h1 40px（约 2.2 倍）、h2 28px，三档肉眼可辨。
- 反例：正文 18px、h1 22px，只差 1.2 倍，标题混在正文里，读者靠加粗才认出它。

## 证据与边界

> "I usually work in simple math, doubling or tripling the body text size to find a potential headline size." —— p.103

这是起手值：原书紧接着说这些数字只是粗略起点，排出来后一定要看实际效果（p.103）。它举例用的正文基准比现在小得多，按现在的基准翻倍，跨度会更大，实际要按断点、标题长度与行长收；它也不管阶梯内部各档怎么排。
