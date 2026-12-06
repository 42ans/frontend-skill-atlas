---
id: UNDO-04
type: rule
stance: suggestion
title: 撤销覆盖整个应用，不分入口
summary: 直接操作和弹层里的动作都进同一个栈
domain: component
scope: [web]
platform: any
detect: render
source_tier: book
conflicts: [UNDO-05]
evidence:
  - ref: about-face-4
    loc: "p.396 / Ch.15 Preventing Errors and Informing Decisions"
    relation: quote
    note: 撤销最好做成覆盖全应用的功能
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
撤销应做成覆盖整个应用的功能：无论上一步是直接操作、菜单命令还是弹层里确认的，都进同一个撤销栈、按同一次撤销退回。

## 为什么
AF4 说撤销做得好时是全应用功能，因为用户把应用当成一个东西，不是一堆各带撤销缓冲的编辑器。它同页举的坏例子正是嵌入对象：先改文档里嵌的表格、再点回文档按撤销，撤掉的是文档的上一步而不是表格那一步，用户被迫放弃「一份文档」的心智模型。

## 体征
在设置面板里改了三项并保存，按 Ctrl+Z 撤掉的是面板后面画布上的上一步；表单里刚删掉的一行，撤销毫无反应，因为删除发生在弹层里，弹层自带缓冲。

## 修复
全局只维护一个撤销栈（或一个统一的历史服务），所有写操作——弹层内的提交、右键菜单、快捷键命令、内联编辑——都往这个栈推条目；关闭弹层时把这次会话合成一条，标签写「撤销 修改通知设置」。别为每个面板各建一个栈。

## 正例反例
正例：弹层里改了名字并保存，Ctrl+Z 撤掉这次改名。
反例：弹层里的编辑撤不掉，Ctrl+Z 退回了弹层打开前的画布操作。

## 证据与边界
> "Undo works best as a global, app-wide function that undoes the last action" —— p.396

边界：与 UNDO-05 说法不同，两说并存：AF4 的这句只管「动作从哪个入口来」，DI 排除的是「哪类改变算数」（选择、导航、滚动、未提交的模态改动），理由是栈被无用条目塞满会让用户恼火。AF4 的样本是一份文档配一个编辑器的桌面应用，DI 的样本是多区域拼起来的网页界面；网页里跨组件共栈之前，要先按 UNDO-05 定清哪些改变计数。
