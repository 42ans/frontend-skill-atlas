---
id: IDP-09
type: technique
stance: constraint
title: 追加内容后焦点跟过去
summary: 只把焦点从按钮上拿走，用户会被甩回页首
domain: a11y
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.243 / A Filter Widget"
    relation: quote
    note: 作者的有效做法：把焦点移到第一条新内容的标题
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用「加载更多」追加内容后，可以把焦点移到第一条新内容的标题上——这是原书给的一种有效做法，而不是只从按钮上移除焦点。

## 为什么
原书说多数实现只把焦点从按钮移走、不放到别处，浏览器不知道该聚焦什么就退回 body，键盘与读屏用户被送回页面开头（p.243）；移到新内容标题能把该条内容带到视口顶部，并让读屏念出标题，给新内容一个名字。

## 体征
点「加载更多」后按 Tab，焦点从页首第一个链接重新开始，要穿过整页导航才能回到列表；读屏用户听到的是页面顶部的导航，而不是刚加载出来的商品。

## 修复
若采用这种做法，给第一条新内容的标题加 `tabindex="-1"`，加载完成后调用它的 `focus()`（p.243）。标题不是可操作元素，用 -1 是为了能被脚本聚焦但不进入 Tab 序列；下一次按 Tab 会落到该条内容的第一个链接。

## 正例反例
正例：加载完成后 `firstNewProduct.querySelector('h3').focus()`。
反例：请求成功后只写 `button.blur()`，焦点落回 body。

## 证据与边界
> "An effective course here is to switch focus to the title (<h3>) of the first newly returned product." —— p.243
> "The outcome is that keyboard (including screen reader) users are sent right to the start of the page content." —— p.243

边界：原书针对的是「按按钮追加列表」这一情境（p.243）；无限滚动、路由切换不适用。焦点目标是标题而不是列表容器，是作者的选择——因为标题会带来一次有意义的播报。
