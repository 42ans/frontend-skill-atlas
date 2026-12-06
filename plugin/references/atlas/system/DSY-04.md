---
id: DSY-04
type: rule
stance: suggestion
title: 先判何时用，再谈视觉一致
summary: 按钮还是链接，先定使用条件
domain: system
scope: []
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: design-systems
    loc: "p.188"
    relation: quote
    note: 使用判据先于外观统一
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
系统化基础元素时，先回答「什么时候该用它」：什么时候用某种按钮、什么时候改用链接、什么时候干脆不用按钮而直接点对象。视觉一致是这条的副产品，不是入口。

## 为什么
书的做法是反过来：与其先让所有按钮看起来一致，不如先弄清何时用某类按钮、何时用链接替代按钮、何时根本不该有按钮而应直接点对象（p.188）。先统一外观，等于把「该不该用」这个真问题压后，压到最后就没人问了。

## 体征
整行可点的列表项右侧还挂一个「更多」按钮；同一屏里链接与次要按钮混用，用户点哪个都能走、都不知道会跳页还是开弹层。

## 修复
给每个基础元素写一张使用判据：适用场景、禁止场景、替代方案（按钮 → 链接 → 直接点对象），写完再处理外观。

## 正例反例
正例：条目里写明「触发跳转用链接、改变当前页状态用按钮、整行本身可点时不加按钮」。
反例：先定了三档按钮尺寸，再倒推每档按钮用在哪。

## 证据与边界
> "rather than focusing on making all buttons look consistent, we will first try to understand when to use a certain type of button, when to use a link instead of a button, and when not to use a button at all and instead click directly on the object." —— p.188

边界：书不是反对视觉一致，而是把顺序定死；一致仍然要做，只是它回答不了「该不该出现」。
