---
id: WCAG-10
type: rule
stance: constraint
severity: P2
title: 知道怎么改就给建议，不知道别编
summary: 能给出修正方式时给；系统也不知道时不必凑一句
domain: a11y
scope: [web]
platform: web
detect: judgment
source_tier: standard
evidence:
  - ref: wcag
    loc: "Understanding / Error Suggestion > Intent of Error Suggestion"
    relation: quote
    note: 存在可能的修正方式时才要求给建议
    clause: "SC 3.3.3 Error Suggestion"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion"
  - ref: wcag
    loc: "Understanding / Error Suggestion > Intent of Error Suggestion"
    relation: quote
    note: 知道错了但不知道怎么改，用户会放弃
    clause: "SC 3.3.3 Error Suggestion"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

检出输入错误后，如果存在已知的修正方式，就要给出修正建议——正确格式、允许值清单，或最接近的候选；没有可靠建议时不做要求，别用一句「请检查输入」冒充建议。

## 为什么

3.3.1 只让人知道「错了」，这条要把人推到「能改」：规范给的因果是，认知障碍的人可能看不懂该怎么改，低视力的人可能找不准该改哪，结果是明知出错仍然放弃表单。所以建议要具体到「改成什么」，而不是「再试一次」。规范用的是条件句——if it is possible——不是无条件要求。

## 体征

月份字段输入「12」，只回「无效」；密码规则在提交失败后才第一次出现；错误文案写「输入有误，请重试」；有限值字段（省份、月份、货币）不给可选项；建议与实际规则不一致（提示「至少 8 位」而校验要 10 位）；把建议写成一句道歉。

## 修复

让错误文案二合一：说清错在哪 + 怎么改。有限值字段列出允许值或给最接近的候选（「您是不是想输 December？」）；格式类字段给示例；规则类错误先写规则再校验，别让人靠试错。规则本身复杂到无法一句话说清时，给一个可展开的说明入口。

## 正例反例

正例：月份无效时提示「可填 1–12，或输入 January 至 December 之一」。
反例：只显示「无效输入」并要求重新提交。

## 证据与边界

> "The intent of this success criterion is to ensure that users receive appropriate suggestions for correction of an input error if it is possible." —— SC 3.3.3 Error Suggestion
> "users may abandon the form because they may be unsure of how to correct the error even though they are aware that it has occurred" —— SC 3.3.3 Error Suggestion

边界：规范明确不是每个错误都能给出建议（if it is possible）；为了「有建议」而编造规则，比不给更糟。建议可以由作者写，也可以由 UA 依据程序化信息生成。这条不要求把建议做成交互式的「一键修正」，只要求文字上可执行。与 3.3.1 的关系是递进：先识别、再建议，可以共用一句文案；单纯报错满足 3.3.1 但不满足本条。
