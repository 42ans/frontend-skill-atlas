---
id: TOOL-45
type: rule
stance: constraint
severity: P2
title: 工作区内部依赖用 `workspace:` 协议
summary: 内部包写 `workspace:*`，pnpm 只认工作区里的那份
domain: tools
scope: [web]
platform: web
detect: judgment
source_tier: guideline
framework: "pnpm@10"
snapshot: "2026-12-01"
evidence:
  - ref: pnpm-docs
    loc: "pnpm 文档 / Workspace protocol (workspace:)"
    relation: quote
    note: 协议的硬保证：只解析到工作区里的包
    clause: "Workspace protocol (workspace:)"
    url: "https://pnpm.io/workspaces#workspace-protocol-workspace"
  - ref: pnpm-docs
    loc: "pnpm 文档 / Workspace protocol (workspace:)"
    relation: quote
    note: 同一节结尾：依赖本地包仍然不影响发布
    clause: "Workspace protocol (workspace:)"
    url: "https://pnpm.io/workspaces#workspace-protocol-workspace"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

工作区里互相依赖的包，依赖值写 `workspace:` 协议（`"@acme/ui": "workspace:*"`），而不是交给注册表解析的版本范围。

## 为什么

文档先讲了协议要解决什么：靠版本范围匹配来 link 本地包，会出现「装上的是注册表那份还是本地那份」的不确定性；换成 `workspace:` 之后，pnpm 拒绝解析到工作区包以外的任何东西——本地没有对得上的包，安装就失败，而不是悄悄去 registry 拿一个。同一节结尾还给了另一半保证：这么写不妨碍发布，打包时协议会被替换掉，消费者拿到的仍是普通依赖，不需要中间的发布步骤。

## 体征

子包 `package.json` 里写 `"@acme/ui": "^1.2.0"`，而 `@acme/ui` 就在同一个工作区的 `packages/ui` 下；改完 `ui` 的代码，另一个包里跑起来还是旧行为——装的是注册表上那个版本。发布前才发现某个包依赖着自己还没发出去的内部包。

## 修复

把工作区内部的依赖改成 `"workspace:*"`；要别名时写 `"bar": "workspace:foo@*"`。发布时协议会被替换成目标包的实际版本，不用手工改回去。写死具体版本也能跑，但版本对不上时安装会失败——这是文档设计的失败方式，不是 bug。

## 正例反例

正例：`"dependencies": { "@acme/ui": "workspace:*" }`，`ui` 怎么改，另一个包下一次安装就跟上。
反例：`"@acme/ui": "^1.2.0"`——工作区里明明有 `ui`，解析却按版本范围走，拿到哪份取决于设置。

## 证据与边界

> "When this protocol is used, pnpm will refuse to resolve to anything other than a local workspace package." —— pnpm 文档 / Workspace protocol (workspace:)
> "This feature allows you to depend on your local workspace packages while still being able to publish the resulting packages to the remote registry without needing intermediary publish steps" —— pnpm 文档 / Workspace protocol (workspace:)

边界：这条管的是「包之间怎么声明依赖」，不管版本号该怎么升——发布时 `workspace:*` 换成什么，取决于目标包当时的版本。工作区以外的依赖照常写范围；把 `workspace:` 指到工作区里不存在的包上，安装直接失败（文档示例给的就是这个结果）。
