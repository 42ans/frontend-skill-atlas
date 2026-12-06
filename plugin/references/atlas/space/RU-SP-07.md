---
id: RU-SP-07
type: principle
stance: suggestion
title: 做密要是个决定，不是默认
summary: 界面变挤往往是没人管，不是有人选的
domain: space
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.69 / Dense interfaces"
    relation: quote
    note: 密集本身没错，错在它是默认结果而不是刻意选择
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

把界面做密，应当是一个刻意的决定；「内容多，所以挤」不是理由。

## 为什么

原话要的只是一个自觉：密与疏都可能是对的，但默认挤出来的密，通常是没人做过取舍的结果。后排数据类界面（监控、交易、运维）密得有道理，营销页挤成这样只是省事。

## 体征

每一块都紧贴、没有分组留白；同样的密度出现在落地页和后台表格里；问「为什么这么挤」，答不上来是谁定的。

## 修复

先写下这一屏的密度理由（一屏要同时看多少行/多少列、用户是扫还是读），再据此定间距与行高；理由写不出来的地方，就是该放松的地方。

## 正例反例

正例：交易终端一行 40 条报价，密度是为了同屏比较，行高与间距都为此收窄。
反例：品牌落地页把三张卡片挤成一排、文字贴边，只因为「一屏放得下」。

## 证据与边界

> "The important thing is to make this a deliberate decision instead of just being the default." —— p.69

边界：原书没说密好还是疏好，只说别让它默认发生。这条不产出具体数值，是判断类条目。
