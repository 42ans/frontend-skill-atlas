---
id: WCAG-03
type: rule
stance: constraint
severity: P1
title: 文字放大到 200% 不能丢内容
summary: 翻倍后文字被裁掉或叠在一起，等于内容消失
domain: a11y
scope: [web]
platform: web
detect: render
source_tier: standard
evidence:
  - ref: wcag
    loc: "Understanding / Resize Text > Intent of Resize Text"
    relation: quote
    note: 至少一种文本缩放机制能把内容放到 200%
    clause: "SC 1.4.4 Resize Text"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/resize-text"
  - ref: wcag
    loc: "Understanding / Resize Text > Intent of Resize Text"
    relation: quote
    note: 100% 到 200% 之间的每一档都不能丢内容
    clause: "SC 1.4.4 Resize Text"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/resize-text"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

文本（含文字型控件与标签）必须能被放大到 200%——两倍宽、两倍高——并且放大后不丢内容、不丢功能；100% 到 200% 之间的每一档增量也必须成立。

## 为什么

这条是给轻度低视力的人准备的、不依赖屏幕放大器的路径：不借助辅助技术，把字调大就能读。规范把缩放主要算在 UA 头上，作者的责任只有一句——别挡住它（不要用固定高度裁字、不要用图片文字、不要用视口单位把字号锁死）。

## 体征

放大到 150% 时按钮文字只剩半个「提」字；固定高的卡片把第三行标题吃掉；说明文字溢出容器压到下一个表单字段上；只在 200% 看起来正常、125% 与 150% 错位；文字溢出后靠 `overflow: hidden` 悄悄裁掉，没有任何「展开全文」入口。

## 修复

把会截断文字的固定高度换成四边都放得开的最小高度，文字容器用相对单位、允许换行；把图片文字换成真文字；在 100%、125%、150%、175%、200% 五档逐档复查一遍（这是自查步骤，不是规范值）。字被容器限宽时，按 Resize Text 的例外给「聚焦或激活后可看全文」的机制。

## 正例反例

正例：按钮由固定高度改为最小高度，放大后按钮变高、文字完整、能点。
反例：卡片写死高度 + 隐藏溢出，放大后标题被切掉半行。

## 证据与边界

> "Content satisfies the success criterion if it can be scaled up to 200% using at least one text scaling mechanism supported by user agents." —— SC 1.4.4 Resize Text
> "authors must ensure that there is no loss of content or functionality at these incremental steps" —— SC 1.4.4 Resize Text

边界：这条管「文本放大」，不管整页缩放到 400% 后的重排（那是 1.4.10 的重排，见 WCAG-04）；由 UA 或平台决定字号的文本（浏览器 title 提示、文件选择器）不在范围内。邮件主题列、表格单元格这类「列宽装不下」的组件允许截断，前提是聚焦或激活后能取到全文，并且除了「被截断」之外还有别的线索说明可以取全文（Resize Text 的例外）。规范把 200% 说成「对多数设计可承受的折中」，超过 200% 的适配不是本条的义务。
