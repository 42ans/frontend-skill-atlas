---
id: MOTION-18
type: rule
stance: suggestion
title: 消除突变的目的是不切上下文
summary: 动画让用户留在任务里，不必把注意力切到界面
domain: motion
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: animation-at-work
    loc: "p.17"
    relation: quote
    note: 连续变化替代突然跳变，降低受惊与上下文重置
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
动画的真正用途是让用户继续想着任务本身，而不必把注意力切换到界面这一层。判据很具体：屏幕上还有没有「突然」的视觉跳变。

## 为什么
突然的变化会把人的注意力从内容拽回容器——「界面变了」这件事本身成了要处理的信息。把变化连续化，等于把这次重定向的成本省掉。见 p.17。

## 体征
保存成功后列表整块重排、页面闪一下；删除一行后下面的行毫无过渡地往上跳；用户的手停住、眼睛回去重找位置。

## 修复
把每一处「突然改变」列出来，用同位置、同尺寸的连续变化接住；接不住的（例如整页导航）就换成过渡并保留方位线索。

## 正例反例
正例：删除列表项，该项收起、后续项平滑上移，用户视线没离开发起处。
反例：提交表单后整页 reload，光标位置与滚动位置全丢。

## 证据与边界
> "By eliminating sudden visual changes, animation lessens the chance that the user is surprised." —— p.17

边界：这条讲的是注意力与上下文，不是时长。多长算合适在 MOTION-04 与 MOTION-05 里另说；两条不冲突，可以一起用。
