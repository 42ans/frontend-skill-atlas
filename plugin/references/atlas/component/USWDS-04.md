---
id: USWDS-04
type: rule
stance: constraint
title: 下拉的标签不能被默认项顶替
summary: 「请选择」不是标签，标签得一直看得见
domain: component
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: uswds
    loc: "Create a user profile > Date of birth > Accessibility > Always use a label on the Select component"
    relation: quote
    note: 不能用默认选项替代下拉的标签
    clause: "Date of birth > Accessibility > Always use a label on the Select component"
    url: "https://designsystem.digital.gov/patterns/create-a-user-profile/date-of-birth/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
每个下拉控件都要配一个可见标签；不要用「请选择…」这类默认选项来代替标签。

## 为什么
USWDS 以月份下拉举例：不能去掉「Month」标签、只让菜单默认读「Select a month」。选项一旦被选中就不再显示，靠它当标签等于标签会消失；读屏进入下拉时首先需要的是这个控件在问什么。

## 体征
月份下拉前面没有「月」字，唯一的提示是展开后第一项「- 请选择 -」；读屏只念「组合框」；选好月份后，页面上再也找不到这一栏问的是什么。

## 修复
给下拉配 `<label for="…">`（如「月」），默认项保持「- 请选择 -」；不要把标签用 `display:none` 或 `.sr-only` 藏掉——它必须可见。如果视觉上需要更紧凑，把标签放在下拉正上方而不是删掉。

## 正例反例
正例：「月」标签 + 下拉，默认项「- 请选择 -」。
反例：无标签，下拉第一项写「Select a month」，选中后控件失去问题文本。

## 证据与边界
> "Always use a label on the Select component. Don't replace it with the default menu option" —— USWDS / Date of birth

边界：这条讲的是「用默认选项冒充标签」，不是说下拉必须放在字段上方——标签位置由布局决定。已经用 `aria-labelledby` 指向页面上可见问题文本（如 legend）的下拉，算合规。
