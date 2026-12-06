---
id: APG-02
type: rule
stance: constraint
title: 模态对话框按 Esc 必须能关
summary: Esc 关不掉，键盘用户只能去找鼠标
domain: a11y
scope: [web]
platform: web
severity: P1
detect: scanner
source_tier: guideline
evidence:
  - ref: wai-aria-apg
    loc: "Dialog (Modal) Pattern / Keyboard Interaction / Escape"
    relation: quote
    note: APG 在 Keyboard Interaction 的 Escape 条写明关闭对话框
    clause: "APG — Dialog (Modal) Pattern"
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
模态对话框打开时，按 Escape 键必须能关闭它。

## 为什么
APG 把 Escape 列为对话框的键盘交互项：它是键盘用户不依赖鼠标、也不必先找到关闭按钮就能退出的路径。

## 体征
- 按 Esc 毫无反应，用户只能去画面角落找那个小 ×。
- 焦点在对话框内的输入框时 Esc 被组件吞掉，对话框关不掉。
- 关闭按钮没有可访问名称，用户连替代出口都找不到。

## 修复
在对话框容器上监听 `keydown`，`event.key === "Escape"` 时执行关闭逻辑；若对话框内还有临时浮层（下拉、日期选择），先关浮层，再按一次才关对话框。监听器随对话框卸载而移除，避免关闭后仍拦截 Esc。

## 正例反例
正例：`onKeyDown={(e) => { if (e.key === "Escape") close(); }}`，关闭后焦点归还触发元素。
反例：只在遮罩上绑 `click` 关闭，键盘用户没有任何退出路径。

## 证据与边界
> "<kbd>Escape</kbd>: Closes the dialog." —— APG — Dialog (Modal) Pattern

边界：原生 `<dialog>` 默认已响应 Esc（触发 `cancel` 事件），自己再绑监听时不要重复关两次；若业务要求 Esc 先弹「未保存」确认，确认框本身也要能用 Esc 关闭。
