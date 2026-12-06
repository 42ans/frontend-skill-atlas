---
id: APG-14
type: rule
stance: constraint
title: 树的上下方向键只移焦点不展开
summary: 焦点一走就展开，整棵树自己长出来
domain: a11y
scope: [web]
platform: web
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Tree View Pattern / Keyboard Interaction"
    relation: quote
    note: Down Arrow 只把焦点移到下一个可聚焦节点，不开合节点
    clause: "APG — Tree View Pattern / Keyboard Interaction"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/treeview/"
  - ref: wai-aria-apg
    loc: "Tree View Pattern / Keyboard Interaction"
    relation: quote
    note: Up Arrow 同样只移焦点，不顺带开合
    clause: "APG — Tree View Pattern / Keyboard Interaction"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/treeview/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

树的上下方向键只把焦点移到相邻的可聚焦节点，移动焦点本身不展开、也不收起任何节点。

## 为什么

引文把「移焦点」和「开合节点」明确切开：移动不许顺带改结构。这两件事一旦绑在一起，用户没法安全地走过一棵大树——每经过一个折叠节点，它下面的子树就被打开，树越走越长，回头还要逐层收起。移动应该是可撤销的、无副作用的动作。

## 体征

- 按 Down 经过折叠节点时它自动展开，一路按下去整棵树全开。
- 按 Up 回退时子节点仍然开着，焦点回溯要多按好几次。
- 读屏在移焦点时连续播报「已展开」，用户以为自己在开合树。

## 修复

上下键只改当前焦点索引（roving tabindex 或 `aria-activedescendant`），不碰 `aria-expanded`。检查 `focusin` / `focus` 处理函数里有没有顺手写展开逻辑，有就删掉。开合由另外的键或 Enter 承担，本条不规定是哪个键。状态同步：`aria-expanded` 只在真正开合时改。

## 正例反例

正例：`ArrowDown` 只 `focus()` 下一个节点，节点仍保持 `aria-expanded="false"`。
反例：节点上绑 `onFocus={() => setExpanded(true)}`，焦点每到一条就展开一条。

## 证据与边界

> "<kbd>Down Arrow</kbd>: Moves focus to the next node that is focusable without opening or closing a node." —— APG — Tree View Pattern
> "<kbd>Up Arrow</kbd>: Moves focus to the previous node that is focusable without opening or closing a node." —— APG — Tree View Pattern

边界：引文管的是上下键，左右键「展开 / 收起」的规则在同节另一条里，本条不替它立论；「下一个可聚焦节点」在折叠的子节点上怎么算（是否跳过不可见节点）也由那条和实现共同决定，本条只否掉「移动时开合」。
