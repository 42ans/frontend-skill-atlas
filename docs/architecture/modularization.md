# 模块化与技能形态：讨论记录（2026-11-15）

> **状态：已实施（2026-11-15 晚）。**
> 本文记录用户在这次讨论中裁定的内容、裁定依据、实测数字，以及当时**明确未定**的事项（§11 已全部拍板）。
> 实施结果与实测数字见 `docs/research/STATE.md` §18；下一个接手人应先读本文，再读 `STATE.md`、`HANDOFF.md`。
>
> 标记约定：**【已定】** = 用户明确拍板；**【建议】** = 我提出、用户尚未否决，但**不算定**；**【待定】** = 明确留到以后。

---

## 0. 一句话

把「让模型读 32 万字文档」改造成「**两级知识结构（模块 → 分区）+ 一组可插拔技能（启动技能 + 模块导览技能）+ 三个工具（brief / lookup / check）**」，核心与宿主解耦，DSH 侧提供可视化加载/卸载。

---

## 1. 目标与前提的变化

- **最终目标不变**（`CHARTER.md` 用户原话）：产出可供 AI 严格参考并支持 AI 生成优秀美观宜人的前端的知识&技能库。
- **用户已自行修改**：目标句去掉「设计」（「前端」而非「前端设计」）；项目名已改为 **Frontend Skill Atlas for LLM**（根包 `frontend-skill-atlas`、插件包 `dsh-skill-frontend-atlas`、provider `frontend-atlas`）。全库除 CHANGELOG 历史条目外已无旧名残留。**技能 id 仍保留 `ui-design`**（对外接口，不随项目名改）。2026-12-06 起**中文显示名**统一为「**LLM 前端技能图鉴**」（设置页导航与标题、插件列表标题、两份 README 的一级标题）；仓库目录、npm 包名与技能 id 不动——那些是标识符，不是显示名。
- **新增的用法诉求**（用户原话大意）：**许愿式编程**——用户一句话，LLM 在原子与案例的协助与约束下直接给出美观可用的前端设计。
- **硬规矩不变**：每条规范必须溯源到人写的书或官方规范，不能自行构造；断言不得超出引文射程；机器只报「违反了哪条」，不报「好不好看」。

---

## 2. 两级知识结构【已定】

### 2.1 一级：模块（按能力域切）

用户最终确定的模块清单（含工程侧）：

| # | 模块 | id | 现有原子 | 状态 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 1 | 视觉效果 | `ui` | 191 | ready | typography 65 · color 32 · layout 50 · space 19 · icon 18 · depth 7 |
| 2 | 内容文案 | `copy` | 127 | ready | copy 域（含中文语病与去 AI 味）；`PUNCT-01…06` 是转引规范，`GBP-01…14` 是 GB/T 15834 原文 |
| 3 | 无障碍 | `a11y` | 95 | ready | a11y 域 + 一批语义/ARIA 条目（见 §2.4 的域抽查） |
| 4 | 数据可视化 | `dataviz` | 75 | ready | dataviz 域全部 |
| 5 | 设计系统与令牌 | `system` | 18 | thin | 系统域全部：结构、命名、变体、条目内容、版本过渡。`maturing-design-systems` 已读并出了 18 条笔记，但按「与前端开发无关的不收」（`atlas/_PILOT.md` §0）**整本不入库**——它讲的是团队、预算与成熟度 |
| 6 | 用户体验 | `ux` | 112 | thin | `component` 全域迁入（含从 `system` 迁入的 `SOC-19…23`、从 `layout` 迁入的 `SOC-07…12` / `SOC-24`），再减去迁往 `a11y` 的 6 条（`IDP-14/15/16/19`、`FLUENT-35`、`USWDS-02`）；见 §2.4 |
| 7 | 动效 | `motion` | 30 | thin | motion 域全部 |
| 8 | I18N | `i18n` | 0 | planned | 无料。中文排版（clreq 22 条）归 `ui`，不归这里 |
| 9 | 性能与安全 | `perf-security` | 11 | thin | 目前只收 `perf` 域里的**图片交付**（`image-optimization` 11 条）；渲染路径、脚本体积、安全边界仍无来源 |
| 10 | 架构与状态 | `arch-state` | 0 | planned | 用户会后续补料 |
| 11 | 工具与框架 | `tools` | 70 | thin | 2026-12-01 开张，两天四批。定位：**具体框架/库/工具链的惯例**（React/Next/Vue、构建、测试、包管理器、无障碍检测、性能预算、样式方案、lint 与编译器配置）；与 `arch-state`（不依赖框架的分层、数据流、缓存）分开。来源是 13 份官方文档（React 19 / Next 15.5 / Vite 7.1.0 / Vue 3 / Vitest 3.2.4 / Playwright 1.55 / pnpm 10 / Tailwind CSS 4 / axe-core 4.14.1 / @axe-core/playwright 4.14.1 / Lighthouse CI 0.16.1 / ESLint 9.39.5 / TypeScript 5），**版本化严重**：每条带 `framework@version` + `snapshot` 日期（`selfcheck` 强制）。只收「当前版本怎么写对 / 哪个 API 被移除」，不收「该选哪个框架」——选型没有可引用的人写资料 |

