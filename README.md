![42ANS Workshop](assets/brand/logo-horizontal-banner.svg)

# LLM 前端技能图鉴

给大模型用的前端设计知识库。**每一条建议都能翻回某本书的某一页**，翻不回去的不收。

## 它保证什么，不保证什么

这个项目的前提是一句老实话：**我们不是设计师**。所以这里没有一句「我觉得这样更好看」。

- **保证**：生成的界面符合人类设计师写在书里、规范里的那些做法——层级怎么分、间距怎么成组、字号阶梯怎么长、颜色怎么用、对比度多少。
- **保证**：每条建议可核对。翻开 `atlas/` 里任意一条，都能看到出处页码；少数约束引的是业界公开的规则集，给的是条款链接。`tools/verify-atoms.mjs` 会把引文拿去原文逐字比对，对不上就报错。
- **不保证**：书没写到的地方。这套库把「符合专业资料」当作美观的**可操作定义**——这是本项目唯一较客观的标准。书没说的事，它没有主张，也不编。「气质像不像那个产品」不在覆盖范围内。

如果有人拿它当「一键出好设计」，那是误用。它的正确用法是：**把品味问题缩小到可核对的范围**，剩下的交给人。

## 为什么值得做

现有的工具各有缺口，而且缺口互补：

| | 有出处 | 有严重度 | 有情境 | 可脚本检测 | 有修法 |
| --- | --- | --- | --- | --- | --- |
| avoid-ai-design | 部分 | ✅ | ❌ 只有 5 个全局 profile | ✅ 50 条 | 散文 |
| GOV.UK Design System | 研究证据 | ❌ | ✅ 组件级 | ❌ | ✅ 条件化 |
| WAI-ARIA APG | ✅ 规范级 | ❌ | ✅ 模式级 | ✅（示例） | ❌ |
| stop-slop / unslop | ❌ | 部分 | ❌ | 部分 | 部分 |
| **本项目** | ✅ 页码 | ✅ | ✅ scope | ⚠ 三态分级（`scanner` 127/127 有检查，`render` 7/122） | ✅ |

没有一家同时做到这五件事。这是空位，不是我们更聪明——是别人没把「建议」和「约束」当两条轨道分开。

## 结构

`CHARTER.md` 是本库的目标与硬规矩（用户原话，不可改写）：**每条规范都必须溯源到人写的书或资料，不能自行构造**。下面是它长成的样子。

```
sources/     原始资料（书、官方规范）——只在核对原文时打开
extracts/    书的抽取结果：逐页文本、页图、读书笔记（内部，不分发）
atlas/       原子：一条知识 = 一个文件，带出处
modules/     模块与分区：11 个模块（9 个已装技能 + 2 个计划中）+ 63 处来源登记
packs/       按任务打包的原子摘要（L2）
skills/      给代理用的技能入口（L1）：1 个启动技能 + 9 个模块导览 + 96 张分区表
cases/       案例（当前为空壳，见 docs/architecture/modularization.md §7）
core/        纯 Node ESM 的库：store / select / tables / brief / lookup / check / scan
adapters/dsh/ 唯一的宿主适配层：cordis 插件（provider + 3 个工具 + Config）
dist/        编译产物：AGENTS.md / llms.txt / rules / packs / skills / atoms.json
plugin/      DSH 插件包：由 core/ + adapters/ + 数据生成，可直接安装
tools/       抽取、校验、编译、打包、对照实验
research/    对上游轮子的研究（只作资料，不抄）
vendor/      上游仓快照（内部，按各自许可）
```

## 在 DSH 里装

这个库可以当成一个 DeepSeek Harness 插件用（见 [`docs/architecture/plugin.md`](docs/architecture/plugin.md)）：

```bash
# 从本地克隆装（路径必须写绝对路径：pnpm 只接受 file:/link: 后的绝对路径）
dsh plugin --profile <profile> add link:/abs/path/to/<本仓库>/plugin
# 从 npm 装
dsh plugin --profile <profile> add dsh-skill-frontend-atlas
```

也可以在 **插件 → 实验性插件 → 自定义插件索引** 里添加索引源 `https://42ans.github.io/frontend-skill-atlas/market/index.json`，从「发现」页安装；索引与更新方式见 [`docs/distribution/market-index.md`](docs/distribution/market-index.md)。

装完会话里多出 **10 个技能**：入口 `frontend-design`（决定这次装哪个模块）+ 9 个模块导览（`ui-design` / `copywriting` / `accessibility-review` / `ux-design` / `dataviz` / `design-system` / `motion-design` / `perf-security` / `tooling`）。不加载正文时每个技能只占一行；加载后是「模块目录 → 某本书的分区表 → `atlas_lookup` 取原文」三层，不整本读。插件还注册三个工具 `atlas_brief` / `atlas_lookup` / `atlas_check`，并自带 `scripts/scan.mjs`（127 条静态检查）。

