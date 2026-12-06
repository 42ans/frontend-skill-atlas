---
id: IDP-08
type: pattern
stance: constraint
title: 异步更新要说一声
summary: 加载动画只有视力用户看得见，读屏用户一无所知
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.234 / A Filter Widget"
    relation: quote
    note: 加载符号只对视力用户可判定，需另给非视觉出口
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
异步拉取内容时，等待与完成状态要同时以非视觉方式播报，不能只靠一个转圈动画。

## 为什么
原书说加载符号「only determinable by sighted users」，不通知读屏用户，他们不知道按下的排序按钮到底有没有生效（p.234）；书里的解法是用 live region 播报「请稍候，正在加载产品」。

## 体征
点「排序」或「加载更多」后页面局部刷新，屏幕上出现 spinner，但 DOM 里没有 aria-live 区域、也没有状态文字；读屏用户按完按钮听不到任何反馈，会反复按同一个按钮。

## 修复
放一个 live region（书里用带 `aria-live="assertive"` 和 `role="alert"` 的容器，p.235），在请求开始与结束时改它的文字内容；文案要说清发生了什么，例如「正在加载产品」到「加载完成，共 23 件」。视觉上的 spinner 可以保留，但它不能是唯一的信号。

## 正例反例
正例：`<div role="alert" aria-live="assertive">正在加载产品…</div>`，随请求状态更新文字。
反例：只把按钮换成 spinner，DOM 里没有任何状态文字。

## 证据与边界
> "The trouble is, this is only determinable by sighted users." —— p.234
> "we can populate a live region with the message, “Please wait. Loading products.”" —— p.235

边界：原书用的是 assertive（p.235），polite 与 assertive 如何取舍原书没讨论。这条只要求「状态有非视觉出口」，不规定必须用哪种 live region。进度百分比这类高频变化的内容每次都 assertive 播报是否合适，原书未涉及。
