---
id: MOTION-01
type: rule
stance: suggestion
title: 时长区间 200–500ms，不是某一个定值
summary: 不要给全站定死一个时长；界面动效通常落在 200–500ms
domain: motion
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.74 / Be Quick, Be Readable: Timing"
    relation: quote
    note: 书给的是区间，并明说不要只用一个时长
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
界面动效不该共用一个固定时长；把时长控制在一个范围里，也就是 200ms 到 500ms。

## 为什么
这个范围是从响应时间研究里推出来的：0.1 秒被感知为「瞬时」，1 秒是「仍与上一个动作相连」的上限，另外人平均需要 230ms 才能看出一道变化（p.74）。书据此给出两端——短于 100ms 的动效根本来不及被看见（见 MOTION-04），而为了让动效仍与触发它的动作相连、又不被当成慢，上界收到 500ms（见 MOTION-05）。中间不取定值，是因为元素大小、位移距离、任务分量各不相同。

## 体征
样式表里所有 `transition-duration` 都是同一个数：按钮悬停、下拉展开、页面转场统统 0.2s；或者反过来，所有动效顺手写 1s，用户点完要盯着界面等它自己稳定下来。

## 修复
按时长把动效分两档：小元素与小幅状态变化收到 200–350ms，大段位移与复杂回弹收到 400–500ms。逐条看超过 500ms 的，问它是否必须这么久，压得回区间就压回去；压不回去的，在动效说明里写清理由。

## 正例反例
正例：按钮状态切换 200ms，侧边抽屉滑入 450ms，两条各自说得出为什么不一样。
反例：一条 `* { transition: all .3s }` 覆盖全站，或者反过来全部统一 1s。

## 证据与边界
> "keep them within the range of 200ms–500ms" —— p.74

边界：这是常区间，不是阈值线。书紧接着写「可以有例外」，后文更明确：一条 600ms 的动效如果手感和用户研究都支持，就按手感走（p.76）。所以落在区间外只说明这条需要一句解释，不代表违规。
