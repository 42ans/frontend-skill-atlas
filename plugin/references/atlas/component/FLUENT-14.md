---
id: FLUENT-14
type: principle
stance: suggestion
title: 等待不到一秒就别闪指示器
summary: 一秒内不显示，三秒后换进度条
domain: component
scope: [web]
platform: fluent
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Wait UX / Behavior / Timing thresholds"
    relation: quote
    note: 按等待时长分三档选加载指示器
    clause: "Wait UX / Behavior / Timing thresholds"
    url: "https://fluent2.microsoft.design/wait-ux/"
  - ref: web-interface-guidelines
    loc: "README.md / Interactions"
    relation: quote
    clause: "short show-delay & a minimum visible time"
    url: "https://github.com/vercel-labs/web-interface-guidelines"
    note: 第二证据：显示延迟 + 最短可见时长，理由同样是快响应时闪一下更差
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
等待不到一秒不显示指示器；一到三秒用 spinner；超过三秒改用进度条，或给一句说明进程仍在进行的文案。

## 为什么
原文说短闪会让人以为界面出错；不确定的等待拖太久，又会让人怀疑是不是卡死，所以按等待长度分层。

## 体征
每次筛选都闪一下 spinner；或上传了半分钟还只有一个没有进度、没有文案的转圈。

## 修复
按等待时长分层：不到一秒不显示；一到三秒用 spinner；超过三秒换 determinate progress，或给带状态的文案。

## 正例反例
正例：本地筛选即时完成不显示指示器；上传大文件显示百分比。反例：每次按键搜索都闪一次转圈。

## 证据与边界
> "If the wait is less than one second, don’t show an indicator as the flash on the screen may be confusing to users. For waits between one and three seconds, a spinner is appropriate." —— Wait UX / Behavior / Timing thresholds
> "If the wait exceeds three seconds, switch to a progress bar or display a content string to reassure users that the process is active." —— Wait UX / Behavior / Timing thresholds

边界：原文用 appropriate 这类建议词，不是硬阈值；AI 对话要求响应指示立即出现，不受此限。progress bar 与 spinner 组件页各自以一秒为界，与 wait-ux 的三秒分层不完全一致；本条按 wait-ux 的完整分层搬运。

> "If you show a spinner/skeleton, add a short show-delay (~150–300 ms) & a minimum visible time (~300–500 ms) to avoid flicker on fast responses." —— README.md / Interactions

第二句来自上游的从业者规范，佐证的是**机制**不是数值：先延迟显示，再保证最短可见时长，理由是快响应时闪一下比不显示更糟。它的数（延迟 ~150–300ms、最短可见 ~300–500ms）比本条的一秒档短得多，**不支撑**「不到一秒不显示」这个阈值，只说明「延迟 + 最短可见」这套机制在实践中被独立提出过。两边的时长按不裁决记录：本条的阈值来自 Fluent，上游是更短的另一种取舍。
