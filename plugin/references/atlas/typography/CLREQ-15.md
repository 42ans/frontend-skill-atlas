---
id: CLREQ-15
type: rule
stance: constraint
severity: P1
title: 中文有横排与直排两种行文模式
summary: 同一套字符换方向即可复用，标点字面随模式调
domain: typography
scope: [web]
platform: web
detect: judgment
source_tier: standard
evidence:
  - ref: clreq
    loc: "2.1.1 Writing modes in Chinese（p.8）"
    relation: quote
    note: 中文行文模式分直排与横排两种
    clause: "2.1.1 Writing modes in Chinese（2.1 Writing mode）"
    url: "https://www.w3.org/TR/clreq/#writing_modes_in_chinese_composition"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

中文排版有直排与横排两种文本方向；同一套字符原则上换方向即可复用，只需调整部分标点的字面分布与方向。

## 为什么

原文的理由来自活字：汉字与标点自活字时代起就是 1:1 的正方形字框，无论直排横排都能用同一批活字，改的只是方向；需要动的只有标点——字面分布要随书写方向调整。

## 体征

直排页面用 transform: rotate 或逐字换行拼出来，标点不跟着转向、行序也不对；或整站只做横排，繁体语境的直排内容被硬压成横排。

## 修复

用 writing-mode: vertical-rl 交给 UA 处理字形与标点方向；行内西文用 text-orientation 选 upright 或 mixed；不要用 transform: rotate 模拟整页竖排。

## 正例反例

- 正例：article { writing-mode: vertical-rl }，整页直排，标点方向随模式自动变。
- 反例：用固定宽度加逐字换行拼竖排，标点仍是横排字形，行序从左往右。

## 证据与边界

> "Chinese composition has two text directions, vertical writing mode and horizontal writing mode." —— 2.1.1 Writing modes in Chinese（p.8）

来源笔记 CLREQ-VER-01。边界：横排是大陆的绝对主流，直排是繁体语境的选项，不是默认。直排下的 ruby、text-combine-upright、行内西文旋转各家实现不一，落地需确认支持；用 rotate 硬凑的「伪竖排」连标点都错，比不做更糟。
可检测性：归人看——直排是否成立取决于语境（繁体/直排需求）与实现是否正确，机器只能看见 transform: rotate。
