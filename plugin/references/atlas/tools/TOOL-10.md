---
id: TOOL-10
type: rule
stance: constraint
severity: P2
title: SFC + 组合式 API 用 `<script setup>`
summary: 官方推荐的语法，别手写 setup() 再逐项 return
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "vue@3"
snapshot: "2026-12-01"
evidence:
  - ref: vue-3-docs
    loc: "Vue 文档 / <script setup>"
    relation: quote
    note: 推荐前提写得明确：SFC + Composition API 同时成立
    clause: "script setup"
    url: "https://vuejs.org/api/sfc-script-setup.html"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

既用单文件组件、又用组合式 API 时，写 `<script setup>`。

## 为什么

文档在 `<script setup>` 一节的说明里把前提讲清楚了：如果同时使用单文件组件与组合式 API，这就是被推荐的语法。它是编译期语法糖——顶层绑定自动暴露给模板、组件自动注册，省掉 `setup()` 里手写 return 与 components 注册这两层样板，也少了「导出名字与模板变量对不上」这类错误。

## 体征

SFC 里写 `<script>` + `export default { setup() { …; return { a, b } } }`，同时还在 `components` 里逐个登记；模板里用了某个变量，控制台却说未定义——回头才发现忘了 return。

## 修复

改成 `<script setup>`，删掉 `export default` 与手写 return；需要显式暴露的用 `defineExpose`，需要的 props/emits 用 `defineProps`/`defineEmits` 声明。

## 正例反例

正例：`<script setup>` 里直接 `const count = ref(0)`，模板直接用 `count`。
反例：`setup()` 里算完一串变量，结尾 `return {...}` 漏了两个。

## 证据与边界

> "It is the recommended syntax if you are using both SFCs and Composition API." —— script setup

边界：前提是两个条件同时成立——只用选项式 API 的存量组件不必改；不用 SFC（直接写渲染函数或 JSX）也不适用。这条是「推荐语法」，不是「唯一合法写法」：`setup()` 仍然有效，只是要自己承担样板与漏 return 的风险。