## 两条轨道

| | 建议 suggestion | 约束 constraint |
| --- | --- | --- |
| 作用 | 决定做成什么样 | 决定不许出什么错 |
| 来源 | **只能是人类专业书 / 官方规范** | 书、规范、标准、轮子都行 |
| 判定 | 是否忠于原文、是否说清情境 | 是否违反 |

建议比约束重要，但建议的准入门槛更高：过不了「谁说的、在哪、原话是什么、有没有加戏、和别的来源冲不冲突」这五问，就说明那条是**我们的观点**，不是书的观点——按约定，它不能进建议层。

## 数字与引文

- 引文逐字，`verify-atoms` 会去原文比对，格式必须是 `> "……" —— p.NNN`。
- 《修复》里的阈值若书里没写，必须标 `（应用值，非原书）`。**最隐蔽的加戏是伪装成原文的数字。**

## 许可与分发

代码与内容分开授权，两份正文都在仓库根：

| 范围 | 许可 |
| --- | --- |
| `tools/`、`core/`、`adapters/`、`plugin/lib/`、`plugin/scripts/` | **GPL-3.0-or-later**（[`LICENSE`](LICENSE)） |
| `modules/`、`atlas/`、`packs/`、`skills/`、`cases/`、`dist/`、`docs/` | **CC-BY-SA-4.0**（[`LICENSE-CONTENT`](LICENSE-CONTENT)） |
| `assets/brand/` | 42ANS WORKSHOP 名称与标识：**不在上面两档内**，品牌资产，见 [`LICENSE.md`](LICENSE.md) §8 |
| `sources/`、`extracts/`、`vendor/`、`research/` | 各自版权人保留，**不分发**（已进 `.gitignore`） |

**两份许可都允许分支用更高版本分发**，但依据不同，别混为一谈：代码的 `GPL-3.0-or-later` 是 SPDX 标识自带的「或更高版本」；内容走的是 CC-BY-SA-4.0 §2(a)(5)(B)——**改编版**可以按更高的 CC-BY-SA 版本分发，逐字副本仍按 4.0。展开的条文对照见 [`LICENSE.md`](LICENSE.md) §1.2。

**引文不在我们的许可范围内**：原子里的逐字引文属于原书作者，只按引用/评论使用；出处清单在 [`NOTICE`](NOTICE)，边界说明在 [`LICENSE.md`](LICENSE.md)。代码用 GPL、内容用 CC-BY-SA 之所以不冲突，是因为 CC 认定 GPLv3 是 BY-SA Compatible License（单向，2015-10-08）。

`tools/license-check.mjs` 会检查：协议正文没被改过、切分表覆盖每个顶层目录、研究目录既不在版本库也不在任何发布物里。

**公开克隆里跑不动的两道闸门**：`verify-atoms`（要 `extracts/` 才能逐页核对引文）与 `vendor-licenses --check`（要 `vendor/`、`extracts/` 才能重扫）。原料不随仓库分发，所以这两道在干净 clone 里会打印「跳过」并以 0 退出，其余闸门照跑。维护者本机有料，走的仍是完整核对——同一个脚本、两条路径，不是两套标准。

## 现在到哪一步了

已经能用的：抽取、引文校验、原子校验、编译、结构化扫描、截图、结构剖面。

