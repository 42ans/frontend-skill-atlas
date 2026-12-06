---
id: UNDO-12
type: rule
stance: constraint
title: 一次批量操作只记一条历史
summary: 改了 17 个对象，历史里是一条不是十七条
domain: component
scope: [web]
platform: any
severity: P2
detect: render
source_tier: book
evidence:
  - ref: designing-interfaces
    loc: "p.304 / Ch.6 Doing Things: Actions and Commands"
    relation: quote
    note: 对多个对象做同一动作只记一条记录
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
一次批量操作在历史与撤销栈里只记一条，不按对象数拆成多条。

## 为什么
DI 说粒度要按动作而不是按对象：对 17 个对象做同一件事，记一条。否则用户为了撤掉这次批量改动要连按 17 次，历史也被同一件事刷屏，读不出他实际做了什么。

## 体征
勾选 17 行点「归档」，历史面板里 17 条一模一样的「状态改为已归档」；按一次撤销只回来一行，剩下 16 行还是归档态。

## 修复
批处理入口把循环包成一个事务，只推一条历史（标签带数量：「归档 17 项」），撤销时在同一事务里全部回滚；后端用一次批量写入，而不是循环单条提交。

## 正例反例
正例：一条「撤销 归档 17 项」，一次撤完。
反例：撤销要按 17 次，历史面板被 17 条同样的记录占满。

## 证据与边界
> "if one action is done en masse to 17 objects, record it as one action, not 17" —— p.304

边界：原书的例子是图形界面里的一次性操作；异步或长任务的批量可能中途失败，此时「一条历史」要么整条回滚、要么拆成成功与失败两段，原书未展开。哪些改动算「一次动作」仍按用户的说法定（见 UNDO-06）。
