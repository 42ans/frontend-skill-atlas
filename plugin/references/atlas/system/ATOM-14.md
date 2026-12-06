---
id: ATOM-14
type: principle
stance: suggestion
title: 变体要显式做出来
summary: 空、满、超长、无权限，这些变体在系统里要有实例
domain: system
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: atomic-design
    loc: "p.42 / Ch.2 Atomic Design Methodology"
    relation: quote
    note: 把变体在页面层做出来，系统才更抗压
  - ref: atomic-design
    loc: "p.63 / Ch.3 Tools of the Trade"
    relation: quote
    note: 要同时算上最好与最坏的情况
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
真实内容的极端变体要在系统里显式做出来——购物车一件与十件、标题很短与极长、管理员多几个按钮——系统才扛得住。

## 为什么
原书说静态工具时代的设计师习惯只设计最好情况，而最好情况在现实里几乎不出现；要做出耐用、抗压的设计，就得同时考虑最好与最坏以及中间的所有情况。这些变体还会反过来影响底层分子、组织与模板怎么构造。

## 体征
设计稿里人名永远是 Sara Smith；上线后长名字把卡片撑破；空购物车、零结果、管理员态没有任何一张图；组件用最理想的数据演示，一灌真实内容就散。

## 修复
为每个模式列一张变体清单：空、一条、很多条、超长文本、无权限、缺少图片。逐个在系统里做出实例；暂时覆盖不了的，在条目里写明未覆盖，别假装没有。

## 正例反例
正例：卡片有长标题与无图两个实例，列表有零结果实例。
反例：只有一张理想态截图，其余情况等上线再说。

## 证据与边界
> "creating pages that account for these variations helps us create more resilient design systems" —— p.42

> "we need to concurrently account for the best situations and the worst" —— p.63

边界：原书把这些变体放在页面层做，用真实内容灌进模板，不是要求每个组件内置所有变体。变体数量以真实内容为限，不是穷举所有组合。
