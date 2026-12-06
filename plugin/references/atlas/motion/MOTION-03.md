---
id: MOTION-03
type: rule
stance: suggestion
title: 大位移与复杂回弹偏高段：400–500ms
summary: 大段位移与复杂回弹走高段：400–500ms
domain: motion
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-interface-animation
    loc: "p.74 / Be Quick, Be Readable: Timing"
    relation: quote
    note: 大段位移与回弹落在区间高端
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
覆盖大段空间的位移，以及使用复杂回弹的动效，时长通常落在区间高端，约 400ms 到 500ms。

## 为什么
书给的理由是「读」的成本：大段位移与大幅变化需要更长时长才看得清（p.75）；bounce、elastic 这类缓动方向反复，视觉上要解析的信息更多，因此更需要时间。书另一处补充：复杂缓动可能只多要 20–30ms，但差别就在「看起来像坏了」和「看起来像在弹」之间（p.75）。

## 体征
整屏切换、模态从屏外飞入这类动效用了 200ms 左右：过程被压成一两帧，用户看到的是「跳过去」，看不出它从哪儿来。反过来，复杂回弹硬塞进 250ms，弹跳的往复被截断成一次抖动。

## 修复
把全屏级位移、跨区域飞入、回弹类动效的 duration 从 200ms 档提到 400–500ms；回弹曲线如果读不出往返，先加时长，再考虑调整振幅，不要靠缩短时长来「提神」。

## 正例反例
正例：卡片从网格飞入全屏详情 450ms，回弹看得出来是一次过冲再落位。
反例：同一个飞入用 200ms，等于直接切换，元素像是瞬移过去的。

## 证据与边界
> "Larger motion that covers a lot of ground" —— p.74
> "motion that uses complex bounce transitions usually ends up on the higher end of this range, around 400ms to 500ms" —— p.74

边界：书说的是 usually，属于分布而不是规定。这条与 MOTION-01 是同一区间的两端，不要当成两个独立阈值去卡；一条动效既小又在做复杂回弹时，按回弹那一端取值（应用判断）。