**合计 191 + 127 + 95 + 75 + 18 + 112 + 30 + 11 + 70 = 729**，与现有原子数完全一致。这张表由 `selfcheck` 逐行对回 `modules/*.json` 与 `atlas/`（写错一条就红）。

### 2.2 二级：分区（按来源切）

- **分区 = 来源**（书 / 规范 / 轮子），不是章节、不是域。
- 一个来源可以出现在**多个模块**里；同一本书在不同模块贡献的是**不同的条目**（因为域不同），不是复制同一批内容。
- 原子按域归属模块，**不重复**；来源跨模块重复，是这一结构的主要特征。

实测（2026-11-15 域抽查落盘后，按「原子的主来源」复算；`selfcheck` 会逐行比对这张表）：

| 模块 | 分区数 | 主要分区（原子数） |
| --- | --- | --- |
| `ui` | 20 | refactoring-ui 41 · clreq 22 · the-icon-handbook 20 · on-web-typography 16 · the-elements-of-typographic-style 13 · touch-design-for-mobile-interfaces 7 · responsive-web-design 16 · information-architecture 10 · designing-interfaces 8 · inclusive-design-patterns 7 · fluent2 6 · tushu-bianji-jiaodui-shouce 6 · material3 4 · storytelling-with-data 4 · designing-with-the-mind-in-mind 3 · web-interface-guidelines 3 · accessibility-for-everyone 2 · about-face-4 1 · designing-social-interfaces 1 · uswds 1 |
| `copy` | 28 | gds-style-guide 12 · gb-t-15834-2011 14 · conversational-design 10 · govuk-design-system 8 · humanizer 8 · information-architecture 5 · yufa-xiuci-jianghua 8 · apple-hig 7 · tushu-bianji-jiaodui-shouce 7 · designing-social-interfaces 6 · strategic-writing-for-ux 6 · wenan-de-jiben-xiuyang 6 · fanyi-nai-dadao 4 · gds-vale-styles 4 · designing-with-the-mind-in-mind 1 · fluent2 3 · form-design-patterns 3 · unslop 3 · web-form-design 1 · uswds 2 · writing-is-designing 2 · 其余 7 本各 1（about-face-4 / content-design / inclusive-design-patterns / material3 / stop-slop / wenxin / yaowen-jiaozi-2012） |
| `a11y` | 9 | wai-aria-apg 27 · inclusive-design-patterns 22 · accessibility-for-everyone 15 · wcag 13 · uswds 5 · fluent2 4 · designing-interfaces 1 · form-design-patterns 7 · web-form-design 1 |
| `dataviz` | 4 | storytelling-with-data 28 · better-data-visualizations 19 · the-visual-display-of-quantitative-information 25 · designing-interfaces 3 |
| `system` | 4 | atomic-design 9 · design-systems 6 · fluent2 2 · material3 1 |
| `ux` | 13 | fluent2 23 · about-face-4 19 · designing-social-interfaces 17 · designing-interfaces 12 · form-design-patterns 9 · material3 8 · uswds 6 · designing-with-the-mind-in-mind 4 · inclusive-design-patterns 3 · information-architecture 4 · touch-design-for-mobile-interfaces 2 · web-form-design 3 · image-optimization 2 |
| `motion` | 4 | designing-interface-animation 16 · animation-at-work 8 · fluent2 3 · the-illusion-of-life 3 |
| `perf-security` | 1 | image-optimization 11 |
| `tools` | 13 | react-19-docs 8 · vitest-docs 8 · playwright-docs 8 · pnpm-docs 8 · vite-docs 7 · next-js-docs 7 · tailwind-docs 5 · lighthouse-ci-docs 4 · eslint-docs 4 · typescript-docs 4 · axe-playwright-docs 3 · vue-3-docs 2 · axe-core-docs 2 |

