---
id: MIM-17
type: rule
stance: constraint
title: 0.1 秒内必须看到响应
summary: 慢了就没有因果感，用户会以为没点中
domain: component
scope: []
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: designing-with-the-mind-in-mind
    loc: "Ch.19 / We Have Time Requirements"
    relation: quote
    note: 超过 0.1 秒，因果感知就断了
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
任何点击、滚动或输入，都必须在**0.1 秒内**出现可见响应（按下态、忙碌指示、即时反馈）。不能等操作真正完成才给反馈。

## 为什么
书的判断是：如果软件等待超过 0.1 秒才显示对用户动作的响应，因果感知就断了——软件的反应将不再像是用户动作的结果（Ch.19）。断掉的因果感不会让用户更耐心，只会让他重复点击，于是请求翻倍、状态更乱。

## 体征
提交后按钮毫无变化直到结果返回；点击后一秒才出现 loading；慢接口期间界面像死了。

## 修复
动作一发生就先给本地反馈（按钮进入按下/加载态、锁定重复提交），真实结果回来再更新；网络慢时把「已收到」与「已完成」分成两个状态。

## 正例反例
正例：点击后 50ms 内按钮变灰并出现 spinner，请求回来再提示成功。
反例：点击后什么也不变，2 秒后整页刷新。

## 证据与边界
> "If software waits longer than 0.1 second to show a response to a user’s action, the perception of cause and effect is broken: the software’s reaction will not seem to be a result of the user’s action." —— Ch.19 / We Have Time Requirements

边界：0.1 秒是**确认反馈**的线，不是「结果必须 0.1 秒完成」；这条要真测量才能判（可脚本量按下到首帧响应），所以标 `render`。
