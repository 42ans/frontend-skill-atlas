---
id: MOTION-23
type: rule
stance: constraint
title: 退场也要动效
summary: 有进场动画的元素，消失时也必须动
domain: motion
scope: []
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: animation-at-work
    loc: "p.63"
    relation: quote
    note: 进场与退场必须成对
review: unreviewed
modality_check: 原文用 should（推荐语气），不是 must；本库按「进场与退场必须成对」记为约束，因为单侧动效在用户侧就是一个未完成的变化。
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
一个信息元素是动画着进场的，那么它离开时也必须动画着离开，不能直接消失。

## 为什么
进场的动画已经在告诉用户「这是一件东西」，而瞬间消失推翻了同一句话：它没有过程，用户拿不到「它走了」这个结论，只得到一次画面缺失。成对才有完整感。见 p.63。

## 体征
弹层淡入 200ms，点关闭时整块瞬没；列表项删除后该行无过渡消失、下方内容往上跳；标签页切换有入场位移，切回时却是硬切。

## 修复
给退场补上与进场对称的动效（同路径反向、同时长档位），动效结束后再移除节点；移除不能发生在动画之前。

## 正例反例
正例：toast 从下方滑入，超时后沿原路径滑出再卸载。
反例：抽屉滑入、关闭时直接消失，遮罩跟着一起跳掉。

## 证据与边界
> "When a piece of information animates onto the screen, it should also animate as it leaves the screen." —— p.63

边界：这条只管成对，不管时长与曲线（那两条在 MOTION 其它条目里）。用户关掉动效时允许瞬时移除，但不要在动画中途把元素抽走。
