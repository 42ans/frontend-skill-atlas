---
id: WCAG-06
type: rule
stance: constraint
severity: P1
title: 悬停才停住的动效不算暂停
summary: 焦点或悬停一离开就继续跑，不叫暂停机制
domain: a11y
scope: [web]
platform: web
detect: judgment
source_tier: standard
evidence:
  - ref: wcag
    loc: "Understanding / Pause, Stop, Hide > Intent of Pause, Stop, Hide"
    relation: quote
    note: 暂停机制不能把用户和焦点钉住，否则页面不能用
    clause: "SC 2.2.2 Pause, Stop, Hide"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide"
  - ref: wcag
    loc: "Understanding / Pause, Stop, Hide > Intent of Pause, Stop, Hide"
    relation: quote
    note: 悬停即停的那种做法被判为不满足本条
    clause: "SC 2.2.2 Pause, Stop, Hide"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

自动开始的移动、闪烁、滚动、自动更新内容若持续超过五秒且与别的内容并行，必须给用户一个真正的暂停机制：按下之后能腾出手和焦点去做别的事。做成「指针悬停或焦点停留时才停、一移开就继续跑」不算暂停机制。

## 为什么

规范给的判据很具体：暂停机制必须让用户不用一直被它拴住，否则「暂停」过程中页面等于不可用。只靠悬停或焦点保持的冻结，把用户钉在原地——想滚去看别处，暂停就自动解除，等于没有暂停。

## 体征

自动滚动的公告条只在 hover 时停，鼠标一移开又接着滚；下拉菜单的动画只在焦点停在按钮上时冻结；键盘用户根本触发不了这种「暂停」；整页找不到 pause / stop / 能收起该区块的控件；暂停按钮有，但按下只是加速或重新开始。

## 修复

放一个真的开关：按钮或可聚焦控件，带可访问名称，点一次进入暂停、再点恢复；暂停状态不由 hover 或 focus 维持，移动指针、Tab 走开都继续停着。自动更新的内容除了停，还要能调更新频率。轮播类另见 A11Y-02。

## 正例反例

正例：公告条右侧有「暂停」按钮，点后停住，键盘可操作，鼠标移开仍停着。
反例：鼠标悬停时停止滚动、移开继续的跑马灯，页面上没有别的控件。

## 证据与边界

> "it must provide the user with a means to pause that does not tie up the user or the focus so that the page cannot be used" —— SC 2.2.2 Pause, Stop, Hide
> "because it makes the page unusable in the process and would not meet this SC" —— SC 2.2.2 Pause, Stop, Hide

边界：这条管「移动 / 闪烁 / 滚动 / 自动更新」，不管音频（自动播放的音频见 1.4.2）；blink 允许短时存在，只要会停或能停；flash 一秒都不许留，那是 WCAG-08。恢复方式有两种都合规：接着停下处播，或直接跳到当前实时状态（实时行情、雷达这类应跳到现在，否则会显示过期信息）。「是否把用户钉住」是判断项，脚本判不了。
