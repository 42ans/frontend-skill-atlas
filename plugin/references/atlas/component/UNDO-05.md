---
id: UNDO-05
type: rule
stance: constraint
title: 选择和滚动别占撤销栈
summary: 撤销只该撤改动，不该撤看哪儿
domain: component
scope: [web]
platform: any
severity: P2
detect: render
source_tier: book
conflicts: [UNDO-04]
evidence:
  - ref: designing-interfaces
    loc: "p.301 / Ch.6 Doing Things: Actions and Commands"
    relation: quote
    note: 选择、导航、光标、滚动位置一般不可撤销
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
选择、页面跳转、光标与滚动位置这类改变，一般不进撤销栈；按一次撤销应当退掉一次真正的改动。

## 为什么
DI 说把这类改变也做成可撤销，等于把撤销栈塞满无用的撤销项，反而把用户惹恼；它同页也给了灰区——表单填写视实现而定，如果 Tab 离开字段就自动提交，那这次提交就该可撤。

## 体征
按一次撤销，页面滚回上一个位置、选中行变了，数据一个字没动；再按一次才撤掉刚才的删除。列表里点来点去之后，撤销按钮的状态与用户心里「我刚删了什么」完全对不上，用户不知道该按几次，最后干脆不按、手动把删掉的内容重打一遍。

## 修复
把历史栈的写入收口到数据写入这一层（创建/更新/删除/移动/排序），视图状态（`scrollTop`、选中项、当前 tab、路由）一律不进栈；筛选条件若只改变结果集也算视图，不进栈，但必须把当前筛选显式写出来，别让用户以为数据被删了。

## 正例反例
正例：点选、翻页、滚动之后按撤销，撤掉的是上一次编辑。
反例：撤销先退掉滚动位置，再退掉选中项，第三次才碰到真正的修改。

## 证据与边界
> "The following kinds of changes are generally not undoable." —— p.301

边界：与 UNDO-04 是两种情境下的不同答案——AF4 管「动作从哪个入口来」（全应用共栈），DI 管「哪类改变算数」（把视图状态排除）。「一般」是原书的限定：未提交的模态面板里的改动它直接排除，表单填写留了灰区。网页里若把路由也做成可撤销（前进/后退本身就是），那是浏览器历史而非文档历史，两者不要混在一个栈里。
