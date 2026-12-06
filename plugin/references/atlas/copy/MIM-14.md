---
id: MIM-14
type: rule
stance: constraint
title: 一个概念只用一个名称
summary: 同物异名与同名异物，都会让用户在页面上认不出
domain: copy
scope: []
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-with-the-mind-in-mind
    loc: "Ch.16 / Many Factors Affect Learning"
    relation: quote
    note: 术语与概念必须严格 1:1
review: unreviewed
modality_check: 原文用 should map strictly 1:1（应当严格一一对应），是规范语气；本库记为约束，因为同物异名/同名异物在用户侧就是找不到东西，不是风格偏好。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
同一个概念在全站只用一个名称；也不要让一个词同时指两件事。术语与概念必须严格一对一。

## 为什么
书的规则是「严格 1:1」：永远不要为同一个概念用不同术语，也不要用同一个术语指不同概念（Ch.16）。同物异名让用户对不上号，同名异物让他选错——两种都会让界面看起来「我找不到我上次看见的那个东西」。

## 体征
「账号 / 账户 / 用户 ID」混用；「项目」既指整个工作区又指其中一页；同一个动作在按钮上叫「保存」、在提示里叫「提交」。

## 修复
维护一份词表（概念 → 唯一首选词 + 禁用同义词），文案、导航、错误提示都从表里取；代码里的变量名可以不同，界面文字必须一致。

## 正例反例
正例：全站统一用「工作区」，页面里那一层叫「页面」。
反例：导航写「项目」，面包屑写「工作区」，按钮写「空间」。

## 证据与边界
> "This means that terms and concepts should map strictly 1:1. Never use different terms for the same concept, or the same term for different concepts." —— Ch.16 / Many Factors Affect Learning

边界：行业已有更强约定的术语先用那一套，但**仍需先落进词表**；切换说法时要全局替换，不能新旧并存。
