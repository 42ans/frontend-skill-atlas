---
id: TOOL-13
type: rule
stance: constraint
severity: P2
title: 函数组件别用 propTypes 与 defaultProps
summary: 19 里 propTypes 被静默忽略，defaultProps 换成默认参数
domain: tools
scope: [web]
platform: web
detect: scanner
source_tier: guideline
framework: "react@19"
snapshot: "2026-12-01"
evidence:
  - ref: react-19-docs
    loc: "React 19 Upgrade Guide / Removed: propTypes and defaultProps for functions"
    relation: quote
    note: 「静默忽略」是最坏的一档：不报错，但没有效果
    clause: "Removed: propTypes and defaultProps for functions"
    url: "https://react.dev/blog/2024/12/05/react-19#removed-proptypes-and-defaultprops"
  - ref: react-19-docs
    loc: "React 19 Upgrade Guide / Removed: propTypes and defaultProps for functions"
    relation: quote
    note: 默认值的替代写法就是 ES6 默认参数
    clause: "Removed: propTypes and defaultProps for functions"
    url: "https://react.dev/blog/2024/12/05/react-19#removed-proptypes-and-defaultprops"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

React 19 里函数组件不写 `propTypes`，也不写 `defaultProps`：类型交给 TypeScript 这类编译期检查，默认值写在参数解构上。

## 为什么

升级指南说了两件事：`propType` 检查从 React 包里移除，用了会被**静默忽略**；函数的 `defaultProps` 也被移除，替代是 ES6 默认参数。静默忽略比报错更危险——它让「有类型约束」的错觉继续存在，直到某次传错 props 才在生产里暴露。

## 体征

函数组件上挂 `Comp.propTypes = {...}` 或 `function C({a}) {…}; C.defaultProps = {a: 1}`；升级到 19 后 props 没传时拿到 `undefined`，而不是默认值；控制台没有任何警告。

## 修复

`defaultProps` 改成参数解构里的默认值：`function C({ a = 1 })`。`propTypes` 删掉，改用 TypeScript 的 props 类型；没有类型系统时，在开发环境用显式校验替代。

## 正例反例

正例：`function Badge({ tone = 'neutral' }: { tone?: string })`。
反例：`Badge.propTypes = { tone: PropTypes.string }; Badge.defaultProps = { tone: 'neutral' }`。

## 证据与边界

> "In React 19, we're removing the `propType` checks from the React package, and using them will be silently ignored." —— Removed: propTypes and defaultProps for functions
> "We're also removing `defaultProps` from function components in place of ES6 default parameters." —— Removed: propTypes and defaultProps for functions

边界：`defaultProps` 在类组件上仍然有效，这条只管函数组件。`propTypes` 被移除的是 React 包里的运行时检查——第三方库自己实现的校验不受影响，但也不要指望它拦住错误 props。
