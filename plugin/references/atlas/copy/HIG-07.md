---
id: HIG-07
type: rule
stance: suggestion
title: 开关的解释只写打开后会怎样
summary: 描述开启时的行为，关掉的情况让人自己推
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: apple-hig
    loc: "Writing / Best practices / Keep settings labels clear and simple"
    relation: quote
    note: 只描述开启时的行为，人能推断反面
    clause: "Writing > Best practices > Keep settings labels clear and simple"
    url: "https://developer.apple.com/design/Human-Interface-Guidelines/writing"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
开关型设置的说明只写「打开后会怎样」，不必再写「关掉后会怎样」；标签本身要尽量直白，不够清楚时才补一句解释。

## 为什么
规范说标签如果不够，就加一句解释——描述打开时的行为，人自己就能推断相反的情况，所以不必反着再说一遍。它还要引导人去找某个设置时直接给链接或按钮，而不是描述它在菜单的第几层。

## 体征
「开启后，计时器会在你洗手时启动。关闭后，计时器不会启动。」；「降低动效（默认关闭）：开启后动画会减少」这种绕口令；要改设置得看一段「点击右上角头像，再点设置……」的说明。

## 修复
标签写它实际做什么（洗手计时／自动播放视频），解释只留一句「开启后会在你洗手时开始计时」；把「关闭后……」整句删掉；要指路就给直达按钮或链接。

## 正例反例
正例：「自动备份：开启后，照片每天上传一次到云端。」配「备份设置」链接。
反例：「自动备份：开启后每天备份；关闭后不会备份，需要手动操作。」

## 证据与边界
> "Describe what it does when turned on, and people can infer the opposite." —— HIG / Writing

边界：只对二值开关成立。开关两侧不是简单的有／无（三选项「仅 Wi-Fi／始终／从不」，或关掉会触发别的后果）时，必须把每种状态都写出来，不能让人推断。
