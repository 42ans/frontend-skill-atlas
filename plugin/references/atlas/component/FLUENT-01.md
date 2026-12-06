---
id: FLUENT-01
type: rule
stance: constraint
title: 分裂按钮的主操作不重复进菜单
summary: 主按钮已经是主操作，菜单里不要再列一遍
domain: component
scope: [web]
platform: fluent
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Button / Types / Split button"
    relation: quote
    note: 分裂按钮把附加动作收进菜单，主操作不重复
    clause: "Button / Types / Split button"
    url: "https://fluent2.microsoft.design/components/web/react/core/button/usage/"
modality_check: "原文 should not be repeated；断言「不要再把主操作列一遍」同强度，已核本条引文"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
分裂按钮的主操作就是按钮标签本身；菜单只放其余相关动作，不要再把主操作列一遍。

## 为什么
原文说主操作是按钮标签，附加动作收在菜单里。重复会让菜单里出现一个与主按钮同义的项，用户无法判断两者是否等价。

## 体征
「新建」按钮旁边展开菜单，第一项还是「新建」；或「发送」按钮的菜单里再出现「发送邮件」。

## 修复
删掉菜单里与主按钮同义的项，只保留不同的附加动作；如果某个动作确实需要两个入口，改用普通菜单按钮，不要用分裂按钮。

## 正例反例
正例：主按钮「新建」，菜单只列「新建文档」「新建表格」等其余动作。反例：主按钮「保存」，菜单第一项又是「保存」。

## 证据与边界
> "The dominant action should not be repeated in the menu." —— Button / Types / Split button

边界：只适用于 split button；menu button 本身不展示主操作，不适用。原文未说明重复的具体后果，上面按「同义项无法区分」解释。
