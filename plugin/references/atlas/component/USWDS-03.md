---
id: USWDS-03
type: rule
stance: constraint
title: 带分段的号码别拆成多个框
summary: 电话、社保号、卡号拆三段，小标签就没意义了
domain: component
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: uswds
    loc: "Text input > Accessibility guidance > Avoid splitting numbers"
    relation: quote
    note: 分段字段的标签对读屏用户常常没有意义
    clause: "Text input > Accessibility guidance > Avoid splitting numbers"
    url: "https://designsystem.digital.gov/components/text-input/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
电话号码、社保号、卡号这类本身带分段结构的号码，用一个输入框收；不要按段拆成多个框。

## 为什么
USWDS 说每个框都要单独给标签，而被拆碎的段标签（区号、局号、校验位）对读屏用户往往没有意义；分段字段还会增加交互成本，用户要反复 Tab 才能填完一个号码。

## 体征
电话三个框「区号」「中间三位」「最后四位」，读屏一次只念一个框；卡号四框各四位，粘贴时只落进第一格；用户从通讯录复制整串号码，得手动切三段。

## 修复
合成一个 `tel` 或 `text` 框，用 input mask 显示分隔符（如 `___-___-____`）；解析时去掉空格与连字符再存储，不要要求用户自己敲连字符。

## 正例反例
正例：一个「电话」框，输入时自动补连字符。
反例：「区号」「交换号」「号码」三个必填框。

## 证据与边界
> "Avoid breaking numbers with distinct sections (such as phone numbers, Social Security Numbers, or credit card numbers) into separate input fields." —— USWDS / Text input

边界：USWDS 针对的是「本身有分段、但用户心里是一个整体」的号码。日期是另一种情况——USWDS 反而建议拆成月、日、年三格（见 USWDS-07），因为用户本来就按三部分记日期。验证码这类逐位输入也不在本条范围内。
