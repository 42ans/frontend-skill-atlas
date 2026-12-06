# 第一批：38 条原子（2026-11-13）

> 来源：`docs/research/refine-77.md` §2 判定为「写」的 38 条候选笔记。
> 素材只在 `extracts/*/notes/*.jsonl`（带逐字引文与页码）；**不许打开 `extracts/*/text/`、`sources/`、`vendor/`、任何 PDF/EPUB**。
> 格式合同：`atlas/_PILOT.md`。与本表冲突时以 `_PILOT.md` 为准；本表只决定「写哪条、写到哪个路径」。

## 0. 写手须知（每一条都算硬要求）

1. **一条原子只写一件事**，路径 `atlas/<domain>/<ID>.md`，UTF-8 无 BOM。
2. frontmatter 必填：`id / type / stance / title / summary / domain / scope / platform / detect / source_tier / evidence / review / status`。
   - `summary` ≤40 字（lint A10 会数）。
   - `severity` 只给 `constraint` 与 `tell`；`suggestion` 不写。
   - `source_tier: book`（本批全部来自书/规范）。
   - `review: unreviewed`、`status: draft`。
3. `evidence[].ref` 只能用这些 slug：`about-face-4`、`accessibility-for-everyone`、`designing-interfaces`、`inclusive-design-patterns`、`refactoring-ui`、`storytelling-with-data`、`the-icon-handbook`、`clreq`。
4. `loc` 写 `"p.N"`；笔记里有章节信息就写成 `"p.N / 小节名"`。**不要编小节名。**
5. 正文六个小节名固定：`## 断言`、`## 为什么`、`## 体征`、`## 修复`、`## 正例反例`、`## 证据与边界`。
6. 证据行格式硬约束：`> "verbatim English quote" —— p.N`（直角双引号、`——`、页号）。
   **引文逐字照抄笔记的 `quote` 字段**，不改标点、不改大小写。
7. **不许加戏**：断言只能是笔记 `claim` 的同义重述，不得扩大范围；原文带 `can/may/usually` 的，中文写「可以/通常」。
   正文里出现的数字，只能来自引文，或标「（应用值，非原书）」。
8. 整条 ≤800 tokens（lint A11 会数）。写不下的内容删掉，别删证据。
9. 写完自己跑：`node tools/lint-atlas.mjs`（只看你自己的 ID）、`node tools/verify-atoms.mjs`（引文对不上就按它给的原文片段改引文，不许猜）。
10. **不要**改 `README.md`、`HANDOFF.md`、`dist/`、`packs/`、`docs/`；不要跑 `build-atlas.mjs`（数字由主代理在批末统一刷新）。

## 1. 写手 A（20 条）：color / depth / icon / component / layout / a11y

> 路径一律 `atlas/<domain>/<ID>.md`（表里「目录」与「domain」两列相同，是给写手核对用的）。

| 行 | ID | 目录 | 来源 p. | 断言（笔记 claim 的简写） | domain | stance | type | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| #4 | `AF4-01` | component | about-face-4 p.510 | 被选中的对象必须清晰、醒目地被标示出来 | component | constraint | rule | 全库无「选择态」原子；P1 |
| #7 | `AF4-02` | component | about-face-4 p.647 | 输入框可用颜色或图标回显内容是否有效 | component | suggestion | technique | 原文是 could，断言留「可以」 |
| #11 | `A11Y-15` | color | accessibility-for-everyone p.20 | 红绿色盲分不清红绿棕橙，也易混淆蓝紫 | color | suggestion | principle | 选状态色时用 |
| #12 | `A11Y-16` | a11y | accessibility-for-everyone p.25 | 部分阅读障碍者需要自选文字/背景配色 | a11y | suggestion | pattern | **已裁定收**：`scope: [web, reading]` + `confidence: low` |
| #28 | `DI-01` | color | designing-interfaces p.312 | 单调文字逼人逐个读值，颜色先于意识 | color | suggestion | principle | 颜色编码的「为什么」 |
| #36 | `DI-02` | color | designing-interfaces p.517 | 强对比给张力，弱对比给舒缓 | color | suggestion | principle | 归「氛围」 |
| #39 | `DI-03` | color | designing-interfaces p.526 | 全屏/长时应用要降饱和、降对比、降纹理 | color | suggestion | principle | 与 CLR-02 成对 |
| #41 | `IDP-29` | a11y | inclusive-design-patterns p.59 | 行内链接不能只靠颜色区分 | a11y | constraint | rule | scanner 可判；P1 |
| #43 | `IDP-27` | color | inclusive-design-patterns p.210 | 链接与按钮共用一色，让该色即「可点」 | color | suggestion | rule | 也可视为 system |
| #45 | `IDP-28` | layout | inclusive-design-patterns p.179 | 移动视口导航排成单列 | layout | suggestion | rule | layout 缺移动端 |
| #46 | `RU-CL-09` | color | refactoring-ui p.176 | 亮色要手挑，不要用半透明白叠 | color | suggestion | technique | token 生成常见错法 |
| #47 | `RU-DP-05` | depth | refactoring-ui p.191 | 同色系里浅色显近、深色显远 | depth | suggestion | principle | depth 域最薄，原标 color |
| #48 | `RU-CL-10` | color | refactoring-ui p.230 | 背景与图案的对比要保持很低 | color | suggestion | rule | |
| #50 | `RU-CL-11` | color | refactoring-ui p.43 | 彩色底上靠让文字接近底色做层级 | color | suggestion | technique | 第二证据取 p.44 |
| #54 | `RU-CL-12` | color | refactoring-ui p.12 | 高保真阶段也先别引入颜色 | color | suggestion | principle | 第二证据取 p.13 |
| #58 | `RU-CL-13` | color | refactoring-ui p.155 | 改明暗的另一条路是转色相 | color | suggestion | technique | 与 RU-CL-01 配套 |
| #72 | `ICON-15` | color | the-icon-handbook p.45 | 图标边框用 20% 黑而不是浅灰 | color | suggestion | technique | 随底深浅自适应 |
| #75 | `ICON-17` | icon | the-icon-handbook p.87 | 图标内侧加很淡的白描边让边缘清楚 | icon | suggestion | technique | |
| #76 | `ICON-16` | color | the-icon-handbook p.88 | 渐变只到「几乎看不出」 | color | suggestion | rule | 与 RU-CL-08 成对 |
| #77 | `ICON-18` | icon | the-icon-handbook p.35 | 页面像圣诞树就先改单色图标 | icon | suggestion | tell | 体征清楚；P1 |

