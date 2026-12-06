---
id: TOOL-36
type: tell
stance: suggestion
title: 函数组件的 `ref` 当普通 prop 传
summary: ref 在 19 里是普通 prop，不必再包 forwardRef
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "react@19"
snapshot: "2026-12-01"
evidence:
  - ref: react-19-docs
    loc: "React 文档 / ref as a prop"
    relation: quote
    note: 一节里同时给了新写法与新组件不再需要 forwardRef 的结论
    clause: "ref as a prop"
    url: "https://react.dev/blog/2024/12/05/react-19#ref-as-a-prop"
  - ref: react-19-docs
    loc: "React 文档 / ref as a prop"
    relation: quote
    note: 同节的例外：类组件拿到的 ref 不是 prop
    clause: "ref as a prop"
    url: "https://react.dev/blog/2024/12/05/react-19#ref-as-a-prop"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

React 19 起，函数组件的 `ref` 是普通 prop：在参数里声明 `ref` 再透传给内部元素；新写的函数组件不必再用 `forwardRef` 包一层。

## 为什么

文档的「ref as a prop」一节给了两句话：函数组件现在可以直接访问 `ref`，于是新组件不再需要 `forwardRef`；同时会发布 codemod 自动改写，未来版本弃用并移除 `forwardRef`。收益是 `ref` 回到 props 这条路上——组件签名里能直接看到它，不必再套一层只为了转发。

## 体征

新写的组件仍然为了转个 `ref` 套成 `forwardRef((props, ref) => …)`；`ref` 和其它 props 分成两条路径（`props` 里没有 `ref`，只能从第二个参数拿）；代码评审里还在问「React 19 到底要不要 `forwardRef`」。

## 修复

写成普通函数，在参数里解构 `ref`：`function MyInput({ placeholder, ref }) { return <input placeholder={placeholder} ref={ref} /> }`；调用方照旧 `<MyInput ref={ref} />`。存量代码等文档提到的那支 codemod 落地后再批量改写，不用一个个手改。

## 正例反例

正例：`function MyInput({ placeholder, ref }) { return <input placeholder={placeholder} ref={ref} /> }`，外面的 `<MyInput ref={ref} />` 一个字符都不用改。
反例：`const MyInput = forwardRef(({ placeholder }, ref) => <input placeholder={placeholder} ref={ref} />)` —— 新组件没必要再这样写。

## 证据与边界

> "New function components will no longer need `forwardRef`, and we will be publishing a codemod to automatically update your components to use the new `ref` prop. In future versions we will deprecate and remove `forwardRef`." —— ref as a prop
> "`ref`s passed to classes are not passed as props since they reference the component instance." —— ref as a prop

边界：这条只管函数组件——文档同一节说明类组件拿到的 `ref` 不是 prop，因为它指向组件实例。`forwardRef` 在 React 19 里仍然能跑，只是新组件不再需要它；存量组件等 codemod 或下次动到那个文件时再改，不算欠债。另见 TOOL-14 关于 `findDOMNode` 换成 DOM ref 的迁移。
