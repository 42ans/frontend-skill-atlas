---
id: VDQI-15
type: technique
stance: suggestion
title: 线纹填充换成灰阶网点
summary: 交叉阴影在屏幕上会起摩尔纹，灰阶网点不会
domain: dataviz
scope: [web]
platform: any
detect: render
source_tier: book
evidence:
  - ref: the-visual-display-of-quantitative-information
    loc: "p.106 / Ch.5 Chartjunk"
    relation: quote
    note: 原书明确说法：交叉阴影应换成灰阶网点
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
交叉阴影填充应当换成灰阶网点填充。

## 为什么
斜线交叉在缩放与重采样时会互相干涉，产生摩尔纹与振颤，读者会看到一片跳动的图案而不是数据；灰阶网点是「密度」编码，缩放时只是变浅变深，不产生新的高频图案（p.106）。

## 体征
区域图用 `url(#diag-lines)` 之类的 SVG pattern 填充；图案在 1x 下还行，Retina 或缩放后出现条纹抖动；两三组斜线方向不同，交界处出现莫尔纹。

## 修复
把斜线 pattern 换成同色系不同明度的实色或密集网点；需要区分 3 组以上时，用灰阶阶梯而不是更多方向的线纹。SVG 里的 `<pattern>` 优先给点阵，别给交叉线。

## 正例反例
正例：三组区域用 20%、45%、70% 灰填充。
反例：三组区域用正斜线、反斜线、交叉线填充，缩放时整片在闪。

## 证据与边界
> "Cross-hatching should be replaced with tint screens of shades of gray." —— p.106

边界：原书说的替代是灰阶网点，不是「必须用灰」。屏幕上没法印网点，等价做法是实色/浅色填充或点阵 pattern。品牌要求必须用色时，用同一色相的明度阶梯，仍是「密度替代线纹」的思路。
