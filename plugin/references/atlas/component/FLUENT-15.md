---
id: FLUENT-15
type: principle
stance: suggestion
title: 加载标签要说清在做什么
summary: 别只写加载中，写正在上传什么
domain: component
scope: [web]
platform: fluent
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Spinner / Content"
    relation: quote
    note: 标签要具体到触发动作，并保持简短
    clause: "Spinner / Content"
    url: "https://fluent2.microsoft.design/components/web/react/core/spinner/usage/"
  - ref: web-interface-guidelines
    loc: "AGENTS.md / Feedback"
    relation: quote
    clause: "Ellipsis for options opening follow-ups"
    url: "https://github.com/vercel-labs/web-interface-guidelines"
    note: 第二证据：省略号表示还会打开后续（Rename…），也用于加载态（Loading…）
  - ref: fluent2
    loc: "Spinner / Content"
    relation: quote
    clause: "Spinner / Content — avoid vague words"
    url: "https://fluent2.microsoft.design/components/web/react/core/spinner/usage/"
    note: 原文要求避开 loading、authenticating 这类空泛词
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
Spinner 标签要具体到正在发生的事，最好复用触发它的动作词；保持简短（英文原句给三词以内）并以省略号结尾，不要只写「加载中」。

## 为什么
原文要求尽量具体，并让人复用触发动作词；同页还明确让人避开 loading、authenticating 这类空泛词。

## 体征
上传文件时只有一个转圈和「Loading...」；或批量导出时只写「请稍候」，不说在导出什么。

## 修复
改成「正在上传文件…」这类具体、简短、带省略号的标签；确实说不清就用「正在准备…」。

## 正例反例
正例：「正在连接数据…」「Connecting to data …」。反例：所有异步操作都只显示「Loading …」。

## 证据与边界
> "Be as specific as possible about what’s happening. If possible, reflect the action word that triggered the spinner." —— Spinner / Content
> "Use short, -ing verbs for spinner labels. Keep it brief—three words or less—and end with an ellipsis to communicate the process is ongoing." —— Spinner / Content
> "If it’s not possible to be specific about what’s happening, avoid vague words, like “loading” or “authenticating.”" —— Spinner / Content

边界：英文的 -ing 形态不能直搬中文；中文用「正在…」「…中」等持续态。三词上限是英文原句的约束，中文按同等简短处理（应用值）。

> "Ellipsis (`…`) for options opening follow-ups" —— references/AGENTS.md / Feedback

第二句补上「省略号」这一半的独立佐证：省略号用于点了会打开后续输入的选项，原文例子是 `Rename…`。同一条里它还提到加载态也用省略号（例子是 `Loading…`，转述，不是引文）——那是**另一用途的省略号，不支撑本条**；本条的「别只写加载中」由第三句逐字支撑。省略号表达「进行中」，标签要具体，两件事可以同时做（「正在上传…」）。
