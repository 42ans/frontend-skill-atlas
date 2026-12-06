---
id: FORM-03
type: rule
stance: suggestion
title: 应用知道就自己填
summary: 已知的值不要让用户再抄一遍
domain: component
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: about-face-4
    loc: "p.675 / Ch.21 Design Details: Controls and Dialogs"
    relation: quote
    note: 应用已知的值应自己填入，不必要求用户照抄
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
如果应用已经知道用户必须输入什么，就应该自己填进去，而不是弹一条「请输入 xxx」让用户照抄。

## 为什么
原书说很多错误消息在要求用户输入应用本已知晓的值；把已知值直接带入，既省掉一次输入，也省掉一次出错机会。最近访问过的文件列表、从系统时钟取日期，都是同一思路。

## 体征
报错「请输入项目编号」，而项目编号就在当前 URL 里；「选择文件」要求用户去磁盘上找刚才用过的那个文件；新建文档时日期要手填，而不是默认今天。

## 修复
从会话、路由参数、上一次提交、系统时钟取值，写进 `value` 或作为默认选项；确实需要用户确认的，预填后让用户改，不要留空。列表类字段预填最近使用过的项，而不是空着等用户翻。

## 正例反例
正例：新建文档时日期默认今天、项目默认当前项目，用户改一下就能提交。
反例：弹窗要求输入今天的日期和当前项目编号。

## 证据与边界
> "Why can’t the application, if it knows what the user must type, just enter xyz by itself and save the user the tongue-lashing?" —— p.675

边界：前提是「应用确实知道」——猜出来的值不能当已知值填，原书举的最近文件列表是用户自己用过的记录，不是猜测。安全敏感字段（密码、卡号）不适用：预填会把敏感信息暴露在流程里。
