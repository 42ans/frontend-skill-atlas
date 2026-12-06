<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# React 19 官方文档 · 8 条（模块：工具与框架）

> 本表由 `core/tables.mjs` 生成，按 ID 字母序。这本书/这份规范贡献：React 19 的应用入口、已移除 API 与升级要点。
> 表里只有一行摘要；**要动手改的那 3–5 条**再去 `lookup` 取原文（断言、体征、修复、页码引文）。

| ID | 标题 | 概述 | 类型 |
| --- | --- | --- | --- |
| `TOOL-03` | 新 React 应用从官方推荐框架起步 | 自己拼 React + 路由 + 数据层，等于绕开了文档给的路 | 建议 |
| `TOOL-11` | React 19 用 `createRoot` 挂载，不再 `ReactDOM.render` | 旧的 render 入口在 19 里被移除，残留就是运行时崩 | 检查 P1 |
| `TOOL-12` | React 19 水合用 `hydrateRoot` | SSR 页面在客户端接管的入口换了，`ReactDOM.hydrate` 已移除 | 检查 P1 |
| `TOOL-13` | 函数组件别用 propTypes 与 defaultProps | 19 里 propTypes 被静默忽略，defaultProps 换成默认参数 | 规则 P2 |
| `TOOL-14` | 取 DOM 节点用 ref，不用 `findDOMNode` | 19 里它被移除；ref 也顺带把「跨组件找节点」这个坏习惯断掉 | 规则 P2 |
| `TOOL-36` | 函数组件的 `ref` 当普通 prop 传 | ref 在 19 里是普通 prop，不必再包 forwardRef | 建议 |
| `TOOL-37` | 用 `use()` 读 Promise 的前提：缓存、Suspense 边界、不 try/catch | 缓存的 Promise、Suspense 边界、别塞进 try/catch | 规则 P1 |
| `TOOL-38` | 表单提交写成 Action，pending 与复位交给 React | useActionState 的 formAction，别手写 pending | 规则 P1 |
