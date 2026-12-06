---
id: USWDS-07
type: rule
stance: constraint
title: 月份用下拉，日与年用文本框
summary: 日与年做成下拉，比手打更难挑
domain: component
scope: [web]
platform: web
severity: P2
detect: render
source_tier: guideline
conflicts:
  - "govuk-design-system / Components > Date input: three fields for day, month and year, all text inputs"
evidence:
  - ref: uswds
    loc: "Create a user profile > Date of birth > What to do"
    relation: quote
    note: 日与年用文本输入，月份用下拉
    clause: "Date of birth > What to do > Do provide text entry fields for day and year inputs"
    url: "https://designsystem.digital.gov/patterns/create-a-user-profile/date-of-birth/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
记得住的日期（生日、证件上的日期）拆成三段：月份用下拉列出月份名，日与年用文本框；不要把日或年也做成下拉。

## 为什么
USWDS 的可用性测试显示月份用下拉更清楚、出错更少，而日和年做成下拉比文本输入更难用——用户要在长列表里滚动挑选，手机上尤其费劲。月份只有十来个选项，下拉是加分项。

## 体征
生日页的「日」是从 1 到 31 的下拉，「年」是从一百多年前一路排到今年的长下拉；用户要点开、滚很久、再点一次，而键盘输入两个数字就完了。

## 修复
月份换成 `select`，选项只写月份名（不要在名字前再挂数字前缀）；日与年用文本框，加 `inputmode="numeric"` 并限制字符长度；三段用一个 `fieldset` + `legend` 包起来，每段各有自己的可见标签。

## 正例反例
正例：月（下拉）+ 日（文本框）+ 年（文本框），三段各有标签。
反例：日、月、年全是下拉，年份列表长度夸张。

## 证据与边界
> "Do provide text entry fields for day and year inputs, and the Select component for month." —— USWDS / Date of birth
> "Avoid the Select component for day or year." —— USWDS / Date of birth

边界：这条针对「用户记得住、能自己填」的日期。要用日历挑选的场景（约时间、看星期几）USWDS 建议用日期选择器，但同样要求保留手动输入的通道。与 GOV.UK 的 Date input 做法不同：GOV.UK 是三段全用文本框、按日／月／年排；USWDS 是月／日／年、月份用下拉。两条规则都成立，冲突照录不裁决——按目标用户对日期写法的习惯选。
