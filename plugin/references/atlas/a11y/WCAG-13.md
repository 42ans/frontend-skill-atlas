---
id: WCAG-13
type: rule
stance: constraint
severity: P1
title: 状态消息不抢焦点也要被念出来
summary: 只把变化的数字塞进 live region，读屏只念「三」
domain: a11y
scope: [web]
platform: web
detect: scanner
source_tier: standard
evidence:
  - ref: wcag
    loc: "Understanding / Status Messages > Intent of This Success Criterion"
    relation: quote
    note: 目标是让人知道没抢焦点的内容变化，且不打断
    clause: "SC 4.1.3 Status Messages"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages"
  - ref: wcag
    loc: "Understanding / Status Messages > Modification of status text"
    relation: quote
    note: 整句作为状态文本才念得完整
    clause: "SC 4.1.3 Status Messages"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

不抢焦点的状态消息（结果数量、加入购物车、保存成功、错误汇总、进度、「正在处理」）必须以程序可判定的方式暴露，例如状态角色或 live region；而且整句要作为状态文本—只把变化的数字塞进去，读屏可能只念一个「三」。

## 为什么

规范把范围限定得很清楚：消息要报告动作的结果、等待状态、进度或错误的存在，并且**不能靠改变上下文来送达**。改上下文（弹窗抢焦点）本来就打断用户、也本来就会被读屏播报，所以不在本条内；本条的收益是让看不见新内容的人也能知道，同时不打断当前工作。

## 体征

加入购物车后角标从 2 变 3，而只有那个数字被标记成 live region，读屏只听到「三」；搜到 18 条结果只在视觉上插进一句话，DOM 里没有任何状态角色；表单提交成功的绿条淡入又淡出，读屏全程沉默；等待态结束后「正在处理」被删掉，没有「已完成」的播报；每次按键都写一次 live region，把界面变成话痨。

## 修复

用状态角色（polite）或警告角色（紧急）包住**整句**，并让它一次播报完整句（例如把「已加入购物车，共 3 件」作为一个原子更新），而不是只更新数字；消息出现时不抢焦点；不要把搜索结果列表本身当状态消息播报；更新频繁的场景先做防抖，别每次按键都播。

## 正例反例

正例：一个带状态角色、整句更新的段落：「已加入购物车，共 3 件」。
反例：只把 `3` 这个数字放进 live region 容器，读屏只念「三」。

## 证据与边界

> "The intent of this success criterion is to make users aware of important changes in content that are not given focus, and to do so in a way that doesn't unnecessarily interrupt their work." —— SC 4.1.3 Status Messages
> "marking the entire \"3 items\" string as the status text would normally be a better solution" —— SC 4.1.3 Status Messages

边界：搜索结果**列表**本身、问卷里新增的后续问题，都不算状态消息（它们不报告「动作的结果」）；展开 / 收起、tab 切换也不在此列（那是 4.1.2 管的状态变化）；对话框里的错误因抢焦点而改变上下文，属例外。「状态文本被整段移除」也是消息（例如忙碌提示消失），必要时用不可见的状态文本补一句「已完成」。别滥用 live region——规范提醒它会让应用变得过吵；异步加载的播报另有 IDP-08。
