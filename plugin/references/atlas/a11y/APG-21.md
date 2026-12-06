---
id: APG-21
type: rule
stance: constraint
title: 引用名压过其他命名来源
summary: 写了 aria-label 想改名字，读屏念的还是被引用的那段
domain: a11y
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Naming with Referenced Content Via aria-labelledby"
    relation: quote
    note: 浏览器计算名称时，aria-labelledby 的优先级最高
    clause: "APG — Naming with Referenced Content Via aria-labelledby"
    url: "https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

同一个元素上，`aria-labelledby` 给出的名称优先于其他命名来源。

## 为什么

引文只说了「highest precedence」。既然它排在最前，其他来源写了也不参与这次计算（我们的推断：这是 precedence 一词的直接含义，不是另一条规定）。后果是调试时抓错地方：改 `aria-label` 里的词没有反应，因为名字根本不是从那儿取的；两条来源指向不同文字时，读屏念的不是你正在维护的那份。

## 体征

- 元素同时带 `aria-label="关闭"` 和 `aria-labelledby="t"`（`#t` 里写着「取消」），读屏念「取消」。
- 改了 `aria-label` 里的词，播报一个字没变。
- 按钮上的可见文字被 `aria-labelledby` 指向的隐藏文本盖掉，念的和看的不一致。

## 修复

一个元素只留一条命名路径：要引用就删 `aria-label`；要写字符串就删 `aria-labelledby`。名字对不上预期时，先找 `aria-labelledby` 指向的节点。

## 正例反例

正例：`<div role="dialog" aria-labelledby="ttl">` 配 `<h2 id="ttl">退款说明</h2>`，只有一个来源。
反例：`<button aria-label="关闭" aria-labelledby="lb">`，`#lb` 里是「取消」。

## 证据与边界

> "It has the highest precedence when browsers calculate accessible names" —— APG — Naming with Referenced Content Via aria-labelledby

边界：引文只讲优先级次序，没有禁止同时写——同时写不报错，只是别处写的那个不生效；它也没说哪条来源更好，取词偏好见 APG-20。证据行截到「highest precedence」：原句后半举了「覆盖子内容、包括 `aria-label`」，属性名在源页面里带内联标记，逐字嵌入会让证据行无法被机器核对。与 APG-24 相邻：APG-24 讲引用内容当名字时子内容会怎样，本条只讲谁说了算。
