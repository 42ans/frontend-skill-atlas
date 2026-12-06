---
id: ICON-06
type: technique
stance: suggestion
title: 描边偏重就收到 0.9px
summary: 1px 偏重就改 0.9px，剩下的按眼修
domain: icon
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: the-icon-handbook
    loc: "p.73 / Ch.5 Drawing for balance and consistency"
    relation: quote
    note: 1px 偏重可减到 0.9px，其余靠眼修
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
描边看起来偏重时，把 1px 减到 0.9px 往往刚好削掉多余的亚像素；数值一致不等于视觉一致，剩下的要按眼睛逐处修。

## 为什么
原书说一致性不是严格数值的函数：抗锯齿让斜线比水平时更粗，圆角矩形的转角同理（p.73）。所以只能靠眼睛在每一处微调。

## 体征
同一套里横线是 1px，45° 斜线和圆角却明显更粗；或者某几笔在缩放后糊成一片。

## 修复
逐处看：偏重的描边从 1px 改到 0.9px（原书建议值），仍重再收；不要给整套定一个数值就收工。

## 正例反例
正例：斜线与横线在屏幕上看起来一样粗。
反例：全套硬写同一个描边值，斜线和转角粗一圈。

## 证据与边界
> "If your 1px stroke looks too heavy, try reducing it to 0.9px." —— p.73
> "you need to tweak them by eye" —— p.73

边界：原书把 0.9px 称作 handy guide（顺手的参考），不是精确配方；0.9px 在普通屏上会落到亚像素，预览与导出结果要一起看。这节讲的是屏幕图标。
