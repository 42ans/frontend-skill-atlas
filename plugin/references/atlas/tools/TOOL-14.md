---
id: TOOL-14
type: rule
stance: constraint
severity: P2
title: 取 DOM 节点用 ref，不用 `findDOMNode`
summary: 19 里它被移除；ref 也顺带把「跨组件找节点」这个坏习惯断掉
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "react@19"
snapshot: "2026-12-01"
evidence:
  - ref: react-19-docs
    loc: "React 19 Upgrade Guide / Removed: ReactDOM.findDOMNode"
    relation: quote
    note: 替代物是 ref，不是「找别的办法拿节点」
    clause: "Removed: ReactDOM.findDOMNode"
    url: "https://react.dev/blog/2024/12/05/react-19#removed-reactdom-finddomnode"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

需要真实 DOM 节点时用 ref 拿到，不用 `ReactDOM.findDOMNode`。

## 为什么

升级指南把 `findDOMNode` 列进移除清单，替代是 DOM refs。这不只是换 API：`findDOMNode` 会在组件树里四处找那个「真正渲染出来的节点」，组件一包就返回别的元素；ref 把「我要哪个节点」这件事写在声明处，范围明确，也经得起组件拆分。

## 体征

`ReactDOM.findDOMNode(this)` 出现在组件方法里；或为了拿节点用 `document.querySelector('.card')` 从全局找——组件一改样式类名就失联，页面上有两个同类组件时拿到第一个。

## 修复

在要拿节点的元素上写 `ref={boxRef}`，用 `useRef` 创建；需要在挂载后测量或聚焦，就在 `useEffect` 里用 `boxRef.current`。要暴露给父组件时用 `forwardRef`（React 19 里函数组件也能直接接收 `ref`）。

## 正例反例

正例：`const boxRef = useRef<HTMLDivElement>(null)`，元素上 `ref={boxRef}`。
反例：`const node = ReactDOM.findDOMNode(this)`。

## 证据与边界

> "You can replace `ReactDOM.findDOMNode` with [DOM refs](/learn/manipulating-the-dom-with-refs):" —— Removed: ReactDOM.findDOMNode

边界：ref 只能拿到本组件渲染出的节点；要操作别人的 DOM，正确做法是把 ref 传下去，而不是从上层硬找。这条按代码结构判，扫描器不区分「找自己还是找别人」，所以不写成静态检查。