**跨模块重复的来源（16 本）**：fluent2（ui/copy/a11y/system/ux/motion，6 个模块）、designing-interfaces（ui/a11y/dataviz/ux）、inclusive-design-patterns（ui/copy/a11y/ux）、material3（ui/copy/system/ux）、uswds（ui/copy/a11y/ux）、about-face-4（ui/copy/ux）、designing-social-interfaces（ui/copy/ux）、information-architecture（ui/ux）、touch-design-for-mobile-interfaces（ui/ux）、form-design-patterns（component/copy/a11y）、image-optimization（perf/component）、designing-with-the-mind-in-mind（ui/ux/copy）、web-form-design（component/copy/a11y）、tushu-bianji-jiaodui-shouce（ui/copy）、storytelling-with-data（ui/dataviz）、accessibility-for-everyone（ui/a11y）。

口径提醒：**分区 = 原子「主来源」**（`atoms.json` 的 `ref` 字段），不是它的全部证据。84 条原子有多个 `evidence`，按主来源归属后，各模块分区条数之和恰好等于该模块的原子数——这是 `build-tables` 每次都会校验的一条。

### 2.3 为什么要迁移 `component` → `ux`

【已定】用户同意。依据是我抽查了 `component` 域的标题：内容全是「对话框是打断不是通知」「表单错误先汇总再逐字段标」「一屏只留一个主按钮」「占位提示不能当标签」——这是**交互语义与流程**，不是视觉工艺。迁走后 `ui` 只剩纯视觉 142 条。

### 2.4 域标签：抽查已做（2026-11-15）

- **场景配方（recipe）**【建议，未定】：论坛、后台、结算这类任务，用「选哪些模块 + 哪些分区 + 配哪些案例」的配方文件表达，不新增知识层。论坛例子：需要 11 项能力，本库覆盖 9 项，性能/安全/SEO 属于 `perf-security` / `arch-state`（planned），工具要在 `uncovered` 里诚实说明。**本轮没做**——`atlas_brief` 已经用「模块推断 + uncovered」顶住了这个需求，配方等有真实案例再补。
- **域标签抽查**：**已做**。4 个子代理按 144 / 113 / 107 / 125 分片逐条判（只看断言与体征），
  确定错放 **26 条**、存疑 42 条（未动）。已改域并搬文件：
  `PUNCT-01…06` → typography；`FORM-16` → component；`FORM-17`、`IDP-22/23/24/25`、`FLUENT-35`、`IDP-14/15/16/19`、`USWDS-02` → a11y；
  `SOC-04` → color；`SOC-07…12`、`SOC-24` → component。口径是「看断言讲的是什么工艺」，不是看它出自哪本书。
- **遗留**：`clreq` 的 `source_tier` 自相矛盾（standard 13 / book 6 / guideline 3），改它要重定那 6 条的核对方式，本轮不动。

---

## 3. 技能形态【已定】

### 3.1 结构：1 个启动技能 + 每模块 1 个导览技能

- **启动技能 `frontend-design`**：只做路由与全局约束，不写设计知识。
- **模块导览技能**（`ui-design` / `copywriting` / `accessibility-review` / `dataviz` / `motion-design` / …）：同目录放**自动维护的表**，职责三条：
  1. 帮 LLM 判断**是否需要**这个模块；
  2. 告知 LLM 这个模块**有哪些原子和案例**（用表）；
  3. **指使** LLM 阅读原子或案例。
- 官方 `dsh-skill-office` 的 `office` 技能（199 tokens、纯路由、明写 "Do not reload skills"）就是启动技能的现成范例。

### 3.2 表：两级，ID 字母序【已定】

- **`index.md`（模块级目录）**：每行一个分区；行 = `` `source` · N 条 · 一句范围 ``。`ui` 15 行 ≈ 312 tokens（实测，含合计行）。
- **`tables/<source>.md`（分区级表）**：每行一个原子/案例；行 = `` `ID` 标题 · 半句概述 · 类型 ``。**排序：ID 字母序**（用户决定）。
- 为什么必须两级：单张整表 `ui` 是 8,666 字符（142 行）≈ 5,633 tokens，和它要省的知识同一量级；`copy` 6,087 字符（103 行）≈ 4,034 tokens。
- 表里**不放页码**（页码在原文里；放进来会让人以为不用查）。

实测整表大小（只算数据行，`approxTokens` 口径：中文 1 token/字、其余 4 字符/token）：ui 8,666 字符 / 142 行 / ≈5,633 tokens；copy 6,087 / 103 / ≈4,034；a11y 5,382 / 87 / ≈3,441；ux 4,977 / 88 / ≈3,153；dataviz 1,675 / 31 / ≈1,102；system 1,094 / 19 / ≈740；motion 1,226 / 19 / ≈702。分区数见 §2.2。

### 3.3 「自动维护」= 运行时动态【已定】

