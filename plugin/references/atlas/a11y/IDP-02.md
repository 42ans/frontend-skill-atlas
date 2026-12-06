---
id: IDP-02
type: rule
stance: constraint
title: 焦点顺序跟着源码顺序走
summary: 正数 tabindex 会把 Tab 顺序拧成另一条路
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.124 / Evaluation By Pattern"
    relation: quote
    note: 焦点顺序应随源码顺序；显式排序一律不推荐
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
焦点顺序应当跟随源码顺序；用正整数 tabindex 显式排序在任何情况下都不被推荐。

## 为什么
原书说逻辑的键盘操作要求焦点顺序与源码顺序一致，而这最容易通过「隐式可聚焦元素 + 必要时 tabindex=0」实现（p.124）。正整数 tabindex 把顺序写死在属性里，源码一改，实际 Tab 顺序和读到的顺序就对不上。

## 体征
DOM 里按钮的顺序是 A、B、C，Tab 却先跳到 C 再回到 A；代码里出现 `tabindex="1"` 或 `tabindex="3"`；给页面加一个新组件后，整页的 Tab 路径变了，而源码顺序没变。

## 修复
删掉所有正整数 tabindex，把 DOM 顺序调成你希望的阅读与操作顺序；需要让非交互元素（例如被脚本聚焦的标题）可聚焦时用 `tabindex="-1"`，需要让它进入 Tab 序列时才用 `tabindex="0"`（后一种做法见 p.124）。

## 正例反例
正例：导航在源码里排在最前，Tab 顺序自然先经过它。
反例：页脚搜索框写 `tabindex="1"`，每次按 Tab 都先跳到页面最底部。

## 证据与边界
> "Focus order should follow source order for logical keyboard operation." —— p.124
> "use of explicit tabindex ordering is not advised in any case." —— p.124

边界：原书这段是在 Shadow DOM 的语境里说的（p.124），但结论写成了「任何情况」。模态对话框把焦点圈在内部、以及程序化聚焦（`tabindex="-1"`）不属于「显式排序」，不违反这条；它们改的是焦点去哪，不是 Tab 序列的先后。
