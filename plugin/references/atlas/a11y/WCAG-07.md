---
id: WCAG-07
type: rule
stance: constraint
severity: P2
title: 五秒以内、不并行的动效不必给控件
summary: 整页加载动画和全屏广告不并行，可以不出暂停键
domain: a11y
scope: [web]
platform: web
detect: judgment
source_tier: standard
evidence:
  - ref: wcag
    loc: "Understanding / Pause, Stop, Hide > Intent of Pause, Stop, Hide"
    relation: quote
    note: 五秒是「够引起注意、又等得起」的折中
    clause: "SC 2.2.2 Pause, Stop, Hide"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide"
  - ref: wcag
    loc: "Understanding / Pause, Stop, Hide > Examples of Pause, Stop, Hide"
    relation: quote
    note: 不与其他内容并行呈现时，不必提供暂停机制
    clause: "SC 2.2.2 Pause, Stop, Hide"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

需要暂停 / 停止 / 隐藏控件的条件是三件事同时成立：自动开始、持续超过五秒、并且与别的内容并行呈现。不与其他内容并行的动效（整页加载动画、必须先看完的全屏广告）不必提供控件；自动更新的内容没有「五秒内无所谓」这一说。

## 为什么

五秒是规范给的折中：够引起注意，又不至于让人等不完、逃不掉。没有并行内容时，「被分散注意力」这个伤害不存在，所以规范明确免掉控件——这也意味着别为了「合规」把等待页塞满按钮。反过来，自动更新（天气、股价、消息流）会在几秒内改掉内容，规范特意不为它保留五秒豁免。

## 体征

列表页每几秒自动刷新排序结果，不提供停止、也不提供更新频率；行情条在正文旁边滚动，没有任何停止手段；而另一头，一个只有整页加载动画的等待页被塞进「暂停」按钮（过度合规，按钮点了也没意义）；或者把「自动更新」当成五秒内就不用管的类型。

## 修复

先判断三件事：是否自动开始（包括聚焦、悬停、滚动进入视口这类间接触发）、是否超过五秒、是否与其他内容并行。三者都成立才加暂停 / 停止 / 隐藏；自动更新内容另加停止或更新频率控制。不成立的场景把多余控件删掉——它增加界面噪音，却不解决任何问题。

## 正例反例

正例：下载等待页只有一个加载动画，没有暂停按钮。
反例：正文旁边滚动着行情条，用户读一段就被顶走，页面上没有任何停止或调频入口。

## 证据与边界

> "Five seconds was chosen because it is long enough to get a user's attention" —— SC 2.2.2 Pause, Stop, Hide
> "Because the moving content is not presented in parallel with other content, no mechanism to pause, stop or hide it needs to be provided" —— SC 2.2.2 Pause, Stop, Hide

边界：这是**范围限定**，不是「禁止提供」——给加载动画配一个暂停键并不违规，只是不必要。「自动开始」包含间接交互触发的那一类，那类还可能与 2.3.3（由交互产生的动效）同时相关。若页面里有多个移动 / 更新元素，规范建议给一个统一控件而不是每个元素配一个（非规范性建议）；分开配控件也能满足本条，只是体验差。限时交互本身是不是够长，是 2.2.1（Timing Adjustable）的事，不是这条。