- **分区表内容只依赖分区自身** → 构建期生成一次，永不改。
- **只有模块的 `index.md` 随启用集合变化** → 在 provider `get()` 时按当前配置**裁剪**目录（只保留启用分区行，重算合计）。
- 不在运行时改写安装目录里的文件：安装目录共享、多 profile 配置不同（改写会互相踩）。
- **权威闸门在工具，不在表**：分区被卸载后，`atlas_lookup` 直接拒绝该分区的 ID，哪怕模型记得。表只是地图。
- 模块全关时：`atlas_brief` 报错并列出可用模块名，不静默返回空。
- 校验（新增闸门）：表与 store 三方一致（行数、ID 集合、分区集合）；目录合计 = 启用分区条数之和。

### 3.4 技能正文的写法

【已定】正文是**语气强烈的祈使句簇**，且每条祈使句要绑定一个**可观察动作**（调哪个工具 / 产出哪个字段），否则只是语气，会衰减。

草案（约 300 tokens，逐字保留以便下次直接用）：

> 写或改任何前端界面（含文案、图表、动效、无障碍验收）时：
>
> 1. 写第一行 HTML/CSS 前，调用 `atlas_brief`。没有 brief 就开工，等于凭印象设计。
> 2. 只做 brief 里列出的决策。`uncovered` 里标了「本库无出处」的部分，按你的判断做，并写明这是你的判断。
> 3. 写完调用 `atlas_check`。命中项逐条修；不要用「看起来更好」覆盖命中项。
> 4. 对不确定或 check 判不了的条目，调用 `atlas_lookup` 取原文（页码、引文、边界），按原文取舍。
> 5. 要参考做法时，`atlas_lookup` 取 **1 个**案例，只对照决策，不照搬布局。
> 6. 交付前沿用一行 `<!-- frontend-atlas: ID… -->`；ID 必须来自 brief 或 lookup。写不出来说明你没查。
> 7. 库里没写的主张，不要说「书上说」。

另外两条来自官方样本的高价值写法，应吸收：

- **把典型误用写成禁令**（如 `diagnose-windows-sandbox-acl` 的「绝不要拆成两次调用」「不要传不存在的开关」）。我们的对应禁令：**不要通读整个表**（只挑 3–5 条）、**案例是参照不是模板**、**不要用 check 未覆盖的部分冒充已检查**。
- **description 承担全部触发责任**：祈使句、宁可 pushy、≤1024 字符；触发率要用约 20 条 query × 3 次实测（`should_trigger` / `should_not_trigger`）。

### 3.5 待定

- 【待定】启动技能是否**强制**（任何界面任务必须先加载它）。我倾向**不强制**：模块导览技能各自带触发词，任务明确时直接加载导览，启动技能只在模糊/跨模块时兜底，避免多一跳。
- 【待定】模块导览技能的数量：7 个都建，还是先点亮 4–5 个（ui / copy / a11y / ux，其余按需）。依据：5 个会话技能的 description 合计 1,416 字符，常驻约 800–1,400 tokens；7 个模块再加约 1.4k 常驻。
- 【待定】`planned` 模块是否允许用户在设置页打开（灰显不可开 vs 可开由 brief 说「没有内容」）。

---

## 4. 工具【已定：3 个】

| 工具 | 输入 | 返回 | 预算 |
| --- | --- | --- | --- |
| `atlas_brief` | `task`（要做什么）、`module?`（只从某个模块取）、`max?`（要几条，8–15，默认 12） | 任务 + 装的模块（含技能名）+ 8–15 条决策 `{ID, 标题, severity, 来源}` + 「本库没有出处的部分」+ `warnings` | 实测 12 条 ≈ 565 tokens；闸门量的是 `plugin-test` 里那一次 |
| `atlas_lookup` | 最多 3 个 `id`（或单个 `id`）、`kind: atom\|case` | 原子原文（断言 + 为什么 + 体征 + 修复 + 正反例 + 「证据与边界」里的逐字引文与页码）或 1 个案例 | `CUT=420` 字符/条原文；超 3 条直接拒绝 |
| `atlas_check` | `path` 或 `code`、`module?` | 命中 `{ID, severity, 现文, 修法}` + `skipped`（判不了的，含规则异常）+ 「当前模块里还有 N 条只能人看」 | 实测 300–800 tokens |

