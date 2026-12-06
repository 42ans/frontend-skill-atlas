---
id: APG-15
type: rule
stance: constraint
title: 树里焦点和选中要能看出是两处
summary: 焦点项和选中项同一种高亮，用户分不清选了什么
domain: a11y
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Tree View Pattern / About This Pattern"
    relation: quote
    note: APG 要求视觉上把「被选中的节点」与「拥有焦点的节点」区分开
    clause: "APG — Tree View Pattern / About This Pattern"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/treeview/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

树的视觉设计要能区分两件事：哪些节点是被选中的，哪一个节点当前拥有焦点。

## 为什么

树里这两个状态会同时存在、而且经常不重合：焦点在甲节点上浏览，选中集合里是乙节点和丙节点。引文点出这需要视觉上分开表达。若两者共用一种高亮，屏幕上只剩一个色块，用户看见的是「焦点在这」，读屏念的是「选中了那三条」，两边说不通。

## 体征

- 焦点移走时，原来的选中项也跟着褪色——因为选中样式挂在 `:focus` 上。
- 焦点项和选中项同色，用户无法判断当前选中的到底是哪几条。
- 读屏报「已选中」，画面上却只有一圈焦点环，看不出选中范围。

## 修复

两套样式：焦点用 `:focus-visible` 的轮廓线，选中用底色或勾选标记，二者可以叠加在同一条上。状态也分两处存：焦点走 `tabindex` / `aria-activedescendant`，选中走 `aria-selected`。不要用一个 `.active` 类同时驱动两边。

## 正例反例

正例：选中项有底色和勾，焦点项有轮廓线；焦点停在未选中的节点上时，两种样式各显各的。
反例：只有 `.selected` 一个类，`focus` 时加上、`blur` 时去掉，选中集合永远是单个。

## 证据与边界

> "It is important that the visual design distinguish between items that are selected and the item that has focus." —— APG — Tree View Pattern

边界：引文要求的是「可区分」，没有规定用颜色、边框还是图标，也没有规定对比度数值。单选的树里焦点常跟选中走，两个状态大部分时候重合，但样式仍要能表达「选中集合可以有多条、焦点只能有一个」。多选树的 `aria-multiselectable` 是另一条，本条只管看得见的那层。
