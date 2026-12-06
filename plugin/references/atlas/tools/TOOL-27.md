---
id: TOOL-27
type: rule
stance: constraint
severity: P2
title: 定位器优先用用户可见属性
summary: role / label 挂的是契约；CSS 层级挂的是当时的实现
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "@playwright/test@1.55.0"
snapshot: "2026-12-01"
modality_check: "原文是 we recommend prioritizing（推荐），断言写成「优先用」是对它的直译，不是把「不需要」写成「禁止」；2026-12-01 对 Playwright Best Practices > Use locators 核过"
evidence:
  - ref: playwright-docs
    loc: "Playwright 文档 / Best Practices > Use locators"
    relation: quote
    note: 文档给的理由是「抗改动」，不是偏好
    clause: "Best Practices > Use locators"
    url: "https://playwright.dev/docs/best-practices"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

定位元素优先用 role、label 这类对用户可见的属性，不要用 `.card > div:nth-child(2)` 这种 CSS 层级。

## 为什么

文档在「Use locators」里给的理由很直接：为了让测试更抗改，应当优先用面向用户的属性与显式契约。CSS 层级描述的是「当时的 DOM 长什么样」——改一次布局、包一层 div，测试就红，而用户根本看不出变化。

## 体征

选择器里出现 `div:nth-child`、`>` 链、`[data-testid="a"] > span`；改了样式类名后测试批量失败，产品其实没坏；同一个按钮在不同页用三种选择器抓。

## 修复

用 `getByRole('button', { name: '保存' })`、`getByLabel('邮箱')`；确需测试钩子时加语义化的 `data-testid` 并只在该元素上用它，不要靠层级。

## 正例反例

正例：`page.getByRole('button', { name: '保存' }).click()`。
反例：`page.locator('.toolbar > div:nth-child(2) button').click()`。

## 证据与边界

> "To make tests resilient, we recommend prioritizing user-facing attributes and explicit contracts." —— Best Practices > Use locators

边界：`getByRole` 依赖可访问角色与名称——这正好把无障碍做实了；如果元素没有可访问名称，先修无障疛而不是退回 CSS 选择器。没有语义可抓的纯展示元素（画布、图标）才用 testid。
