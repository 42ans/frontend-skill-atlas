---
id: APG-27
type: rule
stance: constraint
title: 每张幻灯片要有名字
summary: 翻到下一张，读屏还是只念「幻灯片」，不知道换了什么
domain: a11y
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "WAI-ARIA Roles, States, and Properties › Basic carousel elements"
    relation: quote
    note: 每张幻灯片要有可识别内容的名称，取不到才用位置加总数
    clause: "APG — WAI-ARIA Roles, States, and Properties › Basic carousel elements"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/carousel/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

每张幻灯片要有能认出它内容的名称；取不到这样的名字时，可以用「第几张、共几张」这组数字顶上。

## 为什么

引文先给目标（能识别内容的名字），再给退路（位置加总数）。退路被称作「有意义的替代」——它至少让人知道自己在第几张、还有几张（机制推断）。名字只有「幻灯片」三个字时，翻页在听感上什么都没变，用户不知道自己还在不在这组里。

## 体征

- 每一张都叫「幻灯片」，读屏用户翻页时听到同一句。
- 幻灯片容器没有任何名字：既没引用该张的标题，也没写「2 / 5」。
- 焦点停在下一张按钮上按下去，播报里没有位置感。

## 修复

给幻灯片容器一个名字：引用该张标题的 `id`，或用计数 `aria-label="第 2 张，共 5 张"`；取不到内容名时才退到计数。

## 正例反例

正例：`<div role="group" aria-roledescription="幻灯片" aria-label="2 / 5">…</div>`。
反例：每张都是 `<div role="group">…</div>`，名字为空。

## 证据与边界

> "If unique names that identify the slide content are not available, a number and set size can serve as a meaningful alternative" —— APG — WAI-ARIA Roles, States, and Properties › Basic carousel elements

边界：这是 if 条件句——引文只规定「取不到唯一名字时可以用计数当替代」，没规定计数必须写成什么格式（原句后面举了「3 of 10」，本批因句内引号无法逐字嵌入证据行）。「幻灯片」这个词该写在哪、自动播放该不该给暂停，都不在这句里：前者属角色描述，后者见 A11Y-02。相邻：APG-26 管同类地标怎么区分，本条管同一组里的每一张怎么区分。