- **案例并入 `atlas_lookup`**（`kind: case`），不单独占一个工具。
- 工具少于 10 个，**不需要 Tool Search**（Anthropic 的判据是工具定义 >10K tokens 或 10+ 工具）。
- 工具描述**承担触发**（常驻 schema），不把触发只放在技能正文里。
- 失败模式：未知 module/source → 报错并列出合法值（点名计划中的模块会说「还是计划中的」，不假装它不存在）；`uncovered` 必填（没有出处也要说）；`atlas_check` 起不来（路径不存在、既没给 `path` 也没给 `code`）**直接抛错**，绝不返回 0 命中；规则自己崩了会进 `skipped` 并写明「本次未判定」，不会静默少一条。

**实施时的偏差（设计稿 → 落地的三个不同，都是有意为之）**：

- `stack?` 未做。`atoms.json` 有 `platform` / `scope`，但 489 条几乎全是 `web`，按它过滤没有信息量；等 `tools` 模块（要求 `framework@version` + 快照日期）进来再做。
- `budget?` 实现为 `max`。「预算」在实现里就是「要几条」——实测 12 条 ≈565 tokens，条数就是预算的抓手。
- 「令牌起点 + `packs`/`cases` 索引」未做。路由职责已经归给启动技能（模型先读 `frontend-design` 的表决定装哪个模块），brief 只给决策与 `uncovered`；案例库还是空（`cases/index.json` 的 `cases: []`），没有索引可给。**代价要说清**：`atlas_lookup` 的描述里留了 `kind: case`，而现在调它会报「还没有收录案例」。

---

## 5. 核心与宿主解耦【已定】

```
core/                       纯 Node ESM，零 @deepseek-ai 依赖
  store.mjs                 载入 + 校验 store（atoms/cases/modules/tokens）
  select.mjs                模块/分区解析、启用过滤（含「未启用」拒绝）
  tables.mjs                生成两级表（目录 + 分区表，ID 字母序）
  brief.mjs / lookup.mjs    检索（返回带页码引文的原文）
  check.mjs                 包装 scan（127 条规则）
  scan/                     scan 规则（从 tools/scan 迁入）

adapters/
  dsh/                      唯一的 DSH 适配层
    host.mjs                cordis 插件：注册 provider + 3 工具；配置 → core
    (client.mjs)            可视化设置页——**尚未写**，见 §6 / §11.1
    cordis.patch.yml        bundle 行

atlas/ cases/ modules/      数据（core 只读）
tools/                      仓库内构建与闸门（不发布）
```

两条硬规则，用 lint 卡住：

1. `core/**` 不得 import 任何 `@deepseek-ai/*`，不得读 `DSH_*` 环境变量或 profile 路径；
2. `adapters/dsh/**` 不得包含知识逻辑，只能调 core 的公开函数 + DSH 胶水。

打包：**不做 npm workspace**。`core/` 源码保留，`build-plugin` 把它 vendored 复制进 `plugin/lib/core/`，并加**逐字节一致**闸门。以后要给 CLI / MCP 用，再单独发 `frontend-skill-atlas-core`。

---

## 6. DSH 可视化设置【已定：要做】

用户要求：**DSH 插件要有可视化设置**（加载/卸载模块与分区）。

**契约已核实（2026-11-15，两轮：`cordis_inspect_query` 问运行时 + 逐个读本机安装的官方包源码）**：

