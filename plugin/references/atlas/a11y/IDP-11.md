---
id: IDP-11
type: rule
stance: constraint
title: 边打字边校验会打断读屏
summary: 每按一键就播报错误，读屏被反复打断
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.287 / A Registration Form"
    relation: quote
    note: 校验只应在用户空闲时调用，否则播报互相打断
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
实时校验只应在用户停止输入之后执行，不能在每次按键时都触发；否则读屏会被同一句错误反复打断。

## 为什么
原书说逐键校验除了性能问题，还会在「把无效状态写进 live region」的实现里把读屏拖进 80 年代的 remix 模式——同一句错误被切碎、反复重念（p.287）。作者的做法是防抖：把一串按键事件分块，每块只执行一次校验。

## 体征
输入密码时每敲一个字符，错误提示区就被重写一次；读屏把一句「密码长度不足」念到一半就被新的播报打断，用户永远听不完；视力用户则看到提示文字频繁闪烁。

## 修复
把校验包成防抖函数，只在用户停笔后执行（书里把 wait 设成略短于平均按键间隔，leading 为 false、trailing 为 true，p.287）；输入过程中可以先清掉旧的错误内容，等空闲下来再写入新结果。

## 正例反例
正例：`input` 事件经过防抖后再写 `aria-live` 区域，一次输入只播报一次。
反例：`input` 事件里每次按键都改写错误区文字。

## 证据与边界
> "We want to make sure the validate() function is only called when the user is idle." —— p.287
> "you put screen readers into 80’s remix mode" —— p.287

边界：原书并不反对输入过程中就跑校验（作者自己用 input 事件边改边验，p.286）；它反对的是不加防抖地把结果持续播报出去。是否给每个字段都配 live region，作者说「up to you」（p.288）。
