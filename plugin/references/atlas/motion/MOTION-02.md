---
id: MOTION-02
type: rule
stance: suggestion
title: 小元素偏低段：200–350ms
summary: 小元素、小幅变化的转场走区间下限：200–350ms
domain: motion
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.74 / Be Quick, Be Readable: Timing"
    relation: quote
    note: 小元素与小量变化对应的下段时长
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
涉及小元素或小幅变化的界面转场，时长偏向下限，大致在 200ms 到 350ms 之间。

## 为什么
原书没有展开这条分布的成因；它只把小元素归到下限、把大段位移归到上限，并把判断标准交给「可读性」而不是某个固定数字（p.74–75）。也就是说，分档只是起点，真正决定时长的仍然是这条动效要传达多少可读的信息。

## 体征
小按钮、勾选框、输入框焦点这类过渡用了 400–500ms 档：点下去先有半秒的等待感，界面像粘住了，用户会怀疑刚才没点中，于是再点一次。

## 修复
把按钮、勾选、小图标、焦点环这类小范围变化的 duration 从 400ms 档挪到 200–350ms；同一屏里如果有大位移（抽屉、模态），让两者时长不同，不要为了「统一」把小动效也拖长。

## 正例反例
正例：勾选框打勾 220ms，同屏抽屉展开 450ms。
反例：勾选框也跟抽屉一样 450ms，每次点一下都要等。

## 证据与边界
> "Small UI transitions that involve smaller elements or small amounts of change tend to be on the lower end in the 200ms to 350ms range." —— p.74

边界：书用 tend to be（倾向于），不是硬性映射。元素虽小但位移距离很长的（例如一个小图标从列表飞进标题栏），按大位移那一档处理更合适——这是应用判断，原书没有给这条交叉规则。
