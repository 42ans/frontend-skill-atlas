---
id: FLUENT-18
type: rule
stance: constraint
title: 短暂提示不承载必须看到的信息
summary: 短暂提示只报非关键反馈，关键信息换持久载体
domain: component
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Toast / 引言"
    relation: quote
    note: 规范把 Toast 定为临时表面，只放有用但非关键的信息
    clause: "Fluent 2 — Toast"
    url: "https://fluent2.microsoft.design/components/web/react/core/toast/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
短暂提示会自动消失，只用于有用但非关键的反馈；用户必须看到才能完成任务的信息，不要放进去。

## 为什么
规范说 Toast 是临时表面，只承载有用但不关键的信息。关键消息应改用对话框、字段错误或消息条。

## 体征
上传失败的报错只出现在几秒后自动消失的提示里，页面不留痕；「有 3 项未保存」只在 Toast 里说一次，用户切走就找不回。

## 修复
把关键结果写进页面内持久区域：MessageBar、字段错误或页面标题旁的状态；Toast 只留「已复制」这类丢了也无妨的确认。信息丢失会阻塞任务时，改成需用户关闭的提示。

## 正例反例
正例：上传完成后 Toast 说「已上传 3 个文件」，列表里同时看得到这些文件。反例：支付失败的原因只写在 3 秒后消失的 Toast 里。

## 证据与边界
> "Toasts are temporary surfaces. Use them for information that's useful and relevant, but not critical." —— Fluent 2 — Toast

边界：只管「必须看到」的信息，纯确认类反馈仍可用 Toast；同一句也提到关键消息可换 Dialog、Field error 或 Message bar。原文没给展示时长，别把「短暂」读成某个固定秒数。
