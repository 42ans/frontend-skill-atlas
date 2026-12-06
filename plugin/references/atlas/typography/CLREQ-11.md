---
id: CLREQ-11
type: rule
stance: constraint
severity: P2
title: 行末全角标点收成半字宽
summary: 行末的逗号句号只占半个字，右缘才齐
domain: typography
scope: [web]
platform: web
detect: render
source_tier: standard
evidence:
  - ref: clreq
    loc: "6.2.2.3 Procedures for inter-character spacing reduction（p.88）"
    relation: quote
    note: 引 GB/T 15834 5.1.10，行末标点占半字
    clause: "6.2.2.3 Procedures for inter-character spacing reduction（6.2.2 Line adjustment）"
    url: "https://www.w3.org/TR/clreq/#procedures_for_inter-character_spacing_reduction"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

占一个字的全角标点排在行末时，应缩掉末侧半个字，只占半字宽（原文引 GB/T 15834—2011 的 5.1.10）。

## 为什么

原文给的理由是美观：全角标点的字面靠向被标文字一侧，行末会多出半个字的空，右缘就凸出去了。西文标点通常不做这个收缩，中文要做。

## 体征

每行末尾的「，」「。」比其它行多占半个字，右缘呈锯齿；或者标点被整体推到下一行，上一行短一截、行尾留白。

## 修复

用 text-spacing-trim 或 font-feature-settings: "halt"（落地需确认支持）；两者都不支持时不要用负 margin 硬拉，会把断行计算算错。

## 正例反例

- 正例：行末「，」只占半字，右缘与其它行齐平。
- 反例：行末「，」占满一字，右缘比其它行凸出半个字。

## 证据与边界

> "if a full-width punctuation occurs at the end of a line, it should take up 1/2 em for a more pleasing aesthetic" —— 6.2.2.3 Procedures for inter-character spacing reduction（p.88）

来源笔记 CLREQ-SPC-07。边界：依赖字体的 halt 特性与 UA 支持，text-spacing-trim 在部分浏览器仍默认关闭。不支持时行末留半个字的缺口是可接受回退，不算排版错误；反之用负 margin 或绝对定位去凑，会连带破坏断行与选字。
