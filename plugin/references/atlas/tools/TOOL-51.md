---
id: TOOL-51
type: tell
stance: suggestion
title: axe 只覆盖可机器判定的那部分
summary: 剩下的进 needs review，得人工复核，不是通过
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "axe-core@4.14.1"
snapshot: "2026-12-01"
evidence:
  - ref: axe-core-docs
    loc: "axe-core 文档 / axe.run / Results Object"
    relation: quote
    note: incomplete 装的是机器判不了过还是不过的节点
    clause: "axe.run > Results Object > incomplete"
    url: "https://github.com/dequelabs/axe-core/blob/v4.14.1/doc/API.md"
  - ref: axe-core-docs
    loc: "axe-core 文档 / API Notes"
    relation: quote
    note: 隐藏区域根本不在扫描范围里
    clause: "API Notes > hidden regions"
    url: "https://github.com/dequelabs/axe-core/blob/v4.14.1/doc/API.md"
  - ref: axe-core-docs
    loc: "axe-core 文档 / axe.run / Results Object / result arrays"
    relation: quote
    note: 这些结果是被中止、要再测的，不是通过
    clause: "axe.run > Results Object > incomplete"
    url: "https://github.com/dequelabs/axe-core/blob/v4.14.1/doc/API.md"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

别把 axe 全绿当无障碍验收：它只判可机器判定的那部分。结果里落在 `incomplete`（文档也叫 review items）的节点要人去看，未打开的菜单、模态框这类隐藏区域它根本不测。

## 为什么

结果对象把「判不了」单独放一档：`incomplete` 装的是「既不能判定通过、也不能判定失败」的节点，目的就是给人复核。文档还写了两条现实边界：一是 axe 不测隐藏区域，要测得先把它们激活或渲染出来再跑一遍；二是这一档可能因为规则能测的东西有限、或脚本出错而中止——中止不是通过。

规则表也把 issue type 标成 failure 与 needs review 两类：标了 needs review 的规则本来就不承诺全自动判定。所以「零 violations」只说明「机器能判的部分没抓到问题」，它不构成对键盘操作、焦点顺序、朗读体验的结论。

## 体征

把 axe 通过写进验收清单就收工；`incomplete` 从不查看；从来没人打开菜单、对话框、错误提示后再扫一次；设计评审里用「axe 0 violations」回应无障碍质疑；上线后第一次真人用键盘走一遍就撞墙。

## 修复

把扫描结果分三桶：`violations` 修，`incomplete` 派人工复核并记录结论，`inapplicable` 说明该规则在这个页面没有场景。人工那部分按 WCAG 成功准则走查（键盘可达、焦点顺序、名称与角色），并补一轮「把隐藏区域打开后再扫」的自动检测。

## 正例反例

正例：CI 断言 `violations`，PR 模板里留一栏「incomplete 人工复核结论」，写完才算完。

反例：CI 绿了就宣布「无障碍达标」，隐藏的对话框一次没扫过。

## 证据与边界

> "indicates which nodes could neither be determined to definitively pass or definitively fail" —— axe-core 文档 / axe.run / Results Object

> "Axe does not test hidden regions, such as inactive menus or modal windows." —— axe-core 文档 / API Notes

> "these results were aborted and require further testing" —— axe-core 文档 / axe.run / Results Object / result arrays

边界：这条不否定自动检测——机器可判的那部分正是最常犯、最便宜的错；它只否定「全绿等于达标」这个推论。`incomplete` 多也不等于问题多：同一个节点可能只是对比度依赖背景图，规则不敢下结论。人工走查的口径要写下来，否则「人看过」会变成另一种绿灯。
