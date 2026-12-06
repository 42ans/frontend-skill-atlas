---
id: USWDS-08
type: rule
stance: constraint
title: 出错时把错误写进页面标题
summary: 读屏先念 title，标题不改等于没报错
domain: a11y
scope: [web]
platform: web
severity: P1
detect: render
source_tier: guideline
evidence:
  - ref: uswds
    loc: "Form > Identifying required fields > Let users know if there is an error"
    relation: quote
    note: 页面 title 里也要带错误通知
    clause: "Form > Identifying required fields > Let users know if there is an error"
    url: "https://designsystem.digital.gov/components/form/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
提交失败时，除了页内错误汇总，还要把「出错」这件事写进页面的 `<title>`。

## 为什么
USWDS 要求把错误通知同时放进 `title` 元素，因为读屏用户往往先听到页面标题。页面回滚到同一地址、内容变了而标题没变，用户就无法从最先听到的那句判断提交是否成功。

## 体征
提交后 URL 没变、页内多了红色错误框，浏览器标签写的还是「护照申请 | 某局」；读屏重载后第一句仍是这个标题，用户以为页面没反应。

## 修复
错误态下把 `title` 改成「错误：护照申请」这类前缀式标题，并随错误数更新；成功或正常状态恢复原标题。页内错误汇总与标题在同一处状态里一起改，不要分两处写。

## 正例反例
正例：`<title>错误：护照申请</title>`，页内顶部同时出现错误汇总。
反例：页内报错，`title` 保持「护照申请」，读屏用户不知道提交失败了。

## 证据与边界
> "include an error notification in the page title (`title` element) for screen readers" —— USWDS / Form

边界：USWDS 把这条放在「必填项没填」的语境里，但要求本身是「有错就让标题带上它」，不限错误类型。单页应用如果靠路由切换标题，要确认错误态也走同一套标题逻辑。
可检测性：需真渲染——错误态由 JS 产生，`render-check 脚本` 在页面进入错误态后读 `<title>`。
