---
id: DATA-14
type: rule
stance: constraint
title: 避免次坐标轴
summary: 两套数据共用一根轴，会暗示未必存在的关系
domain: dataviz
scope: [web]
platform: any
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: storytelling-with-data
    loc: "p.84 / Ch.2 Choosing an Effective Visual"
    relation: quote
    note: 同轴展示两套数据会暗示可能不存在的关系
  - ref: storytelling-with-data
    loc: "p.84"
    relation: quote
    note: 不推荐用颜色把左右轴与对应数据绑起来
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
避免次坐标轴。把两套数据画在同一张图上、各用一根竖轴，会暗示两者之间存在未必存在的关系。

## 为什么
原书：两套数据对着同一个轴展示时，会暗示一种可能成立也可能不成立的关系；作者的建议是总体上避开次坐标轴，改用直接标注或把两张图上下拆开（p.84）。

## 体征
左边「收入（百万）」、右边「员工数」，两条曲线被调成互相贴合的形状；或者轴的量程被凑成让两条线在某个季度交叉。读者会读出「相关」的结论。

## 修复
先问这两组数是否真的需要同图比较。需要就改成：把数值直接标在点上（去掉一根轴），或上下拆成两张共享横轴的图。确实要保留双轴时，至少别把两条线的量程调成互相迎合。

## 正例反例
正例：收入与员工数拆成上下两张图，共享同一根时间横轴。
反例：一张图左右各一根纵轴，两条线在第三季度交叉，暗示「人效拐点」。

## 证据与边界
> "when you display two datasets against the same axis, it can imply a relationship that may or may not exist" —— p.84
> "I don’t recommend this approach because color can typically be used more strategically." —— p.84

边界：原书没有说次坐标轴「禁止」——p.84 的原话是 In general, avoid a secondary y-axis，并给了两种替代（直接标注、上下拆开）。所以措辞是「避免」。用颜色把轴和数据绑起来同样不被推荐，因为颜色有更值得花的地方（p.84）。
