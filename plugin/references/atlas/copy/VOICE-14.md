---
id: VOICE-14
type: rule
stance: constraint
title: 公司的东西叫「我们」，用户的东西叫「你」
summary: 代词跟着所属权走，不跟着亲密度走
domain: copy
scope: [web, marketing]
platform: any
severity: P2
detect: judgment
source_tier: book
conflicts: [HIG-05]
evidence:
  - ref: conversational-design
    loc: "p.109 / Ch.4 The Power of Personality"
    relation: quote
    note: 代词按所属权分配
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
代词跟着所属权走：属于公司创造的东西（某项功能、隐私政策）说「我们」，属于用户的东西（资料、购物车）说「你的」，只是体验的一部分则不必加所有格。

## 为什么
原书说要做真正的对话伙伴，就得让代词指对主人；上一页刚批评过把用户的东西贴上「我的」标签的做法，理由正是那会让人觉得被替自己作了主。

## 体征
隐私政策页写「您的隐私是我们最重视的资产」，却用「我们」指用户；功能名写成「我们的智能推荐」；同一屏里「我的 X」与「为你推荐」混用。

## 修复
逐句标出每个代词指谁：公司 → 我们，用户 → 你，不指向任何一方 → 删掉所有格。

## 正例反例
正例：「我们改了隐私政策。」「你的草稿已保存。」
反例：「您的隐私是我们最重视的资产。」

## 证据与边界
> "Things belonging to the company that created the system, such as a feature or privacy policy, are “ours.”" —— p.109

边界：与 HIG-05（出错时别用「我们」扛事）范围不同：这里管「东西归谁」，HIG 管「动作由谁做」。一个句子里「我们」既指公司又替用户担责时，两套规则会打架——按代词在那句里实际指什么定，而不是按品牌偏好定。
