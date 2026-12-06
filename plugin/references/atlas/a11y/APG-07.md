---
id: APG-07
type: rule
stance: constraint
title: 单选组整组只占一个 Tab 停靠点
summary: 每个单选都进 Tab 序列，选项一多就成了焦点陷阱
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Radio Group Pattern / Keyboard Interaction"
    relation: quote
    note: APG 把 Tab 与 Shift+Tab 的职责划在组这一层：进组、出组
    clause: "APG — Radio Group Pattern / Keyboard Interaction"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/radio-group/"
  - ref: wai-aria-apg
    loc: "Radio Group Pattern / Keyboard Interaction"
    relation: quote
    note: 焦点落在已选中的那个按钮上
    clause: "APG — Radio Group Pattern / Keyboard Interaction"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/radio-group/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

Tab 与 Shift+Tab 把焦点移进、移出整个单选组；组内已有选中项时，焦点落在那一项上。

## 为什么

APG 把 Tab 的职责划到组这一层：进组一次、出组一次，组内不再逐个停靠。落点也定点——已选中的那一项接住焦点，用户一进来就能从读屏播报里听出当前选的是哪个，而不是从第一项开始猜。

## 体征

- 组里八个选项，从上一个控件按 Tab 要按八次才出得去，中间每一句都得听完。
- 焦点进组后落在第一项，实际选中的是第五项，用户以为选中态丢了。
- 读屏连报八次「单选按钮，未选中」，没有一句说明这是同一组。

## 修复

用原生 `<input type="radio" name="…">`，一组一个 tab stop 与「焦点落在选中项」都由浏览器自带。自建 `role="radio"` 时自己做 roving tabindex：只给 `aria-checked="true"` 的那项 `tabindex="0"`，其余 `-1`，选中变化时同步挪。扫描器判法：数同一个 `radiogroup` 里 `tabindex="0"` 的 `role="radio"` 个数，多于 1 即判失败。

## 正例反例

正例：组内只有一个 `tabindex="0"`，且它始终是 `aria-checked="true"` 的那一项。
反例：每个 `role="radio"` 都写 `tabindex="0"`，Tab 逐个穿过全组。

## 证据与边界

> "<kbd>Tab</kbd> and <kbd>Shift</kbd> + <kbd>Tab</kbd>: Move focus into and out of the radio group." —— APG — Radio Group Pattern
> "If a radio button is checked, focus is set on the checked button." —— APG — Radio Group Pattern

边界：引文只覆盖焦点进出与落点，组内用什么键换选项由同节的另一条讲，本条不替它补。原生 radio 已满足这两句；自建 `role="radio"` 才需要自己维护 tabindex。另：焦点落在选中项不等于「选中项一定存在」——组里一个都没选时 APG 另有说法，本条不涉及。
