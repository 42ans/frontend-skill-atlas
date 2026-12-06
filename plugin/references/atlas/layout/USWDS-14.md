---
id: USWDS-14
type: rule
stance: constraint
title: 404 页把错误码放小，别当主角
summary: 错误码对用户没用，页面该说的是下一步
domain: layout
scope: [web]
platform: web
severity: P2
detect: render
source_tier: guideline
conflicts: [GOVUK-08]
evidence:
  - ref: uswds
    loc: "404 page > Usability guidance > Use concise, non-technical language"
    relation: quote
    note: 错误码不该占显著位置，也不该讲太多细节
    clause: "404 page > Usability guidance > Use concise, non-technical language"
    url: "https://designsystem.digital.gov/templates/404-page/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
404 页不要把错误码做成最显眼的内容；它属于辅助信息，正文要说清发生了什么、能去哪里。

## 为什么
USWDS 说不要把错误码做成页面的显著部分，也不要展开太多「哪里出了问题」的细节：用户要的是下一步，不是状态码。同一页还要求给一条出路——回首页、搜索、联系方式——并给页面一个描述性的标题。

## 体征
屏幕正中一行巨大的「404」占掉首屏，下面没有回首页或联系入口；或者标题写「出错了」，正文只列技术细节；浏览器标签还停在「首页」。

## 修复
标题写「找不到此页面」，正文一句「可能是链接已失效，或地址输入有误」；下面给「回首页」「搜索」「联系我们」三个入口；错误码用小字放在页脚附近；`<title>` 也写「找不到此页面」，不要只写站点名。

## 正例反例
正例：标题「找不到此页面」+ 一句原因 + 三个入口，页脚小字标 404。
反例：整屏只有一个超大 404，没有任何可点的下一步。

## 证据与边界
> "Don't make the error code a prominent part of the page or get into too many details about what went wrong." —— USWDS / 404 page

边界：USWDS 要保留错误码（它建议把 404 写进 `title` 便于分析统计），只是不显眼；这与 GOV.UK 的取向直接冲突——GOV.UK 的 Page not found 指南要求不出现「404」这类技术术语（见 GOVUK-08）。两者各为运营分析与纯用户语言服务，此处不裁决。
