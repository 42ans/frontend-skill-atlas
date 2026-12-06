---
id: UNDO-02
type: principle
stance: suggestion
title: 确认框只在用户几乎必点否时出现
summary: 多数人会点「是」的确认框不该存在
domain: component
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: about-face-4
    loc: "p.682 / Ch.21 Design Details: Controls and Dialogs"
    relation: quote
    note: 确认框只在用户几乎必点否或取消时才有效
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
确认框只应在用户几乎一定会点否或取消时出现；用户很可能点「是」的场合，它只会训练出盲点。

## 为什么
AF4 说确认框「只在没被预期时管用」：例行出现就被例行点掉，等真出现危险时也一样被点掉，像喊狼来了的孩子。所以门槛不是「这个操作重不重要」，而是「用户会不会真的拒绝」。

## 体征
保存、删除、切换页面、离开表单，每一步都要「确定」；用户已经形成肌肉记忆，弹窗刚出现就按回车。于是真正危险的那一次——把整个项目删掉——也被顺手确认掉，用户事后说「我根本没看那个框，它每次都弹」。

## 修复
统计这类框的点击分布：点「是」占绝大多数的，直接删掉，改走 UNDO-01 的可逆路径；只保留「点否是常态」的动作（例如离开会丢掉未保存改动），并把按钮写成动词（「丢弃改动」/「返回编辑」），不用「是/否」。

## 正例反例
正例：只在「离开会丢掉 3 处未保存修改」时确认，按钮写「丢弃」。
反例：每个保存按钮后面都跟一个「确定要保存吗？」。

## 证据与边界
> "For confirmation dialogs to work, they must appear only when the user will almost definitely click the No or Cancel button." —— p.682

边界：「几乎一定」是概率门槛，原书没给比例，不要把它读成可测阈值；这条与 UNDO-01 是一体两面——能撤销的动作根本不该有确认框，剩下的才轮到这条判据。支付、申报这类提交后不能再改的场合属于不可逆，另当别论。
