---
id: VALE-02
type: rule
stance: constraint
title: 技术规范里不用全大写情态词
summary: MUST、REQUIRED 写成 must、required
domain: copy
scope: [web]
platform: any
context: en
severity: P2
detect: scanner
source_tier: wheel
evidence:
  - ref: gds-vale-styles
    loc: "gds-style-guide-technical.md:95"
    relation: quote
    note: 全大写整段难读；技术规范的十个情态词因此改成小写
    clause: "gds-vale-styles gds-style-guide-technical.md:95"
    url: "https://github.com/alphagov/gds-vale-styles/blob/main/gds-style-guide-technical.md"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
英文技术规范或表单说明的正文里，用全大写的 MUST、MUST NOT、SHALL、REQUIRED、RECOMMENDED、OPTIONAL、MAY 当强调即算毛病；写成小写，强调交给句式。

## 为什么
规范在 Capitalisation 下说全大写整段很难读；vale 的 NoCapsInSpecs 据此把 RFC 2119 的十个情态词列成全大写→小写的替换表，并在注释里说明用户研究显示技术规范的关键词没有大写必要。

## 体征
表单说明写 "You MUST upload a copy"，或表格里整行 "REQUIRED" 与正常句子混排；同页另有一处写 "you must"，大小写读不出含义差别。

## 修复
把全大写情态词改成小写：MUST→must、MUST NOT→must not、SHALL→shall、SHALL NOT→shall not、SHOULD→should、SHOULD NOT→should not、REQUIRED→required、RECOMMENDED→recommended、OPTIONAL→optional、MAY→may。

## 正例反例
正例：You must upload a copy of your passport.
反例：You MUST upload a copy of your passport.

## 证据与边界
> "DO NOT USE BLOCK CAPITALS FOR LARGE AMOUNTS OF TEXT AS IT’S QUITE HARD TO READ." —— gds-style-guide-technical.md:95

边界：只认整词全大写，且所在文本节点要有小写字母、至少四个词——单词徽章（OPTIONAL）、全大写标签（THIS FIELD IS REQUIRED）与代码里的枚举值不判。MAY 与月份 May 靠大小写区分，这里只抓全大写，不会误伤月份。
