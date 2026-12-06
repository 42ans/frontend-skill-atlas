---
id: USWDS-09
type: rule
stance: constraint
title: 别替用户把焦点挪到下一格
summary: 自动跳格让改错变难，键盘用户被推着走
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: uswds
    loc: "Memorable date > Accessibility guidance > Don't auto-advance focus"
    relation: quote
    note: 自动跳格让键盘用户难以导航与改错
    clause: "Memorable date > Accessibility guidance > Don't auto-advance focus"
    url: "https://designsystem.digital.gov/components/memorable-date/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
不要用 JavaScript 在字段填满后自动把焦点移到下一格。

## 为什么
USWDS 说自动跳格让只用键盘的人难以导航和改正错误：焦点被往前推，想回去改一位就得反向 Tab，退格到空还会再被弹走。键盘操作因此变成与界面对抗。

## 体征
日期填完两位「日」光标立刻跳到「年」；用户按 Shift+Tab 回到「月」改选项，改完又自动被送出；手机上软键盘随焦点乱跳。

## 修复
删掉输入事件里对下一个字段的 `focus()` 调用，字段之间让用户自己按 Tab；需要提示格式就在标签或说明文字里写清楚，不要用跳格当引导。

## 正例反例
正例：日、月、年三格互不干扰，填完自己按 Tab。
反例：`if (value.length === 2) next.focus()`。

## 证据与边界
> "Do not use JavaScript to auto advance the focus from one field to the next." —— USWDS / Memorable date

边界：USWDS 在姓名、地址、日期几个模式里重复了同一条要求，指向的都是「按字段长度自动跳」。焦点被移到新出现的内容上（如展开的补充字段）是另一回事，不属本条。
