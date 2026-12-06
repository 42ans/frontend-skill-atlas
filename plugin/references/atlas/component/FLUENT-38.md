---
id: FLUENT-38
type: rule
stance: constraint
title: 可取消的进度，关闭钮放右上
summary: 任务能取消，就在右上角给一个与标签基线对齐的 Close
domain: component
scope: [web]
platform: fluent
severity: P2
detect: render
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "ProgressBar / Cancel"
    relation: quote
    note: 可取消任务在右上角放 Close，并与标签基线对齐
    clause: "ProgressBar / Cancel"
    url: "https://fluent2.microsoft.design/components/web/react/core/progressbar/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

任务可以取消时，在进度条区域的右上角放一个 Close 按钮，并让它与进度条标签的基线对齐。

## 为什么

原文把位置与对齐都写死了：upper right，以及 aligned with the baseline of the progress bar label。它没有解释理由，也没说不可取消的任务该怎么办。

## 体征

取消入口混在进度条下方的一排按钮里，与「暂停」「重试」并列；关闭叉画在左上角；Close 与标签上下错位，看起来属于另一块区域；进度条旁边根本没有可取消的入口，用户只能关掉整个页面。

## 修复

把 Close 移到进度条容器右上角，垂直方向对齐标签基线；文案用 Close，与站内其他收起动作保持一致（措辞规则见 FLUENT-03）。不可取消的任务不必放这个按钮。

## 正例反例

正例：上传进度条右上角一个 Close，底边与「正在上传」这行文字对齐。反例：取消按钮排在进度条下方三个按钮的最后一个，与右上角无关。

## 证据与边界

> "If the task can be canceled, place a Close button in the upper right, aligned with the baseline of the progress bar label." —— ProgressBar / Cancel

边界：原文只覆盖「可取消」这一情形，没说长任务必须可取消；不可取消的任务不需要这个按钮。它也没规定 Close 的图标形态与点击后的行为（是立即中止还是二次确认），本条不补。等待与进度指示的时长阈值见 FLUENT-14、FLUENT-16。
