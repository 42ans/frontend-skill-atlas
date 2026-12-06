---
id: MOTION-27
type: rule
stance: constraint
title: 次要动效必须从属主动作
summary: 辅助动效抢戏或与主反馈冲突，就是选错或摆错
domain: motion
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: the-illusion-of-life
    loc: "p.68 / The Principles of Animation"
    relation: quote
    note: Secondary Action 永远从属于 primary action
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
同一屏里只能有一个主动作反馈，其余动效（hover、装饰、环境动效）一律从属。次要动效一旦更有趣、更抢眼，或与主反馈相互冲突，那它就是选错了，或者摆放位置错了。

## 为什么
书把「次要动作」定义成支撑主动作、并且永远处于从属地位的东西，并给出判据：如果它冲突、变得更有趣或更强势，那不是风格问题，而是选择或编排错了（p.68）。

## 体征
提交表单时按钮在转圈，旁边一只吉祥物在挥手；错误提示弹入的同时背景有粒子在飘；用户描述这个界面时先提「那个动画很好看」，说不出操作结果。

## 修复
先确定这一屏唯一的主动作反馈，其余动效降级为静止或极弱；位置上也让开主反馈的视线通道。二者不能同时强调同一件事。

## 正例反例
正例：保存成功的勾号是唯一动效，其余元素静止。
反例：删除一行时该行滑出、同时全屏列表做了一次波纹。

## 证据与边界
> "When this extra business supports the main action, it is called a Secondary Action and is always kept subordinate to the primary action. If it conflicts or becomes more interesting or dominating in any way, it is either the wrong choice or is staged improperly." —— p.68

边界：这条不禁止次要动效存在（书本身就用它加法），只要求它从属。主反馈只是纯文本、不存在注意竞争时，次要动效的从属要求自然满足。
