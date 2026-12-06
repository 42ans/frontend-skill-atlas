---
id: CLREQ-03
type: principle
stance: constraint
severity: P1
title: 先挤压，挤不动才拉伸
summary: 行内调整先压标点与空白，压不够才拉字距
domain: typography
scope: [web]
platform: web
detect: render
source_tier: standard
evidence:
  - ref: clreq
    loc: "6.2.2.2 Reduction and expansion of inter-character spacing（p.87）"
    relation: quote
    note: 原文写作指导原则：先做空间压缩
    clause: "6.2.2.2 Reduction and expansion of inter-character spacing（6.2.2 Line adjustment）"
    url: "https://www.w3.org/TR/clreq/#reduction_and_expansion_of_inter-character_spacing"
  - ref: clreq
    loc: "p.89"
    relation: paraphrase
    note: 夹注括号的挤压只发生在开始括号前、结束括号后
  - ref: clreq
    loc: "p.88"
    relation: paraphrase
    note: 西文词距的挤压下限是 1/4 em
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

行内调整的顺序是先挤压、后拉伸：为了让版面紧凑易读，先做空间压缩；压缩不足以达到行长，才在可接受处加空。

## 为什么

原文把这句写成 guiding principle，给出的理由是可读性——挤压让行更紧、更好读，拉伸会把字间推开。它没有说拉伸绝对不可用，只说先试压缩。

## 体征

行末只差一两个字，整行字距却被均匀拉开；标点两侧的白很宽，字缝反而紧，说明调整方向做反了。

## 修复

让正文走 text-align: justify 的默认收缩路径，不要用 letter-spacing 手工补差；标点挤压交给 text-spacing-trim（落地需确认支持）。必须手调时，先压标点两侧，再动字距。

## 正例反例

- 正例：行末差半个字，靠行末标点收半个字宽补齐，字距不动。
- 反例：行末差半个字，给整行加 letter-spacing: 0.02em 拉齐。

## 证据与边界

> "the guiding principle is to attempt to implement space reduction first" —— 6.2.2.2 Reduction and expansion of inter-character spacing（p.87）

来源笔记 CLREQ-ALN-03。边界：先挤后拉的先后由 UA 的换行算法内部决定，CSS 没有对应开关，这条只能靠「不手加拉伸」来落实。text-spacing-trim 在部分浏览器仍默认关闭；不支持时挤压这一半也做不了，就退回默认 justify，不要用负 letter-spacing 硬挤。

挤压的位置与下限另有规定：夹注括号只在开始括号前、结束括号后收，西文词距最小到 1/4 em，不是可以无限压（clreq p.89、p.88）。
