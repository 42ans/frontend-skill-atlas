---
id: FORM-16
type: rule
stance: constraint
title: 错误就留在表单页上
summary: 跳到错误页，等于让用户背下错误再返回
domain: component
scope: [web]
platform: web
severity: P1
detect: render
source_tier: book
evidence:
  - ref: designing-interfaces
    loc: "p.416 / Ch.8 Getting Input from Users"
    relation: quote
    note: 错误信息放在表单所在的页面上
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
表单的错误信息应当直接放在表单所在的那一页上，而不是弹窗或另开一个错误页。

## 为什么
原书说模态框关掉后错误信息就没了、得靠记忆；单独的错误页要按返回，返回后信息也不在，还得重新扫表单找哪一栏错了。信息和控件在同一页，用户才能边看边改。

## 体征
提交失败后跳到 `/error`，页面上只有一句「提交失败」；或者弹出模态框列出三条错误，关掉后表单里没有任何标记，用户不记得是哪三项。

## 修复
在表单页顶部放错误汇总（`role="alert"`），并在每个出错字段旁放具体说明；提交用 `fetch` 就地渲染，或服务端渲染回同一 URL 并带上错误态，不要 302 到错误页。

## 正例反例
正例：提交后原页顶部出现「有 3 处需要修改」，每个出错字段旁有具体说明。
反例：提交后跳转到独立错误页，点返回时表单已被清空。

## 证据与边界
> "Place form error messages directly on the page with the form itself" —— p.416

边界：原书还建议「如果可能，把指示放到出错的控件旁」（p.416），顶部汇总与字段旁说明是配套的，不是二选一。整页失败（404、服务不可用）不属于表单校验错误，仍可用独立页面。
