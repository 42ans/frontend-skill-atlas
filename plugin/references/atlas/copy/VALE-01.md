---
id: VALE-01
type: rule
stance: constraint
title: 英文的否定缩略式要展开
summary: can't 写 cannot，don't 写 do not
domain: copy
scope: [web]
platform: any
context: en
severity: P2
detect: scanner
source_tier: wheel
evidence:
  - ref: gds-vale-styles
    loc: "gds-style-guide-technical.md:153"
    relation: quote
    note: 规范明确列出否定缩略式要展开
    clause: "gds-vale-styles gds-style-guide-technical.md:153"
    url: "https://github.com/alphagov/gds-vale-styles/blob/main/gds-style-guide-technical.md"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
英文可见文案里出现否定缩略式（can't、don't、isn't、won't 等）即算毛病，要展开成 cannot、do not、is not、will not。正向缩略（it is 写成 it's）不在此列。

## 为什么
规范在否定缩略式这一条上给了明确替换：can't 写 cannot。vale 规则把它做成 13 组否定形的替换表；正向缩略仍是偏好，所以本条只判否定的一半。

## 体征
按钮或提示写 "You can't continue until you've..."、"Don't enter..."；同页另一处又写 "You cannot..."，两种形态混用。

## 修复
按替换表展开：isn't→is not、aren't→are not、wasn't→was not、weren't→were not、haven't→have not、hasn't→has not、won't→will not、don't→do not、doesn't→does not、didn't→did not、can't→cannot、couldn't→could not、shouldn't→should not。

## 正例反例
正例：You cannot save this form until all fields are complete.
反例：You can't save this form until all fields are complete.

## 证据与边界
> "Avoid negative contractions like can’t and don’t." —— gds-style-guide-technical.md:153

边界：只判英文；中文没有缩略式。引用里的原话、代码示例与品牌名不判（<code>/<pre>/<blockquote>/<q> 整段跳过）。正向缩略不在射程内——规范是偏好，不是禁令。
