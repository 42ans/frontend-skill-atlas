---
id: APG-12
type: rule
stance: constraint
title: 微调框的 aria-valuenow 要跟着值走
summary: 数字变了 aria-valuenow 没变，读屏念的还是旧值
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Spinbutton Pattern / WAI-ARIA Roles, States, and Properties"
    relation: quote
    note: aria-valuenow 必须是代表当前值的十进制数（引文是该定义句的后半，主语见条款）
    clause: "APG — Spinbutton Pattern / WAI-ARIA Roles, States, and Properties"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

`role="spinbutton"` 的元素上，`aria-valuenow` 是一个十进制数，并且代表此刻的实际值。

## 为什么

输入框里显示的数字是给眼睛看的，`aria-valuenow` 是给读屏念的。两者不同步，用户听到的就是上一次的值：按了几下加号，屏幕上从 3 变成 6，读屏还在念 3。引文要求它「代表当前值」，同步是一条持续的义务，不是一个初始属性。

## 体征

- 点加号后屏幕上数字变了，读屏重复念的还是改之前的值。
- 输入框里是 `12 kg`、`12%` 这类带单位的文本，`aria-valuenow` 干脆没写。
- `aria-valuenow` 是字符串 `"12"` 而不是数字，降级或增量都报不准。

## 修复

把值收敛成单一来源：`value` 变了就在同一个 setter 里写 `aria-valuenow={Number(value)}`，不要只在初始化时写一次。带单位或自定义格式时，`aria-valuenow` 仍放纯数字，另用 `aria-valuetext` 给人读的完整说法。扫描器判法：把输入框可见值解析成数字，与 `aria-valuenow` 比对，不等即判失败。

## 正例反例

正例：`<input role="spinbutton" aria-valuenow={qty} aria-valuemin={0} aria-valuemax={99} value={qty}>`，`qty` 每次变更都重渲染。
反例：初值时写死 `aria-valuenow="1"`，之后只更新输入框的 `value`。

## 证据与边界

> "property set to a decimal value representing the current value of the spinbutton." —— APG — Spinbutton Pattern

边界：引文是 `aria-valuenow` 定义句被行内链接切断后的后半截（前半截带 `href`，没法整句引——引号会打架）；`loc` 指到那一条，整句可回原文核对。它只管 `aria-valuenow` 与当前值的对应，`aria-valuemin` / `aria-valuemax` 的范围约束、越界时的 `aria-invalid` 是同节别的条目。原生 `<input type="number">` 由浏览器维护这个值映射，这一条针对的是自己拼 `role="spinbutton"` 的组件；`aria-valuetext` 该不该加，取决于有没有 `aria-valuenow` 表达不了的格式。
