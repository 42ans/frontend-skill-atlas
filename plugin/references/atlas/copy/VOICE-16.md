---
id: VOICE-16
type: rule
stance: constraint
title: 描述文字按 40 字符宽、三行以内写
summary: 英文扫读一行约 40 字符，超过三行就没人逐词看
domain: copy
scope: [web]
platform: any
severity: P2
detect: render
source_tier: book
conflicts: [VOICE-17]
evidence:
  - ref: strategic-writing-for-ux
    loc: "p.72 / Ch.4 Apply UX Text Patterns"
    relation: quote
    note: 描述文字的扫读宽度与行数
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
英文描述文字按「约 40 字符宽、三行以内」写：人扫读时一行只覆盖约 40 字符（三到六个词），段落超过三行，眼睛就不再逐词停留。

## 为什么
原书说描述文字经常被忽略，被设计师叫作「一堵字墙」；那几行被扫到的词，就是描述唯一的机会。40 字符与三行是它给出的「还能被扫到」的界线。

## 体征
设置项下面挂四行灰色说明；移动端一行挤到 60 字符，扫读时找不到下一行的起点；关键约束藏在第三行以后。

## 修复
把描述压到三行内；压不下的内容挪进「了解更多」或拆到下一页；英文按约 40 字符设容器宽度，别让一行跑满整栏。

## 正例反例
正例：「改完立即生效，旧链接会失效。」（一行）
反例：「修改后系统会自动应用新的设置，并在此过程中使此前分享出去的所有旧链接失效，若你需要保留请提前导出。」

## 证据与边界
> "people using an interface will rapidly scan lines up to about 40 characters wide" —— p.72

边界：原书限定「In English」，中文每行容纳的字数不同，字符数不能直接搬。同一本书的评分卡给的是 50 字符（p.136）——两处口径不同，本条记 p.72 的写作口径，VOICE-17 记 p.136 的验收口径，各自成立，不互相否决。
