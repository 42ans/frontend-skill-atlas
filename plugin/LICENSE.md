# 许可与使用边界

本仓库（**LLM 前端技能图鉴**，仓库名与包名仍是 `Frontend Skill Atlas for LLM` / `dsh-skill-frontend-atlas`）里装的是两种东西：**可执行的代码**，和**人写的知识条目**。它们分别授权，不要混用。

本文是两份许可正文的说明书：代码见 [`LICENSE`](LICENSE)（**GPL-3.0-or-later**），内容见 [`LICENSE-CONTENT`](LICENSE-CONTENT)（**CC-BY-SA-4.0**）。两份都允许**分支用同一许可的更高版本分发**，条款依据见 [§1.2](#12-许可证版本与或更高版本)。引文与第三方素材另有约束，见 [`NOTICE`](NOTICE)；品牌资产见 [§8](#8-品牌42ans-workshop)。

## 1. 切分表（仓库）

| 路径 | 是什么 | 许可 |
| --- | --- | --- |
| `tools/`、根 `package.json` | 生成、校验、扫描脚本（只在仓库里跑） | **GPL-3.0-or-later** |
| `core/` | 知识服务本体：载入、选择、目录表、brief / lookup / check（纯 Node，与宿主无关） | **GPL-3.0-or-later** |
| `adapters/dsh/` | DSH 适配层：技能提供者、三个工具、插件元数据 | **GPL-3.0-or-later** |
| `plugin/lib/`、`plugin/scripts/` | 上面两者的打包副本（`core/` 逐字节复制） | **GPL-3.0-or-later** |
| `modules/` | 模块与来源登记（模块 → 域、来源 → 标题与档位） | **CC-BY-SA-4.0** |
| `atlas/`、`packs/`、`skills/`、`cases/`、`dist/` | 知识条目、手写包、技能与目录表、案例、生成产物 | **CC-BY-SA-4.0** |
| `plugin/skills/`、`plugin/references/` | 同上，打包后的副本 | **CC-BY-SA-4.0** |
| `eval/` | 扫描器的正例/反例夹具 | **CC-BY-SA-4.0** |
| `README.md`、`NOTICE`、`docs/`、`market/` | 项目文档、插件索引与市场图标（图标含 42ANS 标识，按 §8 处理） | **CC-BY-SA-4.0** |
| `assets/brand/` | 42ANS WORKSHOP 的名称与标识（`logo-*.svg`） | **不在上述两档内**，品牌资产，见 [§8](#8-品牌42ans-workshop) |
| `sources/`、`extracts/`、`vendor/`、`research/` | 原文、抽取文本、第三方仓的本地副本 | **不授予任何许可**，各自版权人保留 |

`sources/`、`extracts/`、`vendor/`、`research/` 只供本地研究，**永不进入发布物**。发布白名单由维护者的 `tools/license-check.mjs` 检查（不随包分发）。

### 1.1 发布包（npm tarball）里只有这些路径

装到宿主里之后，看到的不是仓库，而是 `plugin/` 打包出来的这一份。它的许可切分如下（与上表同一套规则，只是路径换了）：

| 包内路径 | 是什么 | 许可 |
| --- | --- | --- |
| `lib/`、`scripts/`、`package.json`、`cordis.patch.yml`、`icon.svg` | 知识服务（`lib/core/` 是 `core/` 的逐字节副本）、零依赖扫描器、包元数据 | **GPL-3.0-or-later** |
| `lib/client.js` | 设置页（浏览器那一半） | **GPL-3.0-or-later** |
| `skills/`、`references/` | 10 个技能（1 个启动 + 9 个模块导览）与它们的目录表、729 条原子原文、体征汇总、机器索引 | **CC-BY-SA-4.0** |
| `locale/` | 插件列表里的标题与简介文案 | **CC-BY-SA-4.0** |
| `README.md`、`LICENSE.md`、`NOTICE` | 包的说明与许可 | **CC-BY-SA-4.0** |
| `assets/brand/` | 42ANS WORKSHOP 名称与标识 | **不在上述两档内**（品牌资产，见 [§8](#8-品牌42ans-workshop)） |

`LICENSE`（GPL-3.0 正文）与 `LICENSE-CONTENT`（CC-BY-SA-4.0 正文）原样随包分发，不改一字。

<a id="12-许可证版本与或更高版本"></a>
### 1.2 许可证版本与「或更高版本」

两份许可都提供「落后一版也能用」的出口，但**依据不同**，别把两者说成同一种条款：

| | 代码 | 内容 |
| --- | --- | --- |
| 采用的版本 | GPL **v3**（2007-06-29 发布；截至最后一次发布检查仍是现行最新版本） | CC-BY-SA **4.0**（2013-11-25 发布；现行最新版本） |
| 分支能否用更高版本分发 | **能**，靠的是本库采用的 "or later" 表述：`GPL-3.0-or-later` 允许后续每个使用者再许可为 GPL v4、v5……（若它们出现） | **能，但限于改编版**：CC-BY-SA-4.0 §2(a)(5)(B) 允许把**改编版**按 "a later version of the Public License with the same License Elements" 分发；§3(a) 要求**逐字副本**仍按本版本分发。本库的分支几乎必然是改编版，所以你要的出口是有的 |
| 我们额外加了什么 | 没有额外许可。`or later` 是 SPDX 标识 `GPL-3.0-or-later` 的既有含义 | 没有额外许可。上面那句是 CC 正文自己的条款，不是本项目发明的授权 |

「截至最后一次发布检查」是诚实措辞：GPL 是否发布了 v4、CC 是否发布了 5.0，属于**发布时要重新核一遍**的事实，登记在 `docs/architecture/release.md` 的发布检查清单里，不在正文里写死。万一届时确实没有更高版本，「或更高版本」这半句就一直是空头承诺——但它不会造成错误，只是暂时不生效。

需要说清的边界：**代码的 `or later` 只覆盖代码**（`lib/`、`scripts/`、`tools/`、`core/`、`adapters/`）；**内容不会因此变成可以按 GPL 分发**，它走的始终是 CC-BY-SA-4.0 那条线。

## 2. 为什么这么切

Creative Commons 在 2015-10-08 认定 GPLv3 是 "BY-SA Compatible License"，并明确是**单向**的：BY-SA 4.0 材料的改编版**可以**用 GPLv3 发布，反过来不允许（[Compatible Licenses](https://creativecommons.org/compatible-licenses/)）。

这条单向兼容正好覆盖本库的发布形态：

- 内容用 CC-BY-SA-4.0 —— 谁改都得继续开放；
- 代码用 GPL-3.0-or-later —— 谁嵌进闭源产品都得开源；
- 把内容编译进 GPLv3 的 npm 包（`plugin/`）—— 属于「BY-SA 材料的改编版以 GPLv3 发布」，是 CC 允许的方向。

反向的约束很重要：**我们不去吸收 GPL 系上游的原文**。吸纳规则由维护者在内部研究文档里维护，不随包分发。

## 3. 引文不在本许可范围内

每条原子的《证据与边界》里都有逐字引文，它的著作权属于原书作者与出版方。本库只在**引用与评论**的目的下使用这些片段，**不对引文本身授予 CC-BY-SA 或任何其他许可**。

CC-BY-SA-4.0 覆盖的是：断言、理由、体征、修复、正例反例的**原创表述**，以及**选材与编排**。转载本库时，引文部分仍需单独考虑原作者的权利。出处清单见 [`NOTICE`](NOTICE)。

## 4. 你可以做什么

- 读、复制、改造、商用；
- 把条目用进自己的设计流程、评审清单、内部培训；
- 改完再分发，条件是：署名、保留 `NOTICE`、衍生内容沿用 CC-BY-SA-4.0（代码部分沿用 GPL-3.0-or-later）；
- 分支想用更高版本：代码可以按更高版本的 GPL 分发，改编内容可以按更高版本的 CC-BY-SA 分发（依据见 [§1.2](#12-许可证版本与或更高版本)）。

## 5. 你不可以做什么

- 把内容编进闭源产品对外分发 —— GPL 会要求你开源对应部分；
- 把引文当成自己的原创内容；
- 声称本库对某个设计结论有背书 —— 我们的标准是「符合专业书与官方规范」，不是「绝对正确」。

## 6. ShareAlike 与 AI 产出：我们的立场

CC 没有对「生成式 AI 的产出是否构成改编」给出确定结论，下面是本项目的**立场**，不是法律结论：

- 读本库、按条目做设计、产出你自己的页面 —— 我们视为**不构成改编**，不要求你的页面沿用 CC-BY-SA；
- 把本库条目复制或改写进你自己的文档、提示词库、课程、模板再**对外分发** —— 构成改编，须署名并沿用 CC-BY-SA-4.0；
- 把本库整个或实质上整个地打包成别的东西再发布 —— 同上，且请保留 `NOTICE`。

## 7. 免责

内容按「现状」提供，不构成专业或法律意见。引文准确性以原书为准；页码对应本库使用的版本，版本信息见 `NOTICE`。

<a id="8-品牌42ans-workshop"></a>
## 8. 品牌：42ANS WORKSHOP

`assets/brand/` 下的标识（横版深色 `logo-horizontal.svg`、横版浅色 `logo-horizontal-white.svg`、README 用的透明底横版 `logo-horizontal-banner.svg`、细线标志 `logo-mark.svg`、小尺寸实心标志 `logo-mark-solid.svg`），以及插件设置页、两份 README 里出现的同一份图形，是 **42ANS WORKSHOP** 的名称与标识。

- **不授权**：它们不在 GPL-3.0-or-later 里，也不在 CC-BY-SA-4.0 里。上面两份许可覆盖的是代码与内容，不覆盖品牌；
- **再分发时必须一并带走**：插件包与文档里出现这些标识是**署名**，不是把品牌许可给了你。你可以原样转载带标识的本库副本；但不能把标识用在你自己的产品、站点或派生库上，暗示它出自 42ANS WORKSHOP；
- **改名与改标识**：fork 之后要换掉名称与标识再发布，这是唯一不构成品牌侵权的方式；换掉之后，代码与内容仍按各自许可走；
- 设置页与 README 里的署名行（「42ANS WORKSHOP」+ 标识）本身是 CC-BY-SA-4.0 的文档内容，可以转载，但要保留。
