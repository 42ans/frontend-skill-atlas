---
id: MOTION-05
type: rule
stance: constraint
title: 界面动效的建议上限是 500ms
summary: 超过 500ms 的常规动效会被感知为慢
domain: motion
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.75 / Be Quick, Be Readable: Timing"
    relation: quote
    note: 500ms 是建议上限，低于 1s 的研究上限
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
界面动效的建议上限是 500ms（0.5 秒）；再长，用户就会开始觉得慢。

## 为什么
1 秒是响应关联的上限，但书指出：到了 1 秒用户已经能注意到延迟，只是还认得出它和上一个动作有关（p.75）。既然不希望动效被感知为 slow or annoying，建议上限就收到 500ms。

## 体征
主流程里每个转场 700–900ms：点一次要等，连点三次就是两秒多；用户开始连点同一个按钮想跳过动画，或者在动画没播完时切走。

## 修复
把常规界面动效（状态切换、模态、抽屉、页面局部转场）压到 500ms 以内；确实要更长的（开场、hero、软件演示）单独归类，不按界面转场计时，并按 MOTION-15 配暂停控制。

## 正例反例
正例：抽屉 450ms，连开三次也不觉得卡。
反例：每个页面转场 800ms，用户被迫看完整段。

## 证据与边界
> "the suggested upper limit for interface animation durations is 500ms (or 0.5s)." —— p.75

边界：书把这个数标为 suggested，且后文允许凭手感突破（p.76 的 600ms 例子）。所以超过 500ms 不自动等于错，但必须有可指认的理由（加载等待、开场、需要看清的复杂运动）；没有理由的按超限处理。
