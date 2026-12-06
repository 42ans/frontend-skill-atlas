---
id: CLR-02
type: rule
stance: suggestion
title: 小屏更扛得住艳色
summary: 同样的强色小屏能承受，铺满大屏就变成压迫
domain: color
scope: [web]
platform: web
detect: judgment
source_tier: book
evidence:
  - ref: designing-interfaces
    loc: "p.488 / 小屏反而扛得住艳色"
    relation: quote
    note: 小屏幕比大屏幕更能承受高饱和的强色，移动端可以大胆用色
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言

同样的强色，小屏扛得住，铺满大屏就会变成压迫。

## 为什么

作者的理由是面积：强色在小屏上只占一小块，在大屏上却会铺满视野。面积一大，同一支颜色的压迫感就上来了。

## 体征

- 手机上看很精神的亮橙按钮，桌面端整块同色首屏看几分钟就累。
- 桌面端的大色块比标题更先抓住眼睛，内容退到后面。
- 同一套色板在移动端被夸好看，在宽屏上被说“太冲”。

## 修复

按断点分档：小屏保留原色相的强色，宽屏（如 ≥1024px）把同一色相的饱和度降下来，或把铺色面积收小、留给描边与浅底（应用值，非原书）。

## 正例反例

正例：移动端主按钮用饱和品牌色实心块，桌面端改成同色描边加浅底。
反例：桌面端首屏整幅铺高饱和品红，正文压在上面。

## 证据与边界

> "small screens can handle strong colors better than large screens can" —— p.488

边界：只说屏幕尺寸与饱和度的关系，没给断点或数值；实际还受内容密度与停留时长影响。
