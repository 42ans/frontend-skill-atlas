---
id: UNDO-06
type: principle
stance: suggestion
title: 撤销按用户的说法建模，不按实现
summary: 撤销的单元与名字照用户理解，不照代码
domain: component
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: about-face-4
    loc: "p.394 / Ch.15 Preventing Errors and Informing Decisions"
    relation: quote
    note: 撤销最不该照实现建模，应照用户心智模型
  - ref: designing-interfaces
    loc: "p.301 / Ch.6 Doing Things: Actions and Commands"
    relation: quote
    note: 可撤销操作按用户的理解定义与命名
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
撤销功能最不该照实现方式建模，而应照用户理解的「我刚做了什么」来切分单元、起名字。

## 为什么
AF4 说计算机不犯错、撤销只为人类存在，所以它和其它功能不同，必须贴着用户的心智模型而不是实现模型；DI 把这条落到操作粒度上：按用户的说法定义与命名，撤销一段文字应以词为单位，而不是一个字母一个字母地退。

## 体征
撤销退掉的是用户没看见的内部步骤——自动重排、自动保存、联动格式化各占一格；菜单永远写「撤销」或「撤销 操作 3」，连按两下才发现退错了地方。末尾再打一个字，撤销只退那一个字，前面整段没动。

## 修复
把一个用户动作合并成一条历史：连续输入按停顿或焦点变化聚成一段，一次批量修改聚成一条；撤销单位至少到「词 / 一次操作」；菜单文案写成「撤销 + 动词 + 对象」（「撤销 删除 附件」），标题里带上对象名。

## 正例反例
正例：撤销菜单写「撤销 删除 3 段」，一次退掉整段删除。
反例：菜单只写「撤销」，连按两次退掉的是两行格式。

## 证据与边界
> "of all the facilities in an app, Undo should be modeled the least like its construction methods" —— p.394
> "define and name them in terms of how the user thinks about the operations, not how the computer thinks about them" —— p.301

边界：刚做完就发现的单步撤销，实现与心智的偏差几乎不可见；这条主要针对有多步历史的复杂界面（DI 的 Use when 明写「比导航与填表更复杂的交互式界面」）。中文输入法与富文本里「词」的边界本身就模糊，DI 的按词分段是举例，不是唯一合法的粒度。
