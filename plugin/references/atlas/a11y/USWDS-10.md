---
id: USWDS-10
type: rule
stance: constraint
title: 不能改的值用只读，不用禁用
summary: 灰掉的输入框 Tab 到不了，读屏也不说为什么
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: uswds
    loc: "Form > Disabled states for components in forms"
    relation: quote
    note: 禁用态对比度低、读屏无反馈、键盘不可聚焦
    clause: "Form > Disabled states for components in forms > Avoid disabled states"
    url: "https://designsystem.digital.gov/components/form/"
  - ref: uswds
    loc: "Text input > Accessibility guidance > Choose disabled or read-only behavior deliberately"
    relation: quote
    note: 需要查看或复制时用只读
    clause: "Text input > Accessibility guidance > Choose disabled or read-only behavior deliberately"
    url: "https://designsystem.digital.gov/components/text-input/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
表单里的值尽量保持可用；确实不能改时用只读而不是 `disabled`，并写清为什么不能改。

## 为什么
USWDS 说禁用态对比度低、不给读屏用户任何有意义的反馈、键盘用户也聚焦不到；它建议保持控件可用，用提示文字和就地校验帮人改对。文本输入页进一步区分：只读仍然可聚焦、值仍会提交，用在用户需要查看或复制某个值的时候。

## 体征
「账户类型」一栏灰着，Tab 直接跳过；读屏完全不提这一栏，用户不知道页面上有这个信息；想复制账号却选不中灰字。

## 修复
把 `disabled` 改成 `readonly`（可聚焦、可复制、值仍提交），旁边加一行「此值由系统带出，如需修改请联系…」；确实要挡点击的（如防重复提交）用 `aria-disabled="true"` 加 JS 拦截，并写明原因。注意只加 `aria-disabled` 不会真的阻止编辑。

## 正例反例
正例：只读的「申请编号」，可聚焦可复制，旁边一句说明。
反例：整个「个人信息」区块全部 `disabled`，键盘跳不过去，颜色还淡到看不清。

## 证据与边界
> "Avoid disabled states, especially for text inputs." —— USWDS / Form
> "Use read-only behavior when users need to review or copy a value." —— USWDS / Text input

边界：USWDS 没把禁用一律判死——它承认少数情形下禁用能防错（如处理中防重复提交、预约里不可选的日期），条件是解释清楚为什么。与 GOV.UK 的按钮指南有张力：GOV.UK 说只有研究证明更好懂时才用禁用按钮；讨论对象不同（输入框 vs 按钮），冲突留在原处。
