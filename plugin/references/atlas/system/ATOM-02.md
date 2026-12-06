---
id: ATOM-02
type: rule
stance: constraint
title: 破相回源头层修
summary: 页面里被真实内容撑破的组件，回到更原子的那层改
domain: system
scope: []
platform: any
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: atomic-design
    loc: "p.46 / Ch.2 Atomic Design Methodology"
    relation: quote
    note: 人名在模式里折成五行，要回更原子层修
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
在页面里被真实内容撑破的组件，要回到更原子的那一层去修，而不是在这一页给它打补丁。

## 为什么
原书用人员块的例子：真实内容灌进去，人名在模式里折成五行，说明模式本身撑不住内容，所以要回到更原子的层级处理。补丁留在页面上，下一个用到同一模式的页面还会再破一次。

## 体征
同一个卡片在名字短的列表页正常，在长名字页面被挤成五行；那一页单独加了截断或写死了高度，其他页面同一组件照破。或者同一组件的间距在三个页面被三次单独覆盖。

## 修复
把规则定在组件上：名字最多几行、超出怎么截断、最小宽度多少。改组件，所有实例一起变；页面层只负责内容，不负责给某个实例擦屁股。

## 正例反例
正例：人员块里定「两行截断」，所有列表页表现一致。
反例：在活动页给人员块单独写死高度，把五行硬压回去。

## 证据与边界
> "we would need to address that broken behavior at a more atomic level" —— p.46

边界：原书用 "would need to"，是必要性判断，不是所有破相都值得改系统——如果只是这一页的内容本身不该出现，就地改文案更快。这条针对的是模式撑不住内容的情况，不是内容错误。
