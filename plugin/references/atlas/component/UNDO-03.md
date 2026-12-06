---
id: UNDO-03
type: rule
stance: constraint
title: 会变成永久结果的动作要能撤销
summary: 改文件、写库、删数据的动作都得有退路
domain: component
scope: [web]
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: designing-interfaces
    loc: "p.300 / Ch.6 Doing Things: Actions and Commands"
    relation: quote
    note: 可能成为永久结果的动作都应可撤销
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
任何可能改动文件或数据库、可能成为永久结果的动作，都应能撤销；短暂状态与纯视图变化不必。

## 为什么
DI 给的判据是「会不会变成永久结果」，而不是「用户有没有点它」——多级撤销让人敢探索，是因为他们确信自己没有造成不可挽回的改动。这条可以当破坏性操作上线前的准入检查：问它有没有回退路径。

## 体征
点删除，那行直接从列表消失：没有提示、没有回收站、没有撤销入口；归档、发布、批量改状态同理——要么立刻生效且无法回退，要么只回一句「操作成功」。

## 修复
给每个写操作配一条回退：软删除（`deleted_at` 置位，列表默认过滤）+ 列表底部「已删除 1 项 · 撤销」，或写一条反向操作进撤销栈（改名可逆名、状态改回）。软删除保留 30 天再清（应用值，非原书），原书只要求「能被撤销」。

## 正例反例
正例：删除后出现「已删除 · 撤销」条，一段时间内可点回。
反例：删除即消失，无处可退。

## 证据与边界
> "Any action that might change a file or database—anything that could be permanent—should be undoable" —— p.300

边界：原书用 "should be" 的规范语气，但同段明说存在 impossible undos（下单支付、发帖、发邮件）；AF4 p.405 更进一步，认为财务流水、病历这类受业务规则约束的记录不该给撤销，应改为「可反向/可调整 + 留审计痕迹」（见 UNDO-14）。所以这条约束的是「没有反悔路径的永久写入」，不是「所有写入都必须可撤销」。
