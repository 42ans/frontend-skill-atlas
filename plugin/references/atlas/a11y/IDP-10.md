---
id: IDP-10
type: pattern
stance: constraint
title: 标签页只让当前项进 Tab 序列
summary: 每个 tab 都能 Tab 到，键盘用户要多按好几次
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.298 / Test-Driven Markup"
    relation: quote
    note: 只允许选中的标签被 Tab 聚焦，其余靠方向键
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
正确行为的标签界面里始终只有一个选中的标签，它应当是唯一能用 Tab 键聚焦的标签；其余标签设 `tabindex="-1"`，只能用方向键选择。

## 为什么
原书把这条写进「正确行为的标签界面」的定义（p.298），没有单独解释原因。它带来的效果是：Tab 只用来进出整个组件，组件内部的切换交给方向键。

## 体征
四个 tab 每个都默认可聚焦或都写了 `tabindex="0"`；从页面顶部按 Tab 要连按四次才越过头部的标签组；选中项没有 `aria-selected`，读屏不知道哪个是当前标签；方向键在标签上不起作用。

## 修复
给当前标签写 `aria-selected="true"`，其余写 `aria-selected="false"` 并加 `tabindex="-1"`；脚本在方向键切换时同步移动 tabindex 与焦点（p.298）。标签列表与面板的角色（tablist/tab/tabpanel）也要一起补齐。

## 正例反例
正例：选中的 tab 按 Tab 可进，左右方向键在标签间切换。
反例：所有 tab 都可 Tab 到，方向键没反应。

## 证据与边界
> "In correctly behaving tab interfaces, there should always be one selected tab" —— p.298
> "This should be the only element focusable by the user with the Tab key." —— p.298

边界：原书讲的是方向键即可改变选中项的模式（p.298）；其他标签激活模式原书没讨论。最后一段标签列表如果换成普通链接列表（不是 tab），每个链接都应当进 Tab 序列，这条不适用。
