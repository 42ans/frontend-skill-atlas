---
id: APG-24
type: rule
stance: constraint
title: 用名字盖住，子内容就没了
summary: 一个 aria-label 下去，里面的字读屏再也听不到
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Naming with Child Content"
    relation: quote
    note: 被 aria-label/aria-labelledby 命名后，子内容对辅助技术隐藏
    clause: "APG — Naming with Child Content"
    url: "https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

支持「用子内容当名字」的角色，一旦改用 `aria-label` 或 `aria-labelledby` 命名，里面的内容和后代就对辅助技术隐藏了。

## 为什么

引文说得很硬：hidden from assistive technology users。名字只从一处取，元素内的文字就不再作为内容输出（机制推断：名字已由属性给定，子树不必再念一遍）。后果是屏幕上还在的字，读屏里没有了——用户拿到的信息比视力用户少，而且少得没有提示。

## 体征

- `<div role="button" aria-label="提交">提交并关闭工单</div>`：读屏只念「提交」，「并关闭工单」永远听不到。
- 卡片容器写了 `aria-label="订单 1024"`，卡片里的金额和状态不再被念。
- 列表项的 `aria-label` 覆盖整段文字后，无障碍树里这一项成了空节点。

## 修复

要保留内容就别覆盖名字：让子内容自己当名字（删掉 `aria-label`）；确实需要自定义名字时，把要保留的文字用 `aria-labelledby` 引用进去，而不是另写字符串。

## 正例反例

正例：`<div role="button">提交并关闭工单</div>`，名字就是整句。
反例：`<div role="button" aria-label="提交">提交并关闭工单</div>`，后半句消失。

## 证据与边界

> "content contained in the element and its descendants is hidden from assistive technology users" —— APG — Naming with Child Content

边界：引文只说内容被隐藏，没说这总是坏事——子内容本来就不必念（纯装饰、重复文本）时，隐藏是预期结果。它用的条件是「the above roles」（那份支持子内容命名的角色表），表不在这句里；证据行也只截到「辅助技术用户听不到」为止：原句前半的命名条件与后半的例外（被 `aria-labelledby` 引用则仍可见）出自同一句，属性名在源页面里带内联标记，逐字嵌入会让证据行无法被机器核对。相邻：IDP-05 管名字有没有，本条管有了名字以后丢了什么。
