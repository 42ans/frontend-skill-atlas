---
id: UNDO-01
type: principle
stance: suggestion
title: 先让它可逆，再谈要不要拦
summary: 确认框是没做撤销时的替代品
domain: component
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: about-face-4
    loc: "p.681 / Ch.21 Design Details: Controls and Dialogs"
    relation: quote
    note: 确认框把责任推回用户，正解是让动作可逆
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
与其在动作之前弹一个确认框，不如先让这个动作容易撤销，再用常驻反馈让人事先知情。

## 为什么
AF4 说确认框是应用不自信时把责任推回给用户——「用户信任应用去干它的活，应用就该把活干好」。它给的正解是让动作容易撤销、并给足非模态反馈，这样用户既不被突袭，做错了也拉得回来；同节的口诀是「做，别问」。

## 体征
每个删除按钮后面都跟一个「确定要删除吗？」；用户手指已经落在回车键上，对话框还没画完就按了。真出事时这个框也照样被点掉，因为它早就是例行公事。

## 修复
把可逆动作的确认框换成「先执行 + 撤销入口」：操作完成后在结果附近出一条「已删除 3 项 · 撤销」，撤销入口保留到下一次同类操作为止；同时配常驻状态（那行变灰淡出，而不是凭空消失）让人看见发生了什么。二次确认只留给真正不可逆且罕见的动作。

## 正例反例
正例：点删除，行淡出，底部出现「已删除 3 项 · 撤销」，10 秒内可点回。
反例：点删除先弹「确定要删除选中的 3 项吗？」，确认后才消失。

## 证据与边界
> "Confirmations pass the buck to users." —— p.681
> "The proper solution is to make the action easily reversible and provide enough modeless feedback" —— p.681

边界：这一章的措辞很绝对（同页甚至写「别再做一个确认框」），但紧接着就承认有些情境确实无法用撤销保护，此时应改用常驻的非模态警示。账户注销、清空全部数据这类不可逆且低频的动作，保留二次确认仍是合理取舍。网页里的删除还要牵涉权限与审计，原书未展开。
