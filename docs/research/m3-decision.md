# M3 本地材料盘点与决定（2026-11-13）

结论：`vendor/material-components__material-web` 里**没有** M3 设计指南正文，本轮不新增 M3 原子（M3-15…M3-30 不占号）。现有 14 条原样保留。

## 1. 盘点结果

由 reader 子代理只读 `vendor/material-components__material-web` 的 `docs/` 与根目录（未读 `extracts/`、`sources/`）。该仓是 **web component 实现 + 每组件 API 文档**（Apache-2.0），`INFO.md` 自述为 material-components/material-web 源码快照。

| 位置 | 内容 | 行数（代表） |
| --- | --- | --- |
| `docs/components/*.md`（20 篇） | 多数为 Types / Interactive Demo / Usage / Accessibility / Theming 五段；elevation、divider、icon、focus-ring 是较短的同构页 | button 844、text-field 650、menu 643、chip 628、icon-button 604、fab 522、tabs 442、list 440、progress 414、select 383…elevation 125 |
| `docs/theming/{color,shape,typography,README}.md` | 主题令牌与变量名（`--md-sys-color-*`），讲怎么接 token，不讲怎么选色 | 99 / 57 / 174 / 138 |
| 根目录 | README 86、INFO 20、CHANGELOG（161KB）、配置与 TS 入口 | — |

reader 判定：全仓**没有**颜色系统与色调板生成、elevation 与阴影指南、组件状态规范、布局与断点的正文——这四类恰好是 atlas 缺的（depth 6 条、layout 23 条）。

## 2. 为什么不足以再立设计类条目

- **能引的只有 Usage 段，且已基本采完。** 现有 14 条的 loc 落在 Buttons / FAB / Icon button / Chips / Ripple / Elevation / Dialog / Tabs / Text field / Divider 的 Usage 段；引文可被 `verify-atoms.mjs` 逐字核对（本轮基线 409/409 verified）。
- **未采的 8 篇 Usage 几乎全是 API 文。** 另派一次 reader 逐篇核 menu / select / slider / switch / checkbox / radio / list / progress：4 篇（menu、switch、checkbox、list）的 Usage 只有锚点模式、slot 放置、属性机制与状态变体罗列，无「何时选它」判据；4 篇各有一句可引，但都是用途定义或无障碍技术细节。
- **硬写就得自造引文。** 四类缺口的指南正文不在仓内，断言找不到逐字支撑——这违反引文铁律，比少一条严重。
- **许可边界。** Apache-2.0 覆盖代码与 API 文档；`upstream-licenses.md` §material3 已判「仅可引用」，仓内也没有指南正文可引。

## 3. 四个候选为什么弃（判过，不是漏）

| 候选 | 出处（readers 给的行号） | 弃因 |
| --- | --- | --- |
| radio 组不要包在 `<label>` 里 | radio.md:97 | DOM 技术限制，不是设计判据；组语义已由 `APG-07`（整组一个 Tab 停靠点）与 `IDP-19`（fieldset/legend）覆盖 |
| 进度指示分确定/不确定 | progress.md:71 | 只给两个名词；何时用哪个已由 `FLUENT-14`（按等待时长分层）与 `FLUENT-16`（不确定别中途硬切）讲透 |
| slider 用于主观区间 | slider.md:74 | 用途定义，无判据；有界控件的选择已由 `FORM-04` / `FORM-05` / `FORM-06` 覆盖 |
| select 从固定列表取值 | select.md:47 | 用途定义；选择控件的分工见 `M3-05` 与 `USWDS-07` |

## 4. 现有 14 条怎么办

- **不动、也不升格。** 引文可核对，条目本身站得住；但按 `review-queue.md` 的判定它们仍是「半成品来源（设计指引未读到）+ 单条证据」，故保持 `review: unreviewed` / `status: draft`，**不得标 stable**。
- **不批量补第二条证据。** 仓内没有第二处能支撑同一断言的原句；补不出来却硬标，等于把问题藏起来。
- **不合并。** M3-10 / M3-11 与 `RU-DP-03`–`05`、M3-06 与 `RU-CL-03` 主题重叠，但属不同来源对同一问题的说法，按 `refine-77.md` 的做法保留并记 conflicts，不合并成一条。

## 5. 这一版明确写「不做」

- **决定**：M3 覆盖面本版写死为现有 14 条；M3-15…M3-30 留空，不占号，也不拿来凑数。
- **重开条件**（任一条即可推翻本文件）：拿到 m3.material.io 渲染后的正文快照（非 JS 骨架）、官方 PDF 或规范文本入库、或有人工整理的逐字引文清单并落进 `vendor/`。
- **登记收口**：`debt-register.md` §3 第 41 行的 M3 行改为指向本文件；`ROADMAP.md` 第 110 行「Material 3 与 Fluent 2 二选一」至此有答案（不做）。
- **复算命令**（本轮未执行，留给下一轮或人）：
  `Select-String -Path vendor\material-components__material-web\docs\**\*.md -Pattern 'tonal|palette|breakpoint|state layer|layout grid' -List`

边界：盘点覆盖 `docs/` 全部 md 与根目录 md；未逐行通读 20 篇组件页的 API 段，只核了 8 篇的 Usage 段与既有 14 条的 loc 归属。本文件只下「不做」的判断，不代表 M3 的设计问题不重要——缺的是本机能引的原文。
