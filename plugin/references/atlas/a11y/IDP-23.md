---
id: IDP-23
type: rule
stance: constraint
title: 界面文字不要烙进图片
summary: 按钮文字做进背景图，翻译不了也念不出
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.18 / Introduction"
    relation: quote
    note: 文字在背景图里属于表现层，辅助技术拿不到
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
按钮、标题这类界面文字应当是真实文本，不要烘焙进背景图或其他图片里。

## 为什么
原书说文字在背景图里属于 CSS 的表现层，辅助技术拿不到；也正因如此，那个按钮无法翻译成其他语言，把国际受众排除在外（p.18）。同一个问题有两种后果：读屏念不出，换语言换不掉。

## 体征
按钮是一张画着「Start」的图，或背景图里带标题：读屏念不出这几个字，只念「按钮」；切到其他语言时图片里的字原样不动；用户放大字体，图里的字不跟着变大，只变模糊。

## 修复
把文字写成 HTML 文本节点，图片和背景只承担图形；需要的渐变、纹理用 CSS 实现，或把真实文字叠在背景图之上，而不是画进图里。图形字标这类确实无法替代的，按图片处理并给 alt。

## 正例反例
正例：`<button type="button">开始</button>`，背景由 CSS 提供。
反例：`<button style="background-image: url(start.png)"></button>`，图里写着 Start。

## 证据与边界
> "Since the button’s label of “Start” is in a background image as part of CSS’s presentation layer, this too is unavailable to assistive technologies." —— p.18
> "It’s also why the button is untranslatable into different languages, making it exclude international audiences." —— p.18

边界：原书举的是按钮的例子（p.18），同样的道理适用于任何承载信息的文字。纯装饰性的字母图形（品牌字标、艺术字）不属于「界面文字」，但既然它承载信息，就该按图片给 alt，而不是当作文本。
