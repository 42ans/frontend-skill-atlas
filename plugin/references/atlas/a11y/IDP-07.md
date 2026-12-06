---
id: IDP-07
type: pattern
stance: constraint
title: 开合状态要写进标记
summary: 只改 CSS 类，读屏不知道菜单开了没有
domain: a11y
scope: [web]
platform: web
severity: P1
detect: judgment
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.173 / A Menu Button"
    relation: quote
    note: 功能元素的状态要进入可访问树才能被播报
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
功能性控件的状态要进入可访问树：菜单按钮的开合要能被读屏明确播报「收起 / 展开」，只切换视觉状态不够。

## 为什么
原书说，沟通功能元素的状态是让依赖可访问树的人能用界面的重要部分（p.173）；具体到菜单按钮，作者认为 `aria-expanded` 是这里的解法，因为它会让读屏明确念出 collapsed（false）与 expanded（true）。

## 体征
点开菜单后按钮只多了一个 `.open` 类，`aria-expanded` 不存在、或永远是 false；读屏用户按下去听不到任何状态变化，不知道菜单已经展开，也不知道再按一次是收起。视觉上一切正常，所以审稿时最容易被漏掉。

## 修复
在切换按钮上写 `aria-expanded`：初始 `aria-expanded="false"`，展开时改成 `"true"`，与菜单的实际可见状态同步更新（书里 p.173 的菜单按钮示例）。选中/展开的视觉样式可以继续用属性选择器挂上去，但不要拿 CSS 类替代状态属性。

## 正例反例
正例：`<button aria-expanded="true">菜单</button>`，菜单同时可见。
反例：`<button class="open">菜单</button>`，状态只活在样式表里。

## 证据与边界
> "Communicating the state of functional elements within web interfaces is an important part of making those interfaces inclusive of anyone using assistive technology" —— p.173
> "it prompts screen readers to explicitly announce “collapsed” (false) and “expanded” (true)" —— p.173

边界：作者的原话是 "I think aria-expanded is probably the solution here"（p.173）——选哪个属性是他的判断；「状态要能被辅助技术播报」才是他明确的主张。没有开合关系的地方不要套 aria-expanded。
