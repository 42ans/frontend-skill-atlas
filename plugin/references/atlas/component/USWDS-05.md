---
id: USWDS-05
type: rule
stance: constraint
title: 选择不该顺手提交表单
summary: 选项一被选中就跳页，读屏还在念那一项
domain: component
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: uswds
    loc: "Date picker > Accessibility guidance > Avoid auto-submission"
    relation: quote
    note: 自动提交会打断读屏逐项朗读
    clause: "Date picker > Accessibility guidance > Avoid auto-submission"
    url: "https://designsystem.digital.gov/components/date-picker/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要用 JavaScript 在某个选项被选中的瞬间提交表单或跳转页面；把它改成一次显式的按钮操作。

## 为什么
USWDS 说读屏在朗读选项时会把每一项都「选中」一遍，自动提交因此会被反复触发，页面在用户还没听完就换掉了。用户也失去了「先比较选项再决定」的机会。

## 体征
国家下拉里按方向键往下浏览，每过一项整页就刷新；日期选择器点完月份表单立即提交；筛选项一改就跳到结果页，回退后选项已被重置。

## 修复
删掉 `change` 事件里的 `submit()` 或 `location.href`；改为下拉 +「继续」按钮；如果确实需要即时反馈，就地更新结果区（fetch 后替换局部内容），不要提交整页。

## 正例反例
正例：下拉选完不跳转，点「查看结果」再更新列表。
反例：`<select onchange="this.form.submit()">` 用于筛选或日期选择。

## 证据与边界
> "Don't use JavaScript to automatically submit the form (or do anything else) when an option is selected." —— USWDS / Date picker

边界：USWDS 说的是「选中即提交」这类自动行为；用户主动触发的搜索按钮、回车提交不在其中。下拉里就地展开二级选项（不提交、不跳转）也不算违反。
