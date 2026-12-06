---
id: GOVUK-02
type: rule
stance: suggestion
title: 按钮文字要预告后果
summary: 「保存并继续」和「继续」差的是会不会存下
domain: copy
scope: [web]
platform: any
context: zh
detect: judgment
source_tier: guideline
evidence:
  - ref: govuk-design-system
    loc: "Button / How it works"
    relation: quote
    note: 按钮文字描述它执行的动作
    clause: "Button > How it works"
    url: "https://design-system.service.gov.uk/components/button/"
review: unreviewed
status: draft
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->


## 断言
按钮文字不仅写动作，还要让人预知后果：这一下按完，填的东西存不存、下一步去哪，都要能从按钮上读出来。

## 为什么
GOV.UK 要求按钮文字描述它执行的动作，并给了一组按后果区分的写法：不保存信息时用「继续」，会保存时用「保存并继续」，能存下稍后再回来用「保存，稍后回来」。三类按钮，差别只在「东西还在不在」。

## 体征
表单底部只有一个「提交」；下一步按钮叫「确定」「OK」；流程走完按钮写「完成」，但数据其实没保存。

## 修复
把按钮文字换成「动词＋对象（＋后果）」：保存并继续／不保存，直接继续／提交申请／删除这条记录；同一流程内保持同一套动词，不要这一页「下一步」下一页「继续」。

## 正例反例
正例：「保存并继续」配次按钮「跳过，不保存」。
反例：主按钮「确定」，次按钮「取消」。

## 证据与边界
> "Write button text in sentence case, describing the action it performs." —— GOV.UK / Button

边界：引文里的 sentence case 是英文特有（英文用句首大写），中文无大小写，不适用；可跨语言搬的是「描述它执行的动作」。GOV.UK 另有一批按场景定死的词（开始／登录／退出），那是政府服务的约定，别当成普通产品的按钮名单。