| 环节 | 结论 | 证据 |
| --- | --- | --- |
| 挂哪 | **`plugins.bundle.config`**，key = 本包的 npm 包名。官方 README 明写「for a bundle's own configuration, shown on the bundle's page between its description and its rows」。`plugins.item` **不能占**——那个 slot 写着「OCCUPIED by the official settings pages, one companion package per host-plane namespace」 | `dsh-client-ui-plugin-manager/lib/types/client/slot-contract.d.ts:139-157` |
| 页面拿到什么 | bundle 页的 props 只有 `{ view: 'summary' \| 'page' }`，**没有 `form`**；行级 `plugins.row.config`（key `包名#rowId`）才有 `form`。所以配置要自己去取 | `lib/client.js:6022`（bundle）vs `:5870`（row） |
| 读 | `ctx.configForms.get('<Loader entry id>')` → `getSnapshot()` 给 `{status, value, base, user, revision, writable}`。本包的 entry id 是 `frontend-skill-atlas`（`cordis.patch.yml` 里那个 `id`） | `dsh-client-ui-settings/lib/types/client/config-form.d.ts:133-137` |
| 写 | `form.mutate([{ op: 'set', path: ['modules','ui'], value: false }], revision)` → `remote.settings.mutate` → `SettingsController.mutate` → `SettingsForms.mutate` → **`configEditor.edit(entry, …)`** → Loader 重整 | `dsh-settings/lib/index.js:488-536`；op 形状见 `SettingsPathOp` |
| 生效 | `applies: 'live'`；`edit()` 在 **Loader reconciliation 完成后**兑现，即热重载，不用重启 | `dsh-settings/lib/index.js:446`、`dsh-config-editor/lib/types/index.d.ts:29-34` |
| **有没有自动表单** | **没有**。`autoGenerate` 只出现在宿主侧包，客户端没有任何 bundle 读它；官方每个页面都是手搭字段（`SettingsValueField` + `SettingsFormModel`）。通用的是**数据层**（上面那条），不是渲染 | 全仓 grep `autoGenerate` 只命中 `dsh-settings` 等宿主包 |
| **`.volatile()` 不能乱加** | `describe()` 会用 `volatileForm(schema)` 过滤：一个 volatile 字段都没有的 entry 不出现在设置里。但给 `z.dict()` 加 `.volatile()` 会**把开关一起弄坏**——实测 schemastery 把它变成 Volatile 引用，`Config({ modules: { ui: false } })` 解析成 `{ modules: {} }`，且不报错。`plugin-test` 现在有断言卡这条（把 `.volatile()` 加回去立刻红） | `dsh-settings/lib/index.js:122-131`、`:418-419`；本机 schemastery 实测 |
| 于是「走通用设置层」行不通 | `volatileForm` 只认 `object` 的子字段与「节点自己标了 volatile」；`dict` 节点既不能枚举子键、标了又会丢值。**结论：本包的 dict 型配置不可能出现在通用表单里**，必须自带 UI + 自带通道 | 同上 |
| 客户端 → 宿主 | 静态安装的包**没有** `host.call`（那是动态半侧 evaluator 的闭包参数）。要走 `ctx.remote.<ns>`：宿主侧写一个 `TypertRemoteService` + `@Remote` 方法，生成 `./typert`，客户端 `ctx.remote.$mount(TYPERT_REMOTE)` 自挂 | `dsh-cordis-client-runner/README.md:32,76`；`dsh-client-ui-plugin-recommendations/lib/client.js:700-727` |
| 客户端产物格式 | **不是 ESM、不是 IIFE**：`window.__ModuleLoader__.load({ id, factory(require){…} })`，`id` 必须等于包名；`factory` 只认模块表里的词（基线含 `react` / `react/jsx-runtime` / `@deepseek-ai/cordis` / `zod` / `ui-slots` / `ui-primitives` 等）。**不需要打包步骤** | 每个官方 `lib/client.js` 第一行；`dsh-client-modules/lib/types/client/manifest.d.ts:9-16,187-212` |

**这条侦察改了实现方案（第二版）**：原计划「宿主开两个包内 RPC + 客户端 `host.call`」不成立（静态包没有那条通道）；第二版「走 `configForms` 通用设置层」也不成立（dict 型配置进不去，`volatile()` 还会丢值）。**剩下的唯一路子是自带通道**：

1. 宿主半侧加一个 `TypertRemoteService` 子类，两个 `@Remote` 方法：`state()`（模块/分区/条数/当前开关）与 `set({ modules, partitions })`（内部用 `ctx.configEditor.edit(entry, …)` 写，写完整份配置 + 校验 + 与 HMR 串行）；
2. 需要 `./typert` 产物（`dsh-typert-loader` 只对导出 `./typert` 的包自动注册），客户端 `ctx.remote.$mount(TYPERT_REMOTE)` 自挂，然后用 `ctx.remote.<ns>.state()` / `.set()`；
3. 客户端半侧手写 `lib/client.js`（`window.__ModuleLoader__.load({ id, factory })`，不需要打包步骤），注册进 `plugins.bundle.config`（key = 包名），用 `React.createElement` 画开关；
4. 元数据（模块/分区/条数，不随开关变）在**构建期**从 store 烘进 bundle（`/* ATLAS:DATA */` 标记由 `build-plugin` 替换）；开关状态从 `state()` 读。

**为什么这一轮没写**：第 2 步要一个 `./typert` 产物，而它本是代码生成器的输出；照抄一份得先摸清它的描述表结构。写完还必须把插件装进 profile 才看得到效果——而当前宿主正被用户使用，装卸会打断会话。**这一步要用户点头再动。**

页面内容【建议，尚未写】：顶部显示总条数 / 已启用条数；模块开关 + 条数 + 状态（planned 灰显不可开）；展开后逐分区开关（按来源，带 tier）；全部打开 / 全部关闭 / 恢复默认。未保存改动的提示由 `mutate` 的 revision fencing 兜住（并发改了会报 `SettingsConflictError`，页面要能重读而不是覆盖）。

【待定】入口仍在「插件」页（`plugins.bundle.config` 就长在那里）。这一轮**没写**：写完必须装进 profile 才能在浏览器里看到，而当前宿主正被用户使用。