## 2. 写手 B（18 条）：dataviz / typography / space

| 行 | ID | 目录 | 来源 p. | 断言 | domain | stance | type | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| #30 | `DI-04` | dataviz | designing-interfaces p.325 | 总览视口框靠与底图对比，不必用红色 | dataviz | suggestion | rule | 总览＋细节模式 |
| #32 | `DI-05` | dataviz | designing-interfaces p.341 | 被刷选的数据在所有视图用同一视觉特征 | dataviz | suggestion | rule | 跨视图一致性 |
| #33 | `DI-06` | dataviz | designing-interfaces p.366 | 有序数值用两端点色，中间取色阶 | dataviz | suggestion | rule | **在正文引用 `DATA-04` 的边界**（同色相明度可承载数值），不要写「与 DATA-04 冲突」 |
| #59 | `DATA-25` | dataviz | storytelling-with-data p.169 | 图标题用深灰，纯黑留给强调 | dataviz | suggestion | rule | 与 #65 同一主张，互为第二证据 |
| #60 | `DATA-26` | dataviz | storytelling-with-data p.171 | 预测与实际不能画成同一条线 | dataviz | constraint | rule | P1 |
| #61 | `DATA-27` | dataviz | storytelling-with-data p.175 | 表达「缺口」用空心描边块 | dataviz | suggestion | technique | |
| #63 | `DATA-28` | dataviz | storytelling-with-data p.58 | 表格里用单色饱和度编码大小 | dataviz | suggestion | technique | 配图例（`DATA-13`）；引用 `DATA-04` 边界 |
| #64 | `DATA-29` | dataviz | storytelling-with-data p.128 | 强调一个点会压掉其他点，探索期不强调 | dataviz | suggestion | principle | 探索 vs 解释 |
| #65 | `DATA-30` | dataviz | storytelling-with-data p.133 | 底色用灰不用黑，黑留给最该跳出的 | dataviz | suggestion | rule | 与 `DATA-23` 成对 |
| #6 | `AF4-03` | space | about-face-4 p.594 | 目标够不够大，用 1:1 打印＋指纹走查来判 | space | suggestion | check | 是走查法，不是数值；不要并进 WCAG-01 |
| #34 | `DI-07` | space | designing-interfaces p.493 | 目标周围那圈空白也可以点 | space | suggestion | technique | 与 WCAG-01 互补 |
| #69 | `DATA-31` | space | storytelling-with-data p.102 | 留白把注意力推到非留白处 | space | suggestion | principle | 单指标页 |
| #14 | `CLREQ-17` | typography | clreq p.101 | 中西间距不在中文标点前后调整 | typography | constraint | rule | P1 |
| #15 | `CLREQ-18` | typography | clreq p.90 | 中西间距挤压下限是 1/8 汉字宽 | typography | constraint | rule | 补 CLREQ-10 的下限；P1 |
| #16 | `CLREQ-19` | typography | clreq p.91 | 拉伸从中西间距默认值起，同行等量 | typography | constraint | rule | 与 CLREQ-18 成对 |
| #20 | `CLREQ-20` | typography | clreq p.95 | 疏排（加字距）用于标题、图说、儿童读物 | typography | suggestion | rule | 补 RU-TY-06 |
| #21 | `CLREQ-21` | typography | clreq p.94 | 汉字排成行时字框紧贴，不加额外字距 | typography | constraint | rule | 防「给中文加 letter-spacing」 |
| #23 | `CLREQ-22` | typography | clreq p.22 | 不用全角 ASCII 存拉丁字母与数字 | typography | constraint | rule | scanner 可查；P2 |

## 3. 交付时必须回报（`send_message`）

1. 写了哪些 ID、各多少行。
2. `verify-atoms` 里属于你的条目是否全 `verified`；有 `mismatch` 的是哪条、怎么改的。
3. 哪几条你拿不准（引文是片段、或断言可能超出原文范围）——**主动说，不要藏**。
4. 你实际改了哪些文件（必须只在本表列出的路径内）。
