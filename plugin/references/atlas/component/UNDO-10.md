---
id: UNDO-10
type: pattern
stance: suggestion
title: 撤销栈之外再留一份已删数据
summary: 删掉的东西另外攒在一个能翻的地方
domain: component
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: about-face-4
    loc: "p.403 / Ch.15 Preventing Errors and Informing Decisions"
    relation: quote
    note: 除撤销栈外另建一个收集已删数据的缓冲
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
除了撤销栈，还该有一份单独收集已删文字与数据的缓冲，供用户按需翻查取回。

## 为什么
AF4 说用户真正想要的是「按数据找回来」，而不是「按函数一步步倒回去」：当中间隔着几次复杂操作（比如两次全局替换），靠撤销取回比重新敲还费劲；删除缓冲可以随机浏览，不必按顺序退。

## 体征
删掉的一段内容被后续几步操作压在下面，要连退五步才碰到它，退的过程还会把中间的成果一起撤掉；用户只能凭记忆重打，或去翻历史版本文件。

## 修复
把每次删除的内容连同时间与来源（文档 / 页面 / 字段名）存进一张「最近删除」，按时间倒序，每条一行预览加「恢复」；恢复是把内容插回原位置（或复制到剪贴板），不改动撤销栈。原书同页建议条目带日期与文档名，网页里对应「时间 + 来源」。

## 正例反例
正例：「最近删除」里列着「10:42 删除 · 段落 · 会议纪要」，点恢复就回去。
反例：只有撤销栈，得退五步才能捞回一段话，顺手把中间两步成果也撤了。

## 证据与边界
> "an independent buffer that collects all deleted text or data" —— p.403

边界：原书把它定位为撤销栈的补充而非替代，并说这在电子表格、绘图、发票生成里都好用；它默认的是单机文档（缓冲随文档走），网页多用户场景要额外处理权限、保留期与「谁删的」。它救的是「被删的数据」，救不了「被改坏的数据」——后者仍要靠撤销或版本。
