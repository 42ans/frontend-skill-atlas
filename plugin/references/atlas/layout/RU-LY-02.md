---
id: RU-LY-02
type: technique
stance: suggestion
title: 突出不了就削弱竞争者
summary: 想突出某元素，先压掉跟它抢注意力的其他元素
domain: layout
scope: [web]
platform: any
detect: judgment
source_tier: book
evidence:
  - ref: refactoring-ui
    loc: "p.46 / Ch.2 Hierarchy is Everything"
    relation: quote
    note: 原书建议改去弱化与目标竞争的元素
  - ref: about-face-4
    loc: "p.443"
    relation: quote
    note: 压暗次要项比强化主要项更好
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
想要某个元素更被注意到时，可以改为削弱那些与它竞争注意力的元素。

## 为什么
原书给的因果是：这类元素往往已经没有任何可以再加的东西——不能更大、不能再亮，所以只能从周围下手（p.46）。同一个道理也被用到更大的区块上：侧栏跟主内容抢戏时，把侧栏的背景色去掉，让它直接坐在页面底色上（p.47）。

## 体征
主按钮已经用上最亮的品牌色，再想加强只能加阴影、发光或渐变；旁边五个次要操作却是同等强度的实心按钮；选中的导航项换成主色后仍不显眼，因为未选中项也是深色。

## 修复
把与目标同级的其他元素降一档：实心按钮改描边、深色文字改次要灰、未选中导航项改用更浅的字色；目标元素本身不动。降完只看谁最重，不再看谁被加了什么。

## 正例反例
正例：主操作用实心品牌色，其余三个操作用描边按钮，未选中导航项用次要灰。
反例：为了突出「保存」，给保存按钮加投影加渐变，其他按钮保持实心深色。

## 证据与边界
> "figure out how you can de- emphasize the elements that are competing with it" —— p.46
> "it’s often a good approach to “turn down” the less important one, rather than “turn up” the more important" —— p.443

（原书此处断行，引文按原样保留："de- emphasize" 中间的空格是排版换行的产物，不要「顺手」拼成 de-emphasize，拼了机器就核对不上原文。）前提是目标元素确实已无加强余地：如果它本身还偏小、偏弱，先加强它，再考虑压周围。原书举的例子是导航项与侧栏；对需要同时呈现的多主操作页面（如双主按钮的确认弹窗），削弱其中一方会改变操作语义，不适用。

另见 refactoring-ui p.39：次要文本改用柔和的颜色，不用极小字号，可读性代价更小。
