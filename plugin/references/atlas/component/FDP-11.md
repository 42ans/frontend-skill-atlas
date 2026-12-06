---
id: FDP-11
type: rule
stance: suggestion
title: 优先用原生控件
summary: 自造控件等于重写浏览器白送的全部行为
domain: component
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: form-design-patterns
    loc: "p.89 / Form Design Patterns"
    relation: quote
    note: 自定义控件的成本是重实现原生行为
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
能改样式就改样式，不要轻易自造控件。自造意味着把浏览器免费提供的行为整套重新实现一遍。

## 为什么
书的判断落在成本上：创建自定义控件的麻烦在于，你得重新实现所有原生就免费提供的行为（p.89）。那份「免费」的清单很长——键盘操作、焦点管理、读屏播报、IME、粘贴、缩放、表单序列化，每一项漏掉都是一个 bug。

## 体征
自定义单选点不动方向键；下拉用 div 拼的，读屏读成一组文本；粘贴到自造输入框后校验失效。

## 修复
先用原生元素（`select`、`input[type=radio]`、`button`）并改外观；确实要自造时，按 ARIA 作者实践逐项补齐角色、状态、键盘与焦点，并写测试。

## 正例反例
正例：单选组用原生 radio，只换外观。
反例：用 div + tabindex 拼一组单选，方向键不好使。

## 证据与边界
> "The problem with creating custom controls is that you have to reimplement all the behavior that is provided natively for free." —— p.89

边界：这不是禁止自造——原生控件在某些场景（富文本、日期范围）不够用；判据是「你是否愿意把那份行为清单实现完」。
