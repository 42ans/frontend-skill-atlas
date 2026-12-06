---
id: UNDO-08
type: principle
stance: suggestion
title: 保存不等于确认，别清空撤销历史
summary: 存盘只是为了防丢，撤销历史要留着
domain: component
scope: [web]
platform: any
detect: render
source_tier: book
conflicts: [UNDO-09]
evidence:
  - ref: about-face-4
    loc: "p.396 / Ch.15 Preventing Errors and Informing Decisions"
    relation: quote
    note: 保存是为了防崩溃丢东西，不代表愿意提交
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
用户保存工作不等于确认了这次所有改动；保存之后仍应能撤销到保存前。

## 为什么
AF4 说保存是为了防崩溃丢东西，不代表用户想把每个改动都定死；它还说磁盘这么大，没有理由不把撤销缓冲随文档一起存下来。把保存当成提交，是拿实现上的方便换了用户的退路。

## 体征
改完一版点保存，撤销菜单变灰，或者只能撤到保存之后的那几次输入；想退回保存前那版，只能靠另存的文件名或重做一遍。

## 修复
保存只写盘、不动历史栈；把撤销栈随草稿一起持久化（`localStorage` / IndexedDB / 服务端草稿），刷新与重开都还能撤。若确实需要在某处截断（发布、结算），把截断做成一个显式动作（点「发布」），而不是藏在保存里。

## 正例反例
正例：保存后仍能连撤五步回到保存前。
反例：一按保存，撤销菜单立刻变灰。

## 证据与边界
> "Just because the user has saved her work to avoid losing it in a crash doesn’t necessarily mean that she wants to commit" —— p.396

边界：与 UNDO-09 关心的不是同一件事，但两者在实现上会抢同一个存储位置：AF4 要的是撤销缓冲跟着文档走（为了还能改回来），DI 要的是可见的命令历史跨会话留着（为了回看与复用），一个为回退、一个为回忆。实时协作与已对外发布的场景里「保存」含义本就不同，原书未讨论。
