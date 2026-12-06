---
id: RWD-18
type: rule
stance: suggestion
title: 真机测试不可替代
summary: 缩窗口看不出真机的字号与触控
domain: layout
scope: []
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: responsive-web-design
    loc: "p.124 / Ch.4 Media Queries"
    relation: quote
    note: 要用真实设备看真实表现
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
要验证页面在某台设备上的真实表现，必须在那台设备上看——缩放浏览器窗口不能替代。

## 为什么
书的说法很直白：想看页面在某个设备上表现如何，没有任何替代品能胜过在真实设备上查看（p.124）。桌面缩窗口能测断点，测不出字号在真实观看距离下是否可读、触控目标是否够大、软键盘弹起后布局是否崩、以及设备的实际渲染差异。

## 体征
只在 DevTools 的设备模式里验过；上线后在真机上发现输入框被键盘遮住；字号在手机上明显偏小。

## 修复
按目标设备矩阵做真机抽查（至少各档一台），重点看：软键盘、滚动、触控目标、字体渲染；把真机检查列进发布清单。

## 正例反例
正例：发布前在真机上走一遍主流程，含表单聚焦。
反例：只在桌面浏览器里把窗口拉窄，就算「移动端已验证」。

## 证据与边界
> "If you want to test how your page is going to perform on a given device, there’s no substitute for viewing it on the actual device." —— p.124

边界：真机测试不替代自动化——回归靠脚本，真机负责「脚本量不到的感知与硬件差异」。
