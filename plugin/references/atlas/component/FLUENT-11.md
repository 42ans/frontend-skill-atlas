---
id: FLUENT-11
type: rule
stance: constraint
title: 多条 message bar 按严重度排
summary: error 在最上，info 在最下
domain: component
scope: [web]
platform: fluent
severity: P2
detect: render
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Message bar / Layout / Stacking multiple message bars"
    relation: paraphrase
    note: 按严重度降序，紧接的列表给出四级顺序
    clause: "Message bar / Layout / Stacking multiple message bars"
    url: "https://fluent2.microsoft.design/components/web/react/core/messagebar/usage/"
review: unreviewed
status: draft
conflicts:
  - USWDS site alert：避免堆叠多条 site alert，改为一条内含链接列表；Fluent 允许 message bar 堆叠并按严重度排序。情境：全站紧急通告 vs 页面级状态条，不裁决。
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->



## 断言
同一页或同一容器堆叠多条 message bar 时，按严重度从高到低排：error、warning、success、informational，最严重的放在最上面。

## 为什么
原文要求 most critical to least，紧接的列表给出这四级顺序；它没有展开因果，只给了排序规则。

## 体征
页面顶部先显示绿色「已保存」，下面才是红色「连接失败」；最需要处理的信息被压在后面。

## 修复
重排为 error → warning → success → informational；可折叠时把最高级作为标题，并标出剩余条数。

## 正例反例
正例：红色连接失败在最上，绿色已保存在最下。反例：先弹「已保存」再弹「保存失败」，两条还上下颠倒。

## 证据与边界
> "There can be more than one message bar at the top of a page or content container. When stacking message bars, order them by type, from most critical to least, as follows:" —— Message bar / Layout / Stacking multiple message bars

边界：只适用于同一容器内的 message bar 堆叠。USWDS 对 site alert 要求合并成一条而不是堆叠，见 conflicts。

