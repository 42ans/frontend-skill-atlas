---
id: HIG-03
type: principle
stance: suggestion
title: 删到删不动为止
summary: 每个词都要能说出它为什么在，能少就少
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: apple-hig
    loc: "Writing / Getting started / Be clear"
    relation: quote
    note: 逐词检查，能用更少的词就用更少的词
    clause: "Writing > Getting started > Be clear"
    url: "https://developer.apple.com/design/Human-Interface-Guidelines/writing"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
界面文案要删到删不动为止：每个词都能说出它为什么在；能少一个词就少一个词，写不清时读出声听一遍。

## 为什么
规范把「清楚」拆成一个可操作的检查：逐个词确认它是否必须存在，能用更少的词就用更少的词；拿不准的时候，把写的东西读出声——念不顺的句子，读的人也会卡。

## 体征
「为了给您提供更好的服务体验，我们将于近期对系统进行升级维护，届时可能会对您的使用造成一定影响」——一句话的事拖成三行；按钮文字带句号，提示里塞两个感叹号。

## 修复
按顺序删：先删修饰语（非常／十分／一定的／相关的），再删客套（感谢您的支持／敬请谅解），最后把长句拆成两句；删完读出声，读不顺就再改一遍。

## 正例反例
正例：「系统今晚 22:00 维护，期间无法下单。」
反例：「为了更好地为您提供服务，系统将于近期进行维护升级，可能会对您造成不便，敬请谅解！」

## 证据与边界
> "Check each word to be sure it needs to be there. If you can use fewer words, do so." —— HIG / Writing

边界：规范要的是清晰，不是「字数越少越好」。条款页、帮助文档、需要解释原因的错误页，完整比简短重要；这条管的是界面里的标签、提示、按钮和报错。