---

## 7. 内容：案例、引导、令牌、参考实现

- **案例（cases）**：从书里提取的实战演示。三种形态——
  - 有页图可看（`read_image` 已验证）：refactoring-ui 252 页、designing-interfaces 577、about-face-4 722、inclusive-design-patterns 313；中文三本 605/752/429。合计 **3,650 张页图**。
  - 只有文本但有大量图注：storytelling-with-data（Figure 352 / example 189）、designing-social-interfaces（653）、designing-interface-animation（189）、strategic-writing-for-ux（141）、writing-is-designing（125）。
  - 中文病例（现成 before/after）：语法修辞讲话（病句→改句）、咬文嚼字（错例）、校对手册（条款+示例）。
- **规模估计**：粗筛候选 200–400 条；精做（逐字引文核对 + 复现 + 边界）现实产量 30–60 条。建议先做 **18 条试点**（UI 6 + dataviz 6 + 文案病例 6）。
- **版权边界**：页图**只能看、不能发**；案例 = 逐字引文（图注/正文）+ 我们的文字复现 + 我们自己写的 HTML。不重印书里的截图。
- **案例必须进 `verify-atoms` 的核对范围**（否则引文一定漂）。限制：Refactoring UI 的图注不在文本里（`Figure: 0`），必须看页图；无页图的书只能引叙述，无法核视觉细节。**现状：0 个案例**（`cases/index.json` 的 `cases: []`），所以这条规则还没有生效对象——`verify-atoms` 现在只核对原子，没有案例分支；第一个案例落地时必须同时加这条核对。
- **引导（guides）**：按任务的长文，每步引原子；连接性判断标「（组织方式，我们的判断）」，不新增断言。
- **令牌（tokens）**：type / space / radius / shadow / color roles 的起点值，每个值要么引原子，要么标 `application: true`（应用值，非原书）。这是「许愿式」的下限保障。
- **参考实现（exemplars）**：我们自己写的单文件 HTML，`scan` 0 P0、无外部资源，标注「我们的实现，不是原书插图」。

---

## 8. 研究依据（为什么这么设计）

