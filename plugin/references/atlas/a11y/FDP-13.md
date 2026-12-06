---
id: FDP-13
type: rule
stance: constraint
title: 组级错误注入 legend
summary: 整组出错时，错误要说在组名上
domain: a11y
scope: []
platform: web
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.189 / Form Design Patterns"
    relation: quote
    note: 把错误注入 legend，全组都能听到
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
单选组、复选组这类整组出错时，错误信息应注入该组的 `legend` 内（或用 `aria-describedby` 关联到 `fieldset`），让视力用户与读屏用户都能知道。

## 为什么
书的做法是复用同一套错误模式：把错误 `<span>` 注入到 `legend` 里（p.189）。注入到单个选项上会读成「这一个选项错了」，而实际上错的是「这一组没有满足要求」。

## 体征
组级必填未填，只在组旁边写一行红字；读屏聚焦任一选项时听不到「这一组有问题」。

## 修复
把错误放进 `legend`（或关联到 `fieldset`），并在视觉上紧贴组标题；与单个选项的错误区分层级。

## 正例反例
正例：`legend` 里读作「通知方式，请至少选择一项」。
反例：错误红字飘在组外，读屏完全不知情。

## 证据与边界
> "We can effectively use the same error pattern by injecting the error <span> inside the legend." —— p.189

边界：这条针对**整组级**错误；单个选项自身的错误（如「此项不可用」）仍应挂在那个控件上。
