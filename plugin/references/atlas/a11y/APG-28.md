---
id: APG-28
type: rule
stance: constraint
title: 网格用现成的标签元素
summary: 表格标题就在上方，网格却是无名容器，读屏念不出它是什么
domain: a11y
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "WAI-ARIA Roles, States, and Properties"
    relation: quote
    note: 界面上有元素在给网格当标签时，网格的名字引用它
    clause: "APG — WAI-ARIA Roles, States, and Properties"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/grid/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

页面上已经有元素在给网格当标签时，网格的名字就指向那个元素。

## 为什么

引文的条件是「界面上存在一个起标签作用的元素」，动作是让网格去引用它。绕开它另写一串字符串，就多出一份要同步的文字（机制推断，理由同 APG-20：两份字符串靠人记得一起改）。

## 体征

- 表格上方有个 `<h3>本月订单</h3>`，网格容器没有任何名字，读屏只念「网格」。
- 网格写 `aria-label="表格"`，屏幕上方标题却是「本月订单」，两个词对不上。
- 标题是同行的一个 `<div>`，网格没引用它，两者在无障碍树里没有关系。

## 修复

给那个可见的标签元素一个 `id`，网格写 `aria-labelledby="<那个 id>"`。

## 正例反例

正例：`<div role="grid" aria-labelledby="cap">` 配 `<h3 id="cap">本月订单</h3>`。
反例：`<div role="grid" aria-label="表格">`，上方另有一个「本月订单」标题。

## 证据与边界

> "If there is an element in the user interface that serves as a label for the grid" —— APG — WAI-ARIA Roles, States, and Properties

边界：引文只给了条件那半句，没说什么情况下该自己命名——没有现成标签元素时才轮到自己（我们的推断，同一节还有一句讲「网格自己带标签时怎么办」，本批未取）。它也没说网格的 caption 算名称还是描述：表格页把那类说明归到描述，与本条不是同一条通道（见 APG-25）。证据行截在条件句上：后半「用 `aria-labelledby` 指向该元素」里属性名在源页面带内联标记，逐字嵌入会让证据行无法被机器核对。
