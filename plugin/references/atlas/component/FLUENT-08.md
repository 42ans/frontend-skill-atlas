---
id: FLUENT-08
type: rule
stance: constraint
title: Toast 不承载必须完成的动作
summary: 会消失的浮层，放不住必须做的事
domain: component
scope: [web]
platform: fluent
severity: P1
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Toast / Behavior / Conditional dismissal"
    relation: quote
    note: 必须做的动作要用更强制、更持久的表面
    clause: "Toast / Behavior / Conditional dismissal"
    url: "https://fluent2.microsoft.design/components/web/react/core/toast/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
Toast 只承载可看可不看的信息；如果人必须做某个动作才能继续，改用常驻 message bar 或 dialog。

## 为什么
原文明确不要把必要动作放进 toast，并指向 message bar 或 dialog。同页还说没有动作的 toast 不接收键盘焦点，超时后也不留痕。

## 体征
「会话即将过期，请重新登录」只弹一个几秒后消失、没有按钮的 toast；或「请确认邮箱」只出现一次就没了。

## 修复
把必须处理的事项移到常驻 message bar 或阻断式 dialog，并给出动作；toast 只留「已保存」这类可错过的回执。

## 正例反例
正例：保存成功用 toast；登录过期用带「重新登录」的 message bar。反例：强制改密码的提示只弹一个会自动消失的 toast。

## 证据与边界
> "Don’t use toasts for necessary actions. If you need the encourage people to take an action before moving forward, try a more forceful surface like a message bar or a dialog." —— Toast / Behavior / Conditional dismissal

边界：原文允许带动作的 toast，但前提仍是动作不属于 not necessary；能在通知中心找回的沟通型 toast 可以常驻。
