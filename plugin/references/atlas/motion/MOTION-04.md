---
id: MOTION-04
type: rule
stance: constraint
title: 短于 100ms 就来不及被看见
summary: 短于 100ms 的动效来不及被感知，等于没动
domain: motion
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.74 / Be Quick, Be Readable: Timing"
    relation: quote
    note: 0.1s 是「能被感知」的绝对下限
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
短于 0.1 秒（100ms）的动效根本来不及被感知——比这更短，就等于没有动画。

## 为什么
书从 NN/g 的响应时间研究推出这条：0.1 秒被感知为「瞬时」，所以任何动画都必须长于 0.1 秒才可能被看见（p.74）。再叠加 Model Human Processor 给出的平均 230ms 视觉感知时间，书把界面动效的起点定在 200ms。

## 体征
`transition-duration: 80ms` 的提示条、菜单或展开，播放只有两三帧：用户只看到结果，没看到过程；录屏逐帧回放能看出中间态，正常速度下就是一次跳变。

## 修复
把低于 100ms 的 duration 改到 100ms 以上（界面动效按 MOTION-01 从 200ms 起取值）；如果这条动效本意就是「没有过渡」，那就删掉 transition 直接换终态，不要留一个看不见的动画。

## 正例反例
正例：菜单展开 200ms，过程与结果都看得见。
反例：`transition: opacity 80ms`，改完和没改一样。

## 证据与边界
> "we can conclude that animations should all be more than 0.1s (100ms) to be perceived at all" —— p.74

边界：100ms 是「能不能被看见」的下限，200ms 才是「稳不稳」的起点，两个数不要混用。书另外提醒：为了快而不断缩短时长，直到它不再表达原本要表达的东西，就该停手（p.75–76）。
