---
id: UNDO-11
type: rule
stance: constraint
title: 撤销栈至少容得下十来步
summary: 只能退三步的撤销等于没有
domain: component
scope: [web]
platform: any
severity: P2
detect: judgment
source_tier: book
evidence:
  - ref: designing-interfaces
    loc: "p.302 / Ch.6 Doing Things: Actions and Commands"
    relation: quote
    note: 撤销栈至少十到十二条才最有用
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
撤销栈至少能连续退回十到十二步，能更长更好。

## 为什么
DI 说栈要够长才最有用，并在脚注里给出另一头：Constantine 与 Lockwood 认为超过一打通常没必要，因为用户很少用得上更多层——它的结论是看自己的用户。栈太短时，一次误操作加几次调整就把它耗光了，撤销等于没有。

## 体征
连点五下撤销就到顶，第六下按钮变灰；或者做了十几步之后发现最早那步撤不掉，只能从保存的旧版本重来。

## 修复
把历史栈上限设到至少 10–12 条，超出时丢最旧的；历史项用逆操作还是快照按数据量选，但别为了省内存把上限压到 3–5。上限本身要能在界面上看见（「已到最早的撤销点」），否则用户以为还能再退。

## 正例反例
正例：连撤 12 步回到空白稿，第 13 步时明确提示「已到最早」。
反例：撤销只记最后 3 步，多按两下就灰了。

## 证据与边界
> "The stack should be at least 10 to 12 items long to be the most useful, and longer if you can manage it." —— p.302

边界：原文是 "should be...to be the most useful"，说的是「最有用」的门槛，不是法律；DI 自己把它限定在比导航与填表更复杂的编辑类界面。AF4 从另一头提醒：单级撤销（p.397）对许多应用已经够用、虽非最优——简单流程不必强行上长历史。栈越长撤销项越难命名，与 UNDO-07 相互牵制。
