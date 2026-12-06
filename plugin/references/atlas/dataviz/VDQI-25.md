---
id: VDQI-25
type: principle
stance: suggestion
title: 只有图能在一小块地方装下这么多数字
summary: 高密度的数字要靠图来摊开，靠表格摊不开
domain: dataviz
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.13 / Ch.1 Graphical Excellence"
    relation: quote
    note: 原书点出图不可替代的地方：体积与空间
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
只有图，才能把这样体量的数据放在这样小的空间里。

## 为什么
表格要按行列排，数字一多就成了几百行；图把数字换成位置与形状，几百个观测可以落在一屏之内（p.13）。原书用这一点来解释图为什么值得花心思设计：它承载的是「数量级的信息密度」，不是「好看」。

## 体征
把本可以画成图的数据摊成三十行表格；或者反过来，一屏只画 5 个点的图，其余全是留白；用户要在一堆数字里找趋势。

## 修复
先看数据量：几十个以上、且要看趋势/分布/异常时画图；几个、且要精确读数时用表（见 `VDQI-23`）。图里把可读的观测数做满，别用大留白把数据稀释掉（见 `VDQI-17`）。

## 正例反例
正例：一屏 200 个点的时间序列，趋势与异常一眼可见。
反例：同一份数据做成 200 行表格，读者自己找趋势。

## 证据与边界
> "Only a picture can carry such a volume of data in such a small space." —— p.13

边界：原文说的是「这样的体量与空间」——数据量小的时候，这句话不成立，图反而更费地方。可访问性要求同时提供表格数据时，图与表并存，不要让表取代图的密度优势。