| 来源 | 结论 | 对设计的影响 |
| --- | --- | --- |
| [Agent Skills 开放标准](https://agentskills.io/home)（Anthropic 2025-12 发布） | 技能 = 目录 + `SKILL.md`；启动只加载 name + description；三级渐进披露；可带 `scripts/`、`references/`、`assets/` | 我们的包按这个目录规范做；DSH 工具是增强层，Claude Code / Codex 可原样用 |
| [best practices](https://agentskills.io/skill-creation/best-practices) | 只写模型不会的；给默认值不给菜单；流程优于声明；`plan-validate-execute` + 验证循环；技能过长反而有害 | 技能正文压到 ≤600（导览 ≤800）；通用设计常识不进技能；闭环写死在启动技能 |
| [optimizing descriptions](https://agentskills.io/skill-creation/optimizing-descriptions) | description 承担全部触发；祈使句、宁可 pushy、≤1024 字符；用约 20 条 query × 3 次测触发率 | 模块技能的 description 要单独做触发评测 |
| [SkillsBench](https://arxiv.org/abs/2602.12670)（87 任务 / 18 配置） | 精选技能 +16.6pp；**≤3 个模块的聚焦技能胜过更大/穷举式包**；小模型 + 技能可追平大模型 | 不建议把 489 条塞进一个技能；模块要少而聚焦 |
| [The Regression Tax](https://arxiv.org/abs/2607.22520)（近 6,000 次运行） | 技能会让本来能过的任务挂掉；三种回归：描述渗透、grounding 位移、verification 位移；**可靠性更取决于 grounding 与 verification，而不是流程指导** | 重心放在「能查回原文」（lookup）与「能被判错」（check），不是 brief 的流程；**planned 模块不装技能**（存在即影响行为） |
| [Vercel 对照实验](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) | 压缩后的常驻 AGENTS.md 100% vs 技能 53–79%；40KB→8KB 仍 100%；原因是技能制造「要不要去看」的决策点，且指令措辞极敏感 | 触发文字放常驻处（工具描述 + 技能 description）；但该实验是「框架新 API」这类小而必知的事实，不等于 32 万字设计知识也该常驻 |
| [Anthropic 进阶工具用法](https://www.anthropic.com/research/advanced-tool-use) | 工具定义可占 5 万–13.4 万 tokens；Tool Search 适合 >10 个工具或定义 >10K tokens；Tool Use Examples 把参数正确率 72%→90% | 3 个工具不需要 Tool Search；工具描述里放一次调用示例 |

---

## 9. 实测数字（供后续对照）

### 9.1 原子

| 口径 | 数值 |
| --- | --- |
| 条数 | **489**（12 域；建议 215 / 约束 274） |
| 正文（去 frontmatter） | **323,494 字符**（中文 189,632 = 58.6%）≈ **223,000 tokens** |
| 含 frontmatter | 535,470 字符 / ≈ 972 kB |
| 单条平均 | 正文 **662 字符 ≈ 450 tokens** |
| `title + summary`（简报层） | **16,049 字符 ≈ 15k tokens**（无一条 summary 为空） |
| 体征 | 34,897 字符（489 条全有，均 71 字） |
| `dist/` 全部 md | 398,027 字符（104 个文件） |
| 4 个手写 pack | 12,530 字符（约为原文的 1/26） |

### 9.2 会话里现有技能的实测（用作标准参照）

| 技能 | 正文 | 附带 |
| --- | --- | --- |
| `agent-experience` | 447 tokens | 无 |
| `cordis-composition-reference` | 625 | 1 reference |
| `editing-cordis-compositions` | 1,372 | 无 |
| `cordis-plugin-development` | 1,918 | 6 references + 2 套 templates |
| `diagnose-windows-sandbox-acl` | 1,685 | 1 个 44 KB 脚本 |
| `office`（未装本 profile） | **199** | 1 reference |
| `office-xlsx` | 1,116 | 无 |

- frontmatter 一律只有 `name` + `description`。
- 5 个技能的 description 合计 1,416 字符 → **常驻约 800–1,400 tokens**；这是模块数量不能无限扩张的原因之一。

### 9.3 环境事实

- 本机 DSH 是 **0.2.2-rc.1**；`plugin/package.json` 的 peer 依赖已对齐到 `dsh-tools` / `dsh-skill` **0.2.2-rc.1**（2026-11-15 升级前锁的是 0.2.1-rc.5），`plugin-test` 里装的是同名 devDependencies，能真的 import 插件入口。
- 本机**没有 git**（不在 PATH），仓库无版本控制；重构前必须做仓库外快照。
- 当前 profile `web` 的 bundles 里没有本插件（未安装）。

---

## 10. 明确不做（这一轮）

- 不做审美评分、不生成「美度分」。
- 不补 `render` 探针（97 条按「体征」交人验收，这是分工）。
- 不重印书里的页图/截图。
- 不做独立 MCP server（等 CLI/外部客户端有需求再说；core 已为其留好边界）。
- 不抓新书（UX/动效先用现有语料：About Face 4、Designing Interfaces、Inclusive Design Patterns、Designing Interface Animation）。

---

## 11. 未定事项：已全部拍板（2026-11-15）

1. **设置页入口** → 定了：**「插件」页的 `plugins.bundle.config`**，key = 包名（不是 `plugins.item`，那个 slot 被官方页面占着）。**页面本身尚未写**——`Config` 与热重载已通，但通用设置层接不住 dict 型配置（见 §6），必须自带 typert remote；那一步要装进 profile 才能验证，等用户点头。
2. **`planned` 模块** → 灰显不可开：`isReady()` 只看 `status`，代码里没有「打开计划中模块」这条路径；`brief` 会说明「计划中，本库没有出处」。它们**不装技能**。
3. **启动技能是否强制** → 不强制（保留 §3.5 的理由）；但它是唯一带「三件必做的事」的技能，模块导览的正文各自也写了怎么用。
4. **模块导览技能先点亮几个** → **全部 7 个**（用户原话「每个模块一个导览技能」）。常驻成本实测：8 个 description 合计 **1,377 字符 ≈ 1.1k tokens**（原先估的 2.4k 是错的，实际不到一半）。
5. **场景配方** → 本轮不做，理由见 §2.4。
6. **域标签抽查** → 已做，见 §2.4。
7. **版本** → `plugin/package.json` 定为 **0.7.0**（`tools` 四批共 70 条 + 8 条扫描规则 + 13 份框架/工具文档来源；0.7.0 尚未发布，第四批并进来没另起号）；下一个 minor 留给可视化设置页。

---

## 12. 相关的既有裁决（本次讨论中确认，不重复展开）

- **A11Y-16（站点级配色偏好开关）**：**收，作为建议**。该原子已存在（`stance: suggestion`、`scope: [web, reading]`、`confidence: low`），本次只是把它从「待裁决」结项。
- 建议与约束两条轨、许可切分（代码 GPL-3.0-or-later / 内容 CC-BY-SA-4.0 / 引文不授权）、`verify-atoms` 逐字核对、`gates.mjs` 一条命令：全部沿用，不改。
