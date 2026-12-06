---
id: SPC-03
type: principle
stance: suggestion
title: 疏密不同，情绪不同
summary: 紧密与疏朗唤起不同情绪，密度是表达手段
domain: space
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-interfaces
    loc: "p.506 / 疏密不同，情绪不同"
    relation: quote
    note: 紧密堆叠与疏朗开阔的布局唤起不同的情感反应
  - ref: designing-interfaces
    loc: "p.520"
    relation: quote
    note: 充足留白给人空气感、开阔与平静
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

紧密堆叠与疏朗开阔的布局唤起不同情绪，密度是可以选择的表现手段。

## 为什么

原书把紧排与疏排的情感反应并列成一对，说明密度不只是排完版剩下的空隙。作者据此把留白当作表达变量：想让界面紧或松，改密度就行，不必绕道配色。

## 体征

- 全站无论产品调性都用同一档留白，密集后台和品牌页看起来一个温度。
- 想表达「高级」「轻松」时只能换配色，密度纹丝不动。
- 同一张页面里，主推区与工具区用同样的空隙，重点只能靠字号硬撑。

## 修复

把密度定义成几个档位（紧凑 / 常规 / 疏朗），按页面意图选档，而不是全站一个值；同一页内按信息亲密度分区，主推区用疏朗档、密集列表用紧凑档。（档位划分与倍数均为应用值，非原书）

## 正例反例

正例：品牌介绍页用疏朗档（大区块、宽留白），后台表格用紧凑档，两者各有各的情绪。
反例：所有页面 padding 一律 24px，密度不再传达任何东西。

## 证据与边界

> "Tightly packed layouts evoke a different affective response than sparse, open layouts." —— p.506
> "Spaciousness on a page gives an impression of airiness, openness, quiet, calmness, freedom, or stateliness and dignity" —— p.520

边界：密度服务于页面意图，不是越松越高级。信息密度高的工具界面放松过头会牺牲扫读效率，此时紧凑是正确选择。
