---
id: IDP-04
type: rule
stance: constraint
title: 语言要声明在 html 上
summary: 不声明 lang，读屏会用错的语音念整页
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.24 / The Document"
    relation: quote
    note: 未声明或声明错语言，语音配置不会切换
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
页面要在 html 元素上声明内容语言，并且声明与正文实际语言一致。

## 为什么
原书说，没有声明语言、或声明的语言与内容不符时，屏幕阅读器不会采用合适的合成语音配置（p.24）——英文语音念中文，或反过来。声明语言还影响检索索引、第三方翻译和拼写检查。

## 体征
`<html>` 上根本没有 lang；或从模板复制来的 `lang="en"` 一直没改，正文却是中文。读屏一开口就是错的语音，念出来的每个字都不对，但屏幕上看不出任何异常。

## 修复
在 `<html>` 上写与实际内容一致的语言标记，例如 `lang="zh-Hans"` 或 `lang="en"`；页面里引用外语原文时，在那段子元素上单独声明 lang（p.25），而不是把整页的语言改掉。

## 正例反例
正例：`<html lang="zh-Hans">`，正文是中文。
反例：`<html>`，全文中文，读屏用默认英文语音逐字硬念。

## 证据与边界
> "Though frequently omitted, declaring a language for a web page could scarcely be more important." —— p.24
> "will not trigger the adoption of an appropriate synthetic voice profile when used with a screen reader" —— p.24

边界：原书讲的是根元素声明，以及用子元素 lang 处理页内语种切换（p.25）；双语切换器、按用户偏好动态改 lang 这类做法原书没讨论，本条不涉及。
