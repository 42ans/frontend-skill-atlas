---
id: IDP-20
type: rule
stance: constraint
title: 菜单要紧跟在按钮后面
summary: 菜单放在页面末尾，展开后焦点还得满页去找
domain: component
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: book
evidence:
  - ref: inclusive-design-patterns
    loc: "p.171 / A Menu Button"
    relation: quote
    note: 菜单紧跟按钮，展开后第一项就是下一个可聚焦元素
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
被展开的菜单应当在源码顺序中紧接在切换按钮之后。

## 为什么
原书说这样菜单展开后，第一个菜单项就是紧接着的下一个可聚焦元素（p.171）。如果菜单在 DOM 里离按钮很远，键盘用户打开后要重新满页找它；而替代方案 aria-controls 只在 JAWS 里暴露、实现不完整，作者说应当避免（p.171）。

## 体征
按钮在页眉，菜单在页面末尾的 `<div>` 里；点开后按 Tab，焦点跑到页眉后面的其他链接而不是菜单第一项；读屏用户不知道菜单已经打开，也不知道它在哪儿。

## 修复
把菜单的 DOM 放在按钮之后（同一父级或紧邻兄弟），用 `hidden` 控制开合（p.171）。不要用 aria-controls 把相隔很远的两个元素硬连起来；确实需要把用户送到远处的菜单时，书里建议用链接（p.171）。

## 正例反例
正例：`<button aria-expanded="false">菜单</button><ul hidden>…</ul>`。
反例：按钮在 header，菜单挂在 body 末尾，靠脚本搬焦点。

## 证据与边界
> "The menu is placed directly after the <button> in the source order" —— p.171

边界：原书说设计或组织上做不到时可以用 aria-controls，但仍「should be avoided」（p.171）。这条管的是源码位置，不是视觉位置——视觉上菜单可以用 CSS 定位到别处。
