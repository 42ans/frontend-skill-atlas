---
id: TYPO-15
type: rule
stance: constraint
title: 页面输出真弯引号，不用直引号
summary: 键盘直出的直引号是排印错误，用弯引号字符或实体
domain: typography
scope: [web]
platform: web
severity: P2
detect: scanner
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.48 / Ch.3 Proper quotation marks"
    relation: quote
    note: 用原始字符加 UTF-8 或 HTML 实体输出弯引号
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

页面里的引号与撇号要输出真正的弯引号字符（直接写 UTF-8 字符，或用 HTML 实体），不能靠键盘直出的直引号。

## 为什么

原书的因果在来源：直引号来自打字机时代——为省键盘位置，开引号与闭引号共用一个键；这个省法被复制到电脑键盘与桌面出版，于是一直留在网页上。弯引号与逗号句号同属一套标点系统，直引号不属于。

## 体征

标题里出现竖直的直引号，同一段正文的撇号却是弯的；CMS 里作者从 Word 粘贴，一半弯一半直；代码块里的直引号与文案里的直引号混在一起，评审时分不清哪个是写错的。

## 修复

在输出层统一：模板/CMS 里把引号写成 `&ldquo;` `&rdquo;` `&lsquo;` `&rsquo;`，或直接写弯引号字符并声明 UTF-8；存量内容用 CMS 插件或构建期替换把直引号转成弯引号；再用脚本扫一遍渲染后的正文，看是否残留直引号。

## 正例反例

- 正例：正文写 “curly quotes”，撇号写 don’t，源码 UTF-8，渲染出来与逗号同风格。
- 反例：标题写 "dumb quotes" 配 don't，同一行里竖引号与直撇号并排。

## 证据与边界

> "by either using the raw characters and specifying UTF-8 encoding or using HTML entities" —— p.48

原书那句是「怎么做」，更硬的判断在前一页：直引号不仅不正确，还是排印草率的即时标志（p.47）。但代码、日志、URL、命令行里的直引号是语法不是文案，不在此列；中文内容应改用中文引号，不是把英文弯引号贴过来。
