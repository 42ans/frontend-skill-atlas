---
id: TDM-02
type: rule
stance: suggestion
title: 中心密、边缘稀
summary: 把密集与高频放在屏幕中心，边缘只留少量
domain: layout
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: touch-design-for-mobile-interfaces
    loc: "p.129 / Ch.6 Touch Accuracy"
    relation: quote
    note: 边缘只放少量功能或标签页
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
按屏幕分区排布：多数条目与主要操作放中心，边缘只留少量功能或标签页。边缘命中率低，密集堆叠会进一步放大误触。

## 为什么
书对边缘的处理是先降密度：边缘只能放少量功能或标签页，因为用户在那里点不准，而目标又小又密会让他们出更多错（p.129）。误触不是均匀分布的——它集中在边缘与密度高的地方，所以要先减数量，再谈尺寸。

## 体征
底边排了六七个等宽小图标；右侧贴边一列密集的「更多」按钮；用户抱怨「老是点到旁边那个」。

## 修复
中心区承载列表与主操作，边缘区只留少量高频入口（底栏两三个），其余收进菜单或二级页；边缘入口之间拉开间距。

## 正例反例
正例：底栏三个主入口，其余功能在中心区的列表里。
反例：底边六个图标均分，每个都贴边。

## 证据与边界
> "At the edges however, we can put just a few functions or tabs, as people cannot touch them as effectively and will suffer more errors because they are too small, too densely placed, or both." —— p.129

边界：产品如果把高频操作固定在底栏或角标（平台习惯），不是不能做，而是要用更大的尺寸与间距补偿。
