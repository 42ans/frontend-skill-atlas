---
id: PUNCT-06
type: rule
stance: constraint
title: 问号在前，叹号在后
summary: 「确定要删除！？」顺序反了——强烈疑问先当疑问句处理，写「？！」
domain: typography
scope: [web]
platform: any
detect: scanner
source_tier: book
severity: P2
evidence:
  - ref: tushu-bianji-jiaodui-shouce
    loc: "PDF p.88 / 书页 73 / 标点符号用法规范·问号"
    relation: quote
    note: 黎洪波、利来友《图书编辑校对实用手册》（第五版）
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

问号与叹号并用时，问号在前：「？！」。写成「！？」是错的。

## 为什么

规范的判词给了理由：表示强烈疑问的句子首先应是疑问句，所以先落问号。界面上真正会用到并用的地方不多——多出现在删除确认这类高情绪动作上，正因为少，写反了更显眼。

## 体征

- 「确定要删除全部数据！？」
- 「真的退出！？」
- 任何两个标点并排且叹号在前的句子

## 修复

改成「？！」。更好的做法是删掉叹号：界面文案里情绪不承担信息，一个问号足够（这也和 `DS-13` 一致）。

## 正例反例

正例：确定要删除全部数据？！
反例：确定要删除全部数据！？

正例：确定退出？
反例：确定退出！？

## 证据与边界

> "正确的用法应是问号在前，叹号在后，因为表示强烈疑问的句子首先应是疑问句。" —— p.88

边界：单独的感叹号、单独的问号都不归本条管；英文文本、代码里的 `!?` 不算。引号内照录原文而原文如此写的，可以保留并另行标注。

**这条是机器判的**：`lib/core/scan/rules/cn.mjs` 里 PUNCT-06 只找「！？」这一串字符。
