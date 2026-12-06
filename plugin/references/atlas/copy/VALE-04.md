---
id: VALE-04
type: tell
stance: constraint
title: 英文别连着重复同一个词
summary: 「the the」这类紧邻重复是手滑，删掉一个
domain: copy
scope: [web]
platform: any
context: en
severity: P2
detect: scanner
source_tier: wheel
evidence:
  - ref: gds-vale-styles
    loc: "types-of-rules.md:143"
    relation: quote
    note: 该规则只覆盖字母数字 token 的紧邻重复
    clause: "gds-vale-styles types-of-rules.md:143"
    url: "https://github.com/alphagov/gds-vale-styles/blob/main/types-of-rules.md"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
同一个英文词紧挨着出现两次（"the the"）按机械重复算毛病；vale 的 repetition 规则只覆盖字母数字 token 的紧邻重复，所以「有意强调」与跨标签的重复一律不判。

## 为什么
源规则把重复报成 error，但只给了实现说明：alpha: true 把匹配限制在字母数字 token。它没解释重复为什么是错的——所以这条只当手滑提示，不当风格判决。

## 体征
"Please check the the address before you submit." 读第二遍才发现多了一个 the；标题里 "Manage your your account" 更像模板拼错。

## 修复
删掉重复的那个词；确实要强调时换成更强的词或句式，不靠叠词。

## 正例反例
正例：Please check the address before you submit.
反例：Please check the the address before you submit.

## 证据与边界
> "Limits all matches to alphanumeric tokens." —— types-of-rules.md:143

边界：只判英文词（3 个字母以上）；had had、that that、very very 是正常英语，白名单放掉。跨标签的重复（<b>the</b> the）不判——正则拆标签后容易把两个元素接成假句子；中文叠词（的的、了了）属输入法手滑，是另一套检查。vale 的 message 只有 "'%s' is repeated!"，撑不起一句断言；本条引的是它自己的实现说明，只够证明射程，不够证明「为什么」。
