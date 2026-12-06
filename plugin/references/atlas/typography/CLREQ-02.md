---
id: CLREQ-02
type: rule
stance: constraint
severity: P1
title: 中文对齐不只是调词距
summary: 中文的行内调整手段比西文多，只调词距会失真
domain: typography
scope: [web]
platform: web
detect: scanner
source_tier: standard
evidence:
  - ref: clreq
    loc: "6.2.2.1 Necessity for line adjustment（p.86）"
    relation: quote
    note: 中文对齐可调项多于西文，不能照搬词距
    clause: "6.2.2.1 Necessity for line adjustment（6.2.2 Line adjustment > 6.2.2.1）"
    url: "https://www.w3.org/TR/clreq/#necessity_for_line_adjustment"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

中文两端对齐可调的地方不止词距——词距、中西间距、标点宽度、字距都在可调范围；照搬「调词距」这一招会失真。

## 为什么

原文把两边的着力点摆开：西文的两端对齐「靠调单词之间的空白」，而中文「可选项更多」。西文单词之间本来就有可伸缩的空白，中文没有，能调的着力点不同，做法就不能照搬。

## 体征

DevTools 里 word-spacing 被写成一个非零值，中西之间的空隙被均匀放大，标点两侧与汉字字距纹丝不动；西文多的行缝隙宽得能塞字，纯中文行照样紧排。

## 修复

去掉 word-spacing 的手工补偿，交给 text-align: justify 的默认行内调整；标点宽度用 text-spacing-trim，中西间距用 text-autospace（两者落地都需确认支持，见边界）。

## 正例反例

- 正例：正文 justify + word-spacing: normal，中西间距由 UA 或字体处理。
- 反例：p { text-align: justify; word-spacing: 0.15em }，中文行看着更松，西文词距被推爆。

## 证据与边界

> "there are more options for line justification when it comes to Chinese typesetting" —— 6.2.2.1 Necessity for line adjustment（p.86）

来源笔记 CLREQ-ALN-02。边界：text-spacing-trim 与 text-autospace 支持不齐（Firefox 长期没有 text-autospace），不支持时只能退回 justify 的默认行为，不要用 word-spacing 去顶这一层。原文只说中文可调项更多，没规定调整的优先级——优先级在同节之后才给。
