---
id: FORM-15
type: rule
stance: constraint
title: 拒绝了就要说，还要说为什么
summary: 静默吞掉按键，用户以为键盘坏了
domain: copy
scope: [web]
platform: any
severity: P1
detect: render
source_tier: book
evidence:
  - ref: about-face-4
    loc: "p.647 / Ch.21 Design Details: Controls and Dialogs"
    relation: quote
    note: 主动拒绝按键必须告知，并说明原因
modality_check: "原文 must tell … / should tell why 两句；断言「必须 / 应当」逐句对应，已核本条引文"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
主动校验的控件拒绝一次按键时，必须告诉用户已经拒绝，并且应当说明拒绝的原因。

## 为什么
原书说如果不解释，用户会以为拒绝是随意的、或者是键盘坏了；给出原因，用户才知道应用要什么，也才有机会改成合法输入。

## 体征
在只收数字的字段里按字母，屏幕毫无反应，光标不动、没有任何文字；用户反复按几次，最后换了个键盘。

## 修复
拒绝时在字段旁给一行即时说明（「此处只能输入数字」），把被拒的字符说清楚；配合 `aria-live="polite"` 让读屏也能听到。不要只把边框闪一下红色。

## 正例反例
正例：按字母时字段下方出现「此处只能填数字」。
反例：按字母无反应，也没有任何文字说明。

## 证据与边界
> "it must tell the user it has done so. It also should tell the user why the rejection occurred" —— p.647

边界：只适用于主动校验（逐键拒绝）的控件；被动校验（失焦或停顿后判定）不会吞按键，对应的是字段旁的错误说明。密码等安全输入原书明确说不能严格照搬可用性考虑（p.646），提示语要避免泄露规则细节。
