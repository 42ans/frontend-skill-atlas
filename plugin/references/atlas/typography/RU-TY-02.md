---
id: RU-TY-02
type: rule
stance: constraint
title: 字号用 px 或 rem，不用 em
summary: 定义字号阶梯只用 px/rem；em 随父级字号换算，会掉出阶梯
domain: typography
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.107 / Establish a type scale"
    relation: quote
    note: rem/px 才是保证字号落在系统内的方式
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

字号（尤其是字号阶梯里的字号）应该用 px 或 rem 定义，别用 em——em 相对当前字号换算，嵌套元素算出来的字号往往不在阶梯上。

## 为什么

原书的因果是嵌套换算：父元素设成 1.25em（默认下 20px）之后，子元素的 1em 就变成 20px，于是子元素写 .875em 实际得到 17.5px，而不是阶梯里的任何一档。

## 体征

样式表里出现 `font-size: 1.25em` / `.875em`；DevTools 的计算字号出现 17.5px、13.125px 这类阶梯外的值，而且同一组件嵌在不同父级里字号会变。

## 修复

把参与字号阶梯的 `font-size` 改成 rem（或 px）；确实需要跟随父级缩放的局部才保留 em，并让那处不承担阶梯档位。

## 正例反例

- 正例：`h2 { font-size: 1.5rem }`，嵌在 14px 的卡片里仍然是 24px。
- 反例：卡片标题写 `font-size: 1.25em`，放进 14px 的容器后变成 17.5px，与阶梯上的 18px 差半像素。

## 证据与边界

> "Stick to px or rem units — it’s the only way to guarantee you’re actually sticking to the system." —— p.107

原书讲的是定义字号阶梯这件事，并没有说 em 本身不可用：p.106–107 正是用 em 阶梯举例说明嵌套为什么出错。这条也不涉及行高、间距里用 em 的取舍。
