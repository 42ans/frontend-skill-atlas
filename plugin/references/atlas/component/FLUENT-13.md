---
id: FLUENT-13
type: rule
stance: constraint
title: 面包屑是层级，不是足迹
summary: 显示站点结构，不显示这次怎么走过来的
domain: component
scope: [web]
platform: fluent
severity: P2
detect: judgment
source_tier: guideline
evidence:
  - ref: fluent2
    loc: "Breadcrumb / Content / Show hierarchy, not history"
    relation: quote
    note: 面包屑要显示稳定层级，不是会话路径
    clause: "Breadcrumb / Content / Show hierarchy, not history"
    url: "https://fluent2.microsoft.design/components/web/react/core/breadcrumb/usage/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
面包屑显示站点的层级结构，不显示本次会话的浏览历史；同一页面只呈现最明显、最常用的那条上级路径。

## 为什么
原文说会话路径会因人而异，不能当作稳定结构；同一页有多个入口时，应选最明显、最常见的那条。

## 体征
从搜索结果直接进详情页，面包屑显示「首页 > 搜索 > 结果 > 详情」，而不是该内容所属的分类路径。

## 修复
按信息架构生成固定父级链；访问历史留给浏览器或「最近访问」，不要放进面包屑。

## 正例反例
正例：从搜索进入后，面包屑仍是「首页 > 项目 > 文档」。反例：面包屑跟着点击顺序变成「首页 > 搜索结果 > 文档」。

## 证据与边界
> "Show the hierarchical structure of a site, not the history of pages traversed in a particular session, which may vary." —— Breadcrumb / Content / Show hierarchy, not history

边界：文件路径型可用纯文本非交互路径；GOV.UK 也反对用面包屑表示线性流程进度，二者一致。