- **729 条原子 / 14 个域**（建议 314 / 约束 415），来自 **63 个登记来源**（`modules/sources.json`）：38 份有逐页文本（11,742 页、2,651 条笔记；含 Tufte 与 GB/T 15834—2011 两份扫描来源，走 OCR，只当检索索引、引文须目验），7 份官方设计系统/指南按条款引（Apple HIG、Material 3、Fluent 2、GOV.UK、USWDS、APG、WCAG），**13 份框架/工具链官方文档**（React 19、Next 15.5、Vite 7.1.0、Vue 3、Vitest 3.2.4、Playwright 1.55、pnpm 10、Tailwind CSS 4、axe-core 4.14.1、@axe-core/playwright 4.14.1、Lighthouse CI 0.16.1、ESLint 9.39.5、TypeScript 5；只存文字快照、每条带版本与抓取日期），5 个轮子只用来补约束。按「与前端开发无关的不收」（`atlas/_PILOT.md` §0）挡下的 27 条见 `atlas/_inbox/REJECTED-frontend-scope.md`。
- **9 个模块 + 2 个计划中**：`ui` 191 / `copy` 127 / `a11y` 95 / `ux` 112 / `dataviz` 75 / `system` 18 / `motion` 30 / `perf-security` 11 / `tools` 70（`i18n`、`arch-state` 暂无条目，因此**不装技能**）。
- **4 个手写 pack**：`visual-foundation`（46 条，视觉四步）、`forms-and-actions`（31 条）、`copy-voice`（47 条）、`chinese-copy`（33 条，中文特有的毛病）；另有按域自动编译的 13 个 pack。
- **10 个技能**：启动技能 `skills/frontend-design`（路由 + 五条禁令）+ 9 个模块导览技能（正文里带**随开关裁剪的目录**，二级表在 `tables/`）。
- **编译产物**：`dist/AGENTS.md`（≈1449 tokens，P0 清单）、`dist/llms.txt`（≈483）、`dist/rules/`、`dist/packs/`、`dist/skills/`、`dist/atoms.json`。
- **工具**：`lint-atlas`（18 项检查 A0–A17，另有 5 个变体分支）/ `verify-quotes` / `verify-atoms`（书按页、规范按条款、轮子按文件）/ `build-atlas` / `build-tables`（生成技能里的两级表）/ `build-plugin`（组装 DSH 插件包：`core/` 逐字节复制 + 适配层 + 数据）/ `scan`（静态扫描，127 条规则，引擎在 `core/scan/`）/ `scan-test`（扫描器回归：一对 fixture 一条规则，按文件名判的规则用目录形式放）/ `render-check`（要真渲染的 7 条：headless Chrome 里量行盒、命中区、时序）/ `detect-coverage`（谁负责判哪条的唯一口径）/ `plugin-test`（插件契约、目录裁剪与三个工具都真跑一遍）/ `license-check`（许可边界）/ `vendor-licenses`（上游许可判定）/ `review-packet`（复核材料分批）/ `structure`（结构剖面）/ `shot`（截图）/ `coverage`（来源→笔记→原子）/ `selfcheck`（复算文档里自称的数字）/ `eval-prep` / `eval-run` / `eval-measure`（隔离 profile 的对照实验：准备 → 跑 → 量）。
- **当前闸门**：一条命令 `node tools/gates.mjs`（`--fix` 先重建 `dist/`、技能表与 `plugin/`）跑完 12 道校验——`verify-atoms` 729/729 ✓（其中 36 条为扫描来源，按词/汉字二元组覆盖率核对）、`lint-atlas` 0 error 0 warning、`build-atlas --check` ✓（连 `dist/` 的内容一起比，不只看预算）、`build-tables --check` ✓（技能里的表与 store 三方一致）、`build-plugin --check` ✓（`lib/core/` 逐字节比对）、`core 纯度` ✓（core 不 import 任何 `@deepseek-ai/*`、不读 DSH 环境）、`selfcheck` 0 error（文档自称的数字也要能被复算）、`detect-coverage` ✓（scanner 0 缺口）、`scan-test` 127/127、`plugin-test` ✓（含三个工具真跑一遍、目录裁剪与配置闸门）、`license-check` ✓、`vendor-licenses --check` ✓。加 `--fix` 时前面多三道重建，共 15 步；要浏览器时加 `--browser` 多跑 `render-check --selftest` 7/7（共 13 道）。
- **评估**：三组对照（裸做 / 只给扫描器 / 给技能）＋ 一次语义审计；论坛题的两个对照页在 `eval/demo/`。2026-11-14 起同一套流程可重跑：`node tools/eval-prep.mjs` → `eval-run` → `eval-measure`，报告落在 `.eval/<case>/report.md`（「跑一轮对照实验」见 [`eval/README.md`](eval/README.md)）。
- **接手先读**：`docs/research/STATE.md`（已验证的事实、与目标的差距）→ `docs/research/ROADMAP.md`（下一步与待决策项）；复核从 `docs/research/review-queue.md` 开始。

未完成（逐条记在 `docs/research/debt-register.md`）：**判定还没全库跑过**——`review` 字段仍是 `unreviewed`、逐条判定只做过 14 条抽样（`STATE.md` §49）；但**人工复核不是环节**（2026-11-27 用户裁定，`CHARTER.md`「判定」）：可信度靠引文射程与「体征能不能被执行」，判不了记成体征缺陷。**2026-11-14 起不再按域设条数目标**（原定 space ≥24、depth ≥10 已撤销，理由见 `ROADMAP.md` P3a）：space 19 / depth 7 偏薄，但补的是判据类型不是数量。Fluent 2、Material 3、APG 属半成品，要么补读要么明确写下「这版不做」。

**可检测性那一笔已经结了**：原来 113 条标 `detect: scanner`、只实现 32 条。2026-11-14 逐条判定（`docs/research/detectability.md`）之后，`scanner` 127 条**全部有检查**（`detect-coverage` 会把它守成不变量），7 条要真渲染的由 `render-check.mjs` 量，4 条机器判不了的降成 `judgment` 并写明理由。其余 115 条 `detect: render` 按「体征」逐条判（2026-11-27 起不再交人），不补探针。`ETS-04` 是这条口径第一次转出来的规则：判读者用「相邻两档字号只差 1–2px」两条 CSS 事实就下结论，于是从 `judgment` 转成扫描规则（127 条）。
