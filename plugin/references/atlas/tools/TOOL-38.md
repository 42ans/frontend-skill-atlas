---
id: TOOL-38
type: rule
stance: constraint
severity: P1
title: 表单提交写成 Action，pending 与复位交给 React
summary: useActionState 的 formAction，别手写 pending
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "react@19"
snapshot: "2026-12-01"
evidence:
  - ref: react-19-docs
    loc: "React 文档 / Actions"
    relation: quote
    note: React 19 让 transition 支持 async 函数，pending、错误、表单都归 Action 管
    clause: "Actions"
    url: "https://react.dev/blog/2024/12/05/react-19#actions"
  - ref: react-19-docs
    loc: "React 文档 / Actions"
    relation: quote
    note: pending 的生命周期定义：请求开始置起，最后一次更新提交后复位
    clause: "Actions"
    url: "https://react.dev/blog/2024/12/05/react-19#actions"
  - ref: react-19-docs
    loc: "React 文档 / React DOM: form Actions"
    relation: quote
    note: 成功后自动复位未受控字段，这是函数 action 自己的语义
    clause: "React DOM: form Actions"
    url: "https://react.dev/blog/2024/12/05/react-19#form-actions"
  - ref: react-19-docs
    loc: "React 文档 / useActionState 的 Returns"
    relation: quote
    note: 三件套的第三个返回值就是 pending 标记
    clause: "useActionState(reducerAction, initialState, permalink?) / Returns"
    url: "https://react.dev/reference/react/useActionState#returns"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

表单提交写成一个 Action：`const [state, formAction, isPending] = useActionState(reducerAction, initialState)`，再把 `formAction` 交给 `<form action={formAction}>`；pending 与提交成功后的字段复位都由 React 负责，不要另外手写一份 pending state。

## 为什么

「Actions」一节先讲过去：提交要自己管 pending、错误、乐观更新与串行请求。React 19 让 transition 支持 async 函数之后，pending 由 Action 提供——请求开始置起，最后一次状态更新提交后自动复位。`useActionState` 是这层的入口：喂它一个 Action，拿回 state、包好的 Action 与 pending。`<form action={fn}>` 里函数 action 走的就是 Action，成功后 React 主动复位未受控字段。

## 体征

组件里有 `const [isPending, setIsPending] = useState(false)`，提交函数里 `setIsPending(true)` 与 `setIsPending(false)` 夹着 await；成功后再手写一句把输入框清空；按钮的 `disabled` 绑在手写的 pending 上；提交串了两个，pending 提前变 false。

## 修复

把提交函数改成 Action（可以 async），用 `useActionState` 取三件套，表单写 `<form action={formAction}>`，按钮 `disabled={isPending}`；失败就从 Action 返回错误值，由 `state` 渲染。要留住输入值，就把它放进 state 再传给字段的 `defaultValue`。

## 正例反例

正例：`const [error, submitAction, isPending] = useActionState(updateNameAction, null)`，`<form action={submitAction}>` 里的按钮写 `disabled={isPending}`。
反例：`onSubmit={async (e) => { e.preventDefault(); setPending(true); await save(); setPending(false); setFields({}); }}` —— pending、错误、复位全是手写的。

## 证据与边界

> "In React 19, we're adding support for using async functions in transitions to handle pending states, errors, forms, and optimistic updates automatically." —— Actions
> "Actions provide a pending state that starts at the beginning of a request and automatically resets when the final state update is committed." —— Actions
> "When a `<form>` Action succeeds, React will automatically reset the form for uncontrolled components." —— React DOM: form Actions
> "The `isPending` flag that tells you if any dispatched Actions for this Hook are pending." —— useActionState 的 Returns

边界：这条管 `react-dom` 里 `<form>` + 函数 action 这套写法，不管你自己封装的提交钩子。`useActionState` 只能在组件顶层调用；返回值里的 `formAction` 要在 Action 里调用（作为 action prop，或包进 `startTransition`），否则开发模式下 React 会记一条错误。Action 里 `await` 之后的状态更新要再包一层 `startTransition`，否则不算 Transition。
