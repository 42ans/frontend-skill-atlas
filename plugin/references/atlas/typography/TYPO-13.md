---
id: TYPO-13
type: rule
stance: constraint
title: 别为等字体把正文藏起来
summary: 字体没到位就隐藏内容，访客可能长时间看不到文字
domain: typography
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: on-web-typography
    loc: "p.63 / Ch.3 Loaded assets"
    relation: quote
    note: 藏内容会让访客一段时间内看不到任何文字
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

不要为了消除 FOUT 把正文藏到字体加载完成：访客可能因此长时间看不到任何文字，字体最终失败时更糟——内容会一直隐藏到浏览器放弃并超时。

## 为什么

原书的因果是等待不可控：字体文件大或网速慢时，藏内容的代价是「一段时间内什么都没有」；而字体加载失败时，隐藏会持续到浏览器停止尝试、回落到系统字体为止。

## 体征

弱网下页头与图片先出现，正文区一片空白，几秒后文字才浮现；关掉 JS 或字体请求被拦截时，正文永远不出现，只剩骨架与标题图，读屏软件也读不到内容。

## 修复

用「先显示回退字体」替掉「先隐藏」：删掉字体加载开关上的 `display: none` / `visibility: hidden`，改成 `font-display: swap`，把 webfont 当渐进增强；必须延后时也只延后装饰性大字，不让正文参与。

## 正例反例

- 正例：正文立即可读（回退字体），webfont 到位后字形切换、位置不变。
- 反例：字体加载期间给正文挂 `display: none`，字体请求超时的用户只看到一个空页。

## 证据与边界

> "hiding your content also means a visitor won’t see any text for a potentially long time" —— p.63

原书用的是「但要注意」（But use caution），不是禁止：它承认用 Web Font Loader 藏内容是可行做法，只是点明代价。现代浏览器里 `font-display: block` 那种短暂的隐藏也在原书讨论之外，不属于本条打击对象——本条针对的是「长到能被感知」的空白。
