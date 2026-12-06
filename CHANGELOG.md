# 变更记录

格式按 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)；版本号按语义化。库的版本跟 `plugin/package.json` 走。

## [0.8.0] — 2026-12-05

### 新增

- **设置页（插件第一次有界面）**：`Settings → LLM 前端技能图鉴`。浏览器那一半是新的 `adapters/dsh/client.mjs`（`dsh.client` + `exports["./client"]`），走宿主的 `ctx.configForms` 读写配置、`ctx.slots` 注册 `settings.section`，不引第二份 React、只用主题令牌。页面上能改三件事，都是**就地生效**：
  - **知识库地址**（`libraryPath`）：留空用包内 `references/`；填仓库克隆的绝对路径就能跟随更新而不必重装。`getStore()` 改成按目录分键缓存，换地址立刻读新的。
  - **默认决定条数**（`defaultMax`，8–15，出厂 12）：`atlas_brief` 没收到 `max` 时用它。
  - **模块开关**（`modules`，逐模块）：关掉的模块不再出现在技能列表，条目也查不到。
  - 页面还说明了「还有一档 `partitions` 只能在 `cordis.patch.yml` 里改」，以及四档授权的界线。
- **配置字段全部改成 `.volatile()`**：DSH 设置面板只投影 volatile 字段，非 volatile 字段在界面上不存在。于是取值必须 `.get()`——`lib/index.js` 里统一走 `readConfig()`，`plugin-test` 加了「每个字段都 volatile」与「经 get() 取值不丢」两条断言（旧代码注释里那条「别加 volatile」的结论是**读法**错了，不是 schemastery 的 bug）。
- **官方热更新链路**：`dsh.client` + `tools/watch-plugin.mjs`（`pnpm dev:plugin`）。浏览器那一半由 `dsh-client-hmr` 按包入口产物的 mtime/ctime/size 推送并原地换掉插件；Host 那一半由 `dsh-hmr` 在下次 profile 重组时换模块。watcher 负责「源码 → `plugin/`」这一段。
- **42ANS WORKSHOP 标识**：`assets/brand/`（横版深色、横版浅色、README 用的透明底横版 `logo-horizontal-banner.svg`、细线标志、小尺寸实心）。设置页顶部用横版（`currentColor` 跟主题走）、设置导航用实心标志；两份 README 改用 markdown 图片直接引 `logo-horizontal-banner.svg`（透明底、黑色、比一级标题大一点）。构建期把 logo / 模块表 / 计数 / 版本号注入 `lib/client.js`，替不进去直接报错。

### 变更

- **许可证条文补全「或更高版本」**：`LICENSE.md` 新增 §1.2，把两份许可的出口分开讲清楚——代码的 `GPL-3.0-or-later` 是 SPDX 标识自带的「或更高版本」；内容走 CC-BY-SA-4.0 §2(a)(5)(B)，**改编版**可以按更高版本分发，逐字副本仍按 4.0。同节写明「GPL v4 / CC-BY-SA 5.0 是否存在」属于**发布时要重核的事实**，不写死在正文里。
- **品牌边界单列**：`LICENSE.md` §8 与 `NOTICE` §7 写明 `assets/brand/` 不在 GPL/CC-BY-SA 范围内、出现在包里是署名不是授权、fork 要换名字与标识。
- **中文显示名统一为「LLM 前端技能图鉴」**：设置页导航与标题、插件列表标题（`locale/zh.json` 的 `meta.title`）、两份 README 的一级标题。仓库目录、npm 包名（`dsh-skill-frontend-atlas`）与技能 id 不动——那些是标识符，不是显示名。
- **插件包体积预算 3.5 → 3.7 MB**：加的是 `lib/client.js`（25 KB）与 `assets/brand/*.svg`（约 17 KB），都是代码，不是内容。
- **面向用户的文案按 humanizer 过了一遍**：用 `blader/humanizer` v4.0.0（英文）与 `op7418/Humanizer-zh`（中文）逐条审了根 README、包 README、`eval/README.md`、`cases/README.md`、两份 `locale`、设置页与三个工具的描述、10 个技能正文、模块登记表、`dist/` 模板。改动集中在三类：量词与指代不搭、行话当解释、电报体。例：`{n} 处来源` → `{n} 个来源`（数的是 63 个登记来源，不是引用位置）、`填一份…绝对路径` → `填…绝对路径`、`没写的模块 = 开` → `没写的模块视为开启`、`没有落地文件时用` → `没有文件可扫时用`。英文侧同时补回两处被翻丢的限制：`绝对路径` 与 `本仓库`。根 README 判为作者本人的声音，一字未动——命中的多是 humanizer 第 1/2/3/8/19 条「该保留」的情形，第 45 条也明说不要为改而改。`dist/AGENTS.md` 因模板措辞从 ≈1447 涨到 ≈1449 tokens，README 里的自称同步改了。
- **溯源口径与 `wheel` 档对齐**：库里有 19 条约束（`WEB-01`–`03` 3 条、`DS-*` 12 条、`VALE-01`–`04` 4 条，全部是 `stance: constraint`）出自业界公开的规则集，不是书或官方规范，但三处简介都写成「每条知识都能翻回书或官方规范」。改成「每条**建议**翻回书或官方规范；约束另可来自业界公开的规则集」——和 `lint-atlas` 的 A3（建议只能来自 `book`/`guideline`/`standard`）与 `one-furnace` §2.7 的表格一致。改了包 README、设置页 `intro`、两份 `locale` 简介、`adapters/dsh` 与根的 `description`、`dist/llms.txt` 模板，根 README 的「任意一条都能看到出处页码」补了「少数引的是规则集、给的是条款链接」。
- **英文设置导航改回 `LLM frontend atlas`**：标题仍是 `LLM frontend skill atlas`，但导航栏放不下一行完整标题；中文侧 `nav` 与 `title` 相同是「LLM 前端技能图鉴」短，英文不是。

### 修复

- **`plugin-test` 的两条旧断言**：`Config` 那条原来直接读属性，volatile 化之后读法必须改成 `.get()`；体积断言恰好卡在 3.50 MB 边界。
- **插件列表里显示的是 npm 包名**：根因是 `package.json` 没导出 `./locale/*.json`，DSH 读不到 `meta.title` 就静默退回包名。补上导出后列表标题走 `locale/`，`plugin-test` 也加了一条断言盯它。
- **`DOCS` 里的数字**（顺带）：`README.md` 的结构块还写着「11 个模块（8 就绪 + 3 计划中）+ 50 个来源 / 81 张表」与「scanner 123/123」，实际是 9 个已装技能的模块 + 2 个计划中 / 63 处来源 / 96 张分区表 / 127 条扫描规则。
- **发布物 README 的两处旧文案**：包 README（→ `plugin/README.md`）里设置页入口还写着「Settings → 前端技能库」，实际导航名是「LLM 前端技能图鉴」；同一段的「共 105 张」把 9 份 `index.md` 也算进了分区表，实数 96 张。
- **两份人复核入口的数字停在旧快照**：`docs/research/review-batches/` 用 `node tools/review-packet.mjs` 重生成（447 → **729** 条待复核、15 → **25** 个批次、冲突 33 → **39**），`docs/research/review-queue.md` 用 `node tools/review-queue.mjs` 重生成（645 → **729** 条原子、带风险信号 385 → **408**）。两份都是生成物，改完不重跑就会把旧队列指给下一个复核的人。
- **根 README 的「没有一家同时做到四件事」与同节的五列表格对不上**：改成「这五件事」。表里每一行（avoid-ai-design / GOV.UK / WAI-ARIA APG / stop-slop）至少缺一列，而本项目的列也正好是五列——「四件事」是 `research/upstream` 里另一套口径（ID + 严重度 + 检测态 + 修法），搬进 README 就成了读者对不上的话。

## [0.7.0] — 2026-12-02

### 新增

- **`tools` 第四批（+9 条，共 70 条）**：
  - **补回上批欠的一条**：`TOOL-62`「工作区成员要在 `pnpm-workspace.yaml` 的 `packages` 里声明」——两句原文都带反引号，上批被我自己的过严禁令挡掉了；禁令撤掉后逐字照抄即成。
  - **tsconfig（+4）**：`moduleResolution: "bundler"` 的适用对象与扩展名差别、`paths` 不改写 `tsc` 输出所以别名要两边配、`baseUrl` 是给 AMD 加载器的（TypeScript 4.1 后 `paths` 不再需要它）、`verbatimModuleSyntax` 下「带 `type` 的整个丢掉、不带的一律留着」。
  - **ESLint 9 flat config（+4）**：`eslint.config.js` 放项目根且导出数组、`.eslintrc` 在 v9 默认不加载（不是删除）、`ignores` 只有独立成对象才是全局忽略、`files`/`ignores` 用 minimatch 且相对配置文件求值。
  - **两份文档快照**：`eslint-docs`（`v9.39.5`，MIT）、`typescript-docs`（该仓默认分支 `v2`、无版本 tag，按 `v2@bfee36f9` 钉，文档 CC-BY-4.0）。上游许可表 73 → 75 条。
  - **放弃一条**：原计划「`jsx` 设 `react-jsx`，否则每文件手写 `import React`」——`jsx.md` 没有能支撑「automatic runtime 不需要 import React」的原文，整条不写，不拿常识补。
- **`tools` 第三批（+29 条，共 61 条）**，两件事一起做：
  - **补现有 5 份文档没挖的部分**：Next 15（`route.ts` 按方法名导出、`metadata` 只从 Server Component 导出、`error.tsx` 必须是 Client Component）、React 19（`ref` 当普通 prop、`use()` 的三个前提、表单 Action 与 `useActionState`）、Playwright（截图基线的环境依赖、`storageState` 复用登录、用例之间不共享状态）、Vitest（`vi.mock` 工厂的提升陷阱、假定时器要在 `afterEach` 还原、`test.projects` 分环境）、pnpm（`workspace:` 协议、`--filter` 选包、`catalog:` 集中版本）。
  - **三块新来源**：**axe-core / @axe-core/playwright 4.14.1**（测试里扫无障碍：断言 violations、`withTags` 必须带 AA、排除区域要写理由、axe 只覆盖可机器判定的那部分、`incomplete` 与 `violations` 分开处理）、**Lighthouse CI 0.16.1**（`lighthouserc` 三段分工、断言键与 `error` 档、`error`/`warn` 分档、多次跑取中位数）、**Tailwind CSS 4**（只写 `@import "tailwindcss"`、配置进 `@theme`、Vite 用 `@tailwindcss/vite`、浏览器基线、任意值里的变量改圆括号）。
- **四份文档快照**：`axe-core-docs`、`axe-playwright-docs`（均 `v4.14.1`）、`lighthouse-ci-docs`（`v0.16.1`）、`tailwind-docs`（该仓 0 tag，按 main + snapshot 记）。上游许可表 69 → 73 条。
- **4 条扫描规则**：`TOOL-33`（`route` 文件导出 default）、`TOOL-34`（`'use client'` 文件里导出 metadata）、`TOOL-35`（`error` 文件第一条语句不是 `'use client'`）、`TOOL-49`（`withTags` 里没有 AA 标签）；`scan-test` 123 → 127 组。
- **扫描器的 fixture 支持目录形式**（`<ID>-violating/<name>.ts`）：要按文件名判的规则（`route` / `error` 这类）没法用 `.html` 表达。

### 修复

- **新原子不重建索引就等于零命中**：`scanText` 的 `push()` 用 `dist/atoms.json` 过滤（防空口造规则），索引没重建时新规则一条都不报——三条新规则的 fixture 全「未命中」。教训：改完规则先 `build-atlas` 再 `scan-test`。
- **`atlas_brief` 把「这次没选中」说成「本库没有出处 / 没装」**：装上后第一次调用就撞上——用户明明装着 a11y，却被列进「本库没有出处的部分」。改成单列一段「本次没选中的模块（都装着、也有出处，只是没进这份 brief）」；`atlas_check` 的同一类文案改成「这次没扫的模块」。
- **包的 README 数字落后三批**：`adapters/dsh/README.md` → `plugin/README.md` 还写着「8 个技能 / 7 个模块导览 / 81 张表」，实际是 10 / 9 / 105（漏了 `perf-security` 与 `tooling`）。`selfcheck` 不查发布物 README，所以三轮没被发现。

### 变更

- 原子 691 → **729**（建议 314 / 约束 415），登记来源 57 → **63**；`scanner` 123 → **127**、`judgment` 446 → **480**；机器腿 134 / 按体征判 595。`tools` 域 32 → **70**，分 13 个来源分区。
- **版本闸改成范围**：`peerDependencies` 的 `dsh-skill` / `dsh-tools` 从写死的 `0.2.2-rc.1` 改为 `>=0.2.2-rc.1 <0.3.0-0`，并补同范围的 `engines.dsh`；`cordis` 放宽到 `^4.1.0`。钉死会让每次 DSH rc 升级都装不上。

## [0.6.0] — 2026-12-01

### 新增

- **`tools` 第二批（+18 条，共 32 条）**：Next.js 15（Server/Client Components 的默认值与边界、`NEXT_PUBLIC_`、`next/image`）、Vitest 3（devDependency、测试文件名、DOM 环境、覆盖率提供者、CI 里用 `vitest run`）、Playwright 1.55（脚手架、`webServer`、不用 `waitForTimeout`、定位器优先 role/label、trace）、pnpm 10（`-D`、`dlx`、`--frozen-lockfile`、依赖必须声明）。
- **四份官方文档来源**：`next-js-docs`（v15.5.0）、`vitest-docs`（v3.2.4）、`playwright-docs`（v1.55.0）、`pnpm-docs`（10.x 目录）。上游许可表 65 → 69 条。
- **1 条扫描规则**：`waitForTimeout(`；`scan-test` 122 → 123 组。

### 修复

- **`verify-atoms` 的轮子白名单不认 `.mdx`**：Next.js 文档全是 .mdx，4 条引文被误判 mismatch。白名单补 `mdx`/`markdown` 后 0 mismatch。

### 变更

- 原子 673 → **691**（建议 298 / 约束 393），登记来源 53 → **57**；`scanner` 122 → **123**、`judgment` 429 → **446**；机器腿 130 / 按体征判 561。

## [0.5.0] — 2026-12-01

### 新增

- **`tools` 模块开张（9 个就绪模块）**：14 条 `TOOL-01…14`，新域 `tools`，新技能 `tooling`。只收官方文档写明的「当前版本怎么写对 / 哪个 API 被移除」，不收选型偏好（没有可引用的人写资料）。
  - 脚手架与入口：Vite `--` 转发、`npm create vue@latest`、新 React 应用从框架起步、`index.html` 是入口。
  - Vite：`%PUBLIC_URL%`、`public/` 根绝对路径、`VITE_` 前缀、`base`、生产默认 Baseline。
  - Vue 3：`<script setup>`。React 19：`createRoot` / `hydrateRoot` / 去 `propTypes`·`defaultProps` / ref 替 `findDOMNode`。
- **三份官方文档来源**：`react-19-docs`、`vite-docs`（钉 tag `v7.1.0`）、`vue-3-docs`，快照在 `sources/framework-docs/`（不发布）。上游许可表 62 → 65 条。
- **4 条扫描规则**（`core/scan/rules/tools.mjs`）：`%PUBLIC_URL%`、非 `VITE_` 的 `import.meta.env`、`ReactDOM.render(`、`.propTypes =`；`scan-test` 118 → 122 组。
- **一条新闸门**：`selfcheck` 强制 `tools` 域每条带 `framework@version` 与 `snapshot` 日期。

### 变更

- 原子 659 → **673**（建议 297 / 约束 376），域 13 → **14**，模块 8 → **9** 就绪（`i18n` / `arch-state` 仍 planned），技能 9 → **10**，登记来源 50 → **53**。
- `scanner` 118 → **122**、`judgment` 419 → **429**，机器腿 129 / 按体征判 544。

## [0.4.0] — 2026-11-27

### 变更

- **判定口径改了（2026-11-27，用户裁定）**：不再把「人工复核」当环节。判定只有 符合 / 不符合 / 判不了，判不了二分（不适用记 N/A；体征不可观察记原子缺陷）。`0/659 reviewed` 不再是缺口，可信度 = 引文射程 × 体征可执行性。原话与三条推论进 `CHARTER.md`「判定」，`STATE.md` §49 记改动面。
- **`ETS-04` 从 `judgment` 转成扫描规则**：判据取自它自己的体征（相邻两档字号只差 1–2px），`core/scan/rules/typography.mjs` 新增规则 + 一对 fixture，`scan-test` 117 → **118 组**。这是「按体征判一次 → 判出来的轻判据转成探针」这条路的第一个产物。
- 数字：`scanner` 117 → 118、`judgment` 420 → 419、机器腿 136 → 137；原子总数不变（659）。
- **文档对齐**：`CHARTER.md` / `STATE.md` §1·§2·§3.3·§5 / `HANDOFF.md` / `ROADMAP.md` §0 / `README.md` / `detectability.md` 里的「交人验收、人工复核、只能人看」全部改口。顺手修掉四处漂移：README 模块数「7 就绪 + 4 计划中」→「8 + 3」、HANDOFF 闸门「15/15」→ 12/12、plugin 体积 799 文件 → 840 文件、`selfcheck` 一条匹配 `N 本书` 的断言早已静默失效（README 措辞变成「N 个登记来源」）——已拆成「登记来源数 / 有文本来源数」两条活断言。

### 新增

- `atlas/copy/GBP-01…14`：GB/T 15834—2011《标点符号用法》14 条（扫描件转录，61 条笔记）。`copy` 域 113 → 127，原子 645 → 659，资料 11,742 页 / 2,651 条笔记。
- `verify-atoms` 新增汉字二元组覆盖率（中文扫描件走 OCR 时逐字比对必然失败），阈值 85%，标 `≈ ocr-words`。

## [0.3.0] — 2026-11-15

### 新增

- **两级知识结构**：一级**模块**（按能力域切，原子唯一归属）、二级**分区**（按来源切，可跨模块重复）。7 个就绪模块 `ui` 142 · `copy` 103 · `a11y` 87 · `ux` 88 · `dataviz` 31 · `system` 19 · `motion` 19 + 4 个计划中（`i18n` / `perf-security` / `arch-state` / `tools`）。原子仍 489 条，一条没丢。
- **技能拆成 8 个**：启动技能 `frontend-design`（路由 + 三件必做的事 + 五条禁令）+ 7 个模块导览技能。模块导览的正文里 `<!-- ATLAS:INDEX -->` 在 `get()` 时换成**当前开关下**的目录；59 张分区表 + 7 个模块目录（共 66 个文件）在 `skills/<技能>/tables/` 与 `skills/<技能>/index.md`（ID 字母序）。
- **三个工具**：`atlas_brief`（8–15 条决定 + 出处 + 本库没有出处的部分）、`atlas_lookup`（≤3 条原文 / 1 个案例，被卸载的分区直接拒绝）、`atlas_check`（源码扫描 + 修法 + 「还有 N 条只能人看」）。
- **`core/` + `adapters/` 分层**：`core/` 20 个文件纯 Node ESM、零 `@deepseek-ai` 依赖；`adapters/dsh/host.mjs` 只做胶水。`plugin/` 变成纯产物，`lib/core/` 与 `core/` **逐字节一致**。
- **插件配置**：`modules` / `partitions` 覆盖值（没写 = 开），写入 profile 后 Loader 热重载，技能目录与工具结果立刻按新开关生效。
- **新闸门**：`build-tables --check`（表/目录/store 三方一致）、`core-purity`（core 零宿主依赖 + vendored 逐字节）；`plugin-test` 现在能真跑三个工具、真验目录裁剪与配置闸门，并装了 `dsh-tools` / `dsh-skill` / `schemastery` 作为 devDependencies。闸门 10 → **15** 步。
- **新结构带来的「会悄悄过期」的地方，都补了断言**：`selfcheck` 现在把 README 里 7 个模块条数逐个对回 `modules/*.json` 与 `atlas/`（相加必须等于 489），把启动技能的模块路由表对回就绪/计划中模块（计划中的技能名不许出现、提到的技能必须有目录），把「N 道闸门」对回 `gates.mjs` 的 `plan()` 实际步数（12 道校验 / `--fix` 15 步 / `--browser` 13 道）；`plugin-test` 现在证明**关掉的分区记得 ID 也查不到**（表裁剪只是不容易看见，工具拒绝才是权威）。

### 变更

- **域标签抽查**（4 个子代理逐条判 489 条）：确定错放 **26 条**，已改域并搬文件。`component` 全域迁到 `ux`；`SOC-19…23` 从 `system` 迁到 `ux`；`PUNCT-01…06` 从 `copy` 迁到 `typography`；`IDP-14/15/16/19`、`FLUENT-35`、`USWDS-02` 等一批语义条目迁到 `a11y`。
- **`tools/scan/` → `core/scan/`**：扫描引擎变成纯函数库（`scanText(file, text, atomById)`），CLI 拆到 `core/scan/cli.mjs`；`tools/scan.mjs` 与插件里的 `scripts/scan.mjs` 都只剩一个壳。
- **`frontend-design` 之前是 `ui-design` 一个技能包打天下**——现在 `ui-design` 只是 UI 模块的导览，入口职责归 `frontend-design`。
- `llms.txt` 预算 380 → 500 tokens（多了「模块 → 技能」路由表）；技能正文预算 900–1300 → 280–1000（拆分后正文只留路由与 3–5 条硬规则）。

### 已知问题

- `clreq` 的 `source_tier` 自相矛盾（standard 13 / book 6 / guideline 3），本轮不动，`build-tables` 每次会打印提醒。
- **可视化设置页尚未实现**：`Config`（`modules` / `partitions` 覆盖值）与 Loader 热重载已通，改 profile 即生效；客户端半侧待写。契约已两次核实并写进 `docs/architecture/modularization.md` §6：挂载点是**「插件」页的 `plugins.bundle.config`**（`plugins.item` 被官方页面占着）；GUI **没有**schema 驱动的自动表单；客户端半侧拿不到 `host.call`，只能走 `ctx.remote.<ns>` 自挂 typert remote；而通用设置层接不住 dict 型配置（`describe()` 会把它过滤掉，给 dict 加 `.volatile()` 又会把开关值丢掉——这条有断言卡着）。
- **`core/select.mjs` 的报错分得更细**：点名一个计划中的模块，现在说的是「还是计划中的，没有条目可查」而不是「没有这个模块」——后者会让模型换个名字再试。

## [0.2.0] — 2026-11-15

### 新增

- **中文语病与标点 13 条静态检查**（`tools/scan/rules/cn.mjs`）：来源是《图书编辑校对实用手册》（第五版）上编第三章「语法规范」与第四章「标点符号用法规范」。语法 7 条（`GRAM-01`–`07`：缺主语的「通过…使…」、两对关联词错配、约数叠用、数量词加「们」、减少用倍数、「二次」该写「两次」），标点 6 条（`PUNCT-01`–`06`）。
- **22 条中文原子**：`CN-12`–`CN-19`（语法修辞讲话 8 条，搭配 / 生造 / 堆砌 / 歧义 / 两面词 / 主语迁移 / 赘余 / 苟简）、`GRAM-01`–`07` 与 `PUNCT-01`–`06`（校对手册 A 档 13 条，全部 `detect: scanner`）、`YW-01`（咬文嚼字 1 条，褒贬词别用反）。中文相关原子 15 → 37，中文 scanner 规则 2 → 15。
- **`packs/chinese-copy.md`**（33 条）：中文特有的毛病按「先删 / 再改 / 最后校」三节排。此前这 19 条只有 `atlas/` 里有，模型按 `SKILL.md` 读包时读不到。
- **`tools/gates.mjs`**：一条命令跑完十二道闸门（引文 / lint / dist / plugin / 数字 / 覆盖 / 扫描 / 插件 / 许可 / 上游，外加两次重建）。`--fix` 先重建 `dist/` 与 `plugin/`，`--browser` 再加 `render-check --selftest`。把「哪几道闸门」写进工具，比写进人脑可靠——2026-11-15 就是漏跑重建、只用 `--check` 过的。
- **70 条静态检查**（`tools/scan/rules/*.mjs`，按域拆九个模块：typography / copy / component / a11y / dataviz / color / layout / motion / system）。扫描器因此从 32 条涨到 102 条，每条都配一对 fixture。
- **`tools/scan/core.mjs`**：公共解析层（颜色、DOM 粗解析、CSS 块与声明、可见文本、CJK 占比、色板）。规则只依赖它，不再各写一版解析。
- **`tools/scan/registry.mjs`**：规则登记处；一条规则崩了只让这条失效（`safeRun`），并记进「跳过的检查」。
- **`tools/render-check.mjs`**：7 条要真渲染才判得了的检查（`WCAG-01/02` 命中区、`CLREQ-06` 拆行、`TYPO-03` 小屏行高、`SPC-01` 边距叠加、`A11Y-02` 轮播自动推进、`USWDS-08` 错误态标题）。做法：本地服务把页面喂给 headless Chrome，宿主页里并排 1280/375 两个 iframe，探针量完 POST 回来。`--selftest` 跑 7 组用例。
- **`tools/detect-coverage.mjs`**：把「`detect` 是声明还是承诺」变成不变量——`scanner` 一条不许悬空，`render` 报缺口数。
- **`eval/cases/orders-admin.json`**：实战 case——一句提示词 + 一份订单数据，没有任何设计说明。

### 变更

- **更名（2026-11-15）**：项目从「LLM UI Skill Atlas」改为「Frontend Skill Atlas for LLM」。根包 `llm-ui-skill-atlas` → `frontend-skill-atlas`，插件包 `dsh-skill-ui-atlas` → `dsh-skill-frontend-atlas`，cordis provider `ui-atlas` → `frontend-atlas`，产物回执 `<!-- ui-atlas: … -->` → `<!-- frontend-atlas: … -->`，`dist/`、`plugin/` 全部生成物重算。**技能 id 仍是 `ui-design`**：那是会话技能目录里的接口，不随项目名改；0.1.0 条目里的旧包名是当时的记录，保留不改。
- **校对手册按 A 档处理**：只读第三章语法规范与第四章标点两章，判据做成 scanner 规则，**不录成原子**；下编转载的国标不作为判据（可能滞后于现行版本，以国标原文为准）。未判的那几类（词性误用、一面多面、歧义杂糅、并列词语与并列分句的界线、引号内外句号）写进 `tools/scan/rules/cn.mjs` 的头注释，让缺口可见。
- **`packs/copy-voice.md` 的 3 处 `DS-04` 换成 `CN-01`/`CN-14`**：DS-04 早在 2026-11-13 撤下（`atlas/_inbox/REJECTED-DS.md`），包里引用一直悬空，`atoms` 46 → 47。
- **插件体积预算 2 MB → 2.5 MB**：489 条原子 + 4 个 pack 之后 1.99 → 2.09 MB。预算量的是「打包面有没有失控」，不是「内容该不该长」。
- **81 条「声明了但没人判」逐条判定完了**：70 条 T1 → 静态检查，7 条 T2 → 渲染检查，4 条 T3 → `detect: judgment` 并把理由写进原子的「证据与边界」。判定表在 `docs/research/detectability.md`。
- **`tools/scan.mjs` 从单文件拆开**：内联 32 条保留，新规则走 `tools/scan/rules/`；`scan-test` 与 `selfcheck` 现在同时认两处来源。
- **渲染用例单独放 `eval/fixtures/render/`**：混在 `eval/fixtures/` 顶层会让静态回归把它们当成「未实现的 scanner 规则」。
- **引导改成「第 0 步」**：`skills/ui-design/SKILL.md` 的路由表从 3 个包扩成按特征逐条列（dataviz / motion / icon / system / a11y 等），写明「读完再动手」；新增回执 `<!-- ui-atlas: 用了哪些 ID -->`，写不出来就是没读。`dist/llms.txt`、`AGENTS.md` 带同一句闸门，`packs/` 每个包尾部回指第 0 步表。
- **L1 预算 1200 → 1300 tokens、L0 300 → 380**：闸门与路由表约占 150 tokens，换来 L2 真正被读。2026-11-15 中文包加进来时又顶到 1308，删掉重复的一行路由才回到预算内。
- **对照实验工具化**：`tools/eval-prep.mjs`（建两个除插件外完全对称的 profile，并比对 `--dump-config` 的 id 集合）、`eval-run.mjs`（同一提示词、仓库外工作区、各跑一次）、`eval-measure.mjs`（结构剖面 + 扫描命中 + 从会话日志解出「读了哪些文件」+ 产物回执 → `report.md`）。case 在 `eval/cases/*.json`，产物在 `.eval/`。
- **`tools/shot.mjs` 支持 `--frag` / `--click` / `--wait`**：hash 路由与「点一下才出现」的界面也能截。
- **`tools/structure.mjs` 可被 import**：`profile()` 返回对象，CLI 输出不变。

### 修复

- **`verify-atoms` 量不了数字夹在中间的 OCR 引文**：「约 5 分钟许」这类引文在扫描件里永远 mismatch——OCR 在每个字、标点、数字之间都插了空格。`norm()` 现在把「非 ASCII 与数字/拉丁字母相邻处」的空白也当抽取产物。顺序有讲究：这一步必须排在「全角引号与连接号折成 ASCII」**之后**，提前做会让页面里的 `—` 和引文里的 `-` 变成两个形状，一批英文引文集体报错（这次踩过，当场回退重做）。
- **`build-atlas --check` 从不比对 `dist/` 内容**（2026-11-15）：它只校验 token 预算，所以 `skills/ui-design/SKILL.md` 改成 456 条之后，`dist/` 与 `plugin/` 里那两份**一直写着 447**，十道闸门全绿。现在先把 32 个产物算进内存再落盘，`--check` 逐个比内容（`atoms.json` 去掉每次都变的 `generated`），并报出 `dist/` 里源中已不存在的多余文件。
- **插件对外的简介写着过期数字**（2026-11-15 接手时查出）：`plugin/package.json` 与 `plugin/locale/{zh,en}.json` 的 description 一直写「407 条」，真实是 456。这三处是手写文件（`build-plugin` 明说不碰），十道闸门里没有一道量过它们，而它们正是装进 profile 后模型和用户在插件列表里看到的第一句话。已改成自算的数字，并在 `selfcheck` 加「插件简介」断言（三处 `N 条 / N sourced entries` 必须等于原子总数），用临时改回 407 验证过会红。
- **`selfcheck` 新增「技能正文的原子总数」断言**：`N 条里这里只有` 必须等于真实条数，`skills/`、`dist/skills/`、`plugin/skills/` 三处都查——产物过期时至少有一个人报错。
- **`llms.txt` 进插件后路径不全**：`tells/catalog.md`、`AGENTS.md`、`atoms.json` 没有被改写成 `references/…`，模型会去包根找不存在的目录。
- **插件里的扫描器找不到表**：路径改写把 `path.join(..., 'atoms.json')` 里的字面量也改了，插件里拼成 `references/references/atoms.json`；改写现在跳过引号前的 token。
- **`README` 的 token 数与扫描条数过期**：≈1420 → ≈1428、≈295 → ≈370、「18 条静态检查」→ 32 条（本轮再改到 117）。
- **`STATE.md` 的现状表与域分布停在 407 条**：已按 `selfcheck` 复算改正。

### 说明

- **489 条原子（建议 215 / 约束 274）、12 域、23 份书与规范、6,797 页 / 2,242 条笔记**；`verify-atoms` 489/489。
- **117 条 `detect: scanner` 全部有实现**（`detect-coverage` 守成不变量）；104 条 `render` 里 7 条有探针，其余交人验收（按原子的「体征」逐条看），不补探针——这是分工，不是欠账。
- 全部原子仍为 `review: unreviewed`——机器能验引文，验不了「这条该不该存在」；复核材料已按风险排好（`tools/review-packet.mjs`）。
- **中文语料仍是最薄的一环**：37 条原子、15 条规则，来源是六本用户提供的电子书与两本扫描件。扫描件的引文以页面图为准，OCR 只当索引；《咬文嚼字》只当索引，不作规则来源（理由见 `docs/research/absorb-cn-books.md` §8.4）。

## [0.1.0] — 2026-11-13

第一个可安装的版本：知识库 + 许可边界 + DSH 插件。

### 新增

- **DSH 插件包** `plugin/`（`dsh-skill-ui-atlas`）：bundle patch + cordis 插件，注册一个 `ui-design` 技能提供者。`list()` 只读 frontmatter，`get()` 才读正文；rank 用 bundled 级别，用户自己的同名技能优先。
- **`tools/build-plugin.mjs`**：把 `dist/` 与 `atlas/` 组装成插件包，改写全部相对路径（`packs/…` → `references/packs/…`），排除 `_inbox` 与内部研究材料；`--check` 检查产物与源是否同步。
- **`tools/plugin-test.mjs`**：不依赖 DSH 的契约测试——模块导出、provider 注册、候选字段、正文逐字、正文路径存在、`files` 白名单覆盖、体积预算、法律文本齐备。
- **`tools/license-check.mjs`**：协议正文指纹、切分表覆盖每个顶层目录、研究目录不出现在任何发布物与 `files` 白名单、每个 dist md 带 SPDX、`.gitignore` 覆盖研究目录。
- **`tools/vendor-licenses.mjs`**：把 37 个上游判成三档（可引用+可改编 / 仅可引用 / 仅可借鉴思想），产出 `docs/research/upstream-licenses.md`；`selfcheck` 反过来卡原子。
- **`tools/review-packet.mjs`**：把「复核 0/447」变成能坐下做完的活——按风险分批（15 批 × 30 条），每条只留断言、逐字引文、出处与一行勾选。
- **`lint-atlas` 新增 A17**：正文里所有 `IDP-05` 形式的交叉引用必须真实存在（曾有一条引用不存在的 `WCAG-15`，所有闸门都没响）。
- **许可**：`LICENSE`（GPL-3.0-or-later，代码）、`LICENSE-CONTENT`（CC-BY-SA-4.0，内容）、`LICENSE.md`（切分与解释）、`NOTICE`（27 个来源的书目、引文豁免、上游项目与许可）。
- **`plugin/scripts/scan.mjs`** 随包分发：32 条静态检查，可对任意 HTML/CSS 运行。

### 内容

- **补读三个半成品来源**：Fluent 2 +20 条（FLUENT-23…42）、APG +13 条（APG-07…19，覆盖 radio/accordion/listbox/spinbutton/treeview/grid 六个 0 覆盖模式）；**Material 3 判「本版不做」**，理由见 `docs/research/m3-decision.md`。
- **吸纳两批**：A2（`vercel-labs`：WEB-03 + 3 处并入/补证）、`alphagov/gds-vale-styles`（VALE-01…04 + 4 条扫描检查）。
- **审计收窄 5 条**：APG-17、WEB-03、WEB-01、FLUENT-14、FLUENT-15 的断言超出引文射程，前四条收窄、第五条补到第三条逐字引文。`✓ verified` 只证明引文存在，不证明它撑得住断言。
- **A16 词表扩到 20 个软限定**（`should` / `generally` / `prefer`…），全部告警已 triage。

### 修复

- **`scan.mjs` 会假装干净**：`atoms.json` 找不到时 `push()` 静默 return，输出「命中 0 条，退出码 0」。现在按脚本位置找表，找不到直接 exit 2。
- **`dist/skills/ui-design/SKILL.md` 的包条数过期**：写 `visual-foundation` 32 条，实际 46 条。`selfcheck` 新增「技能正文自称的包条数」检查。
- **`dist/AGENTS.md` 与 `dist/llms.txt` 指向不分发的 `sources/`**：改为指向 `atlas/` 的《证据与边界》。
- **预算量的是正文不是产物**：`build-atlas` 之前量完正文再加 SPDX 行，导致 README 与 build 输出对不上（1385 vs 1407）。现在量最终产物。
- **`.gitignore` 漏了 `sources/` 与 `research/`**：已购电子书与上游原文摘录原本可能进版本库。
- **6 条 `conflicts` 写在正文里**：迁回 frontmatter，33 条冲突现在都能被 `build-atlas` 渲染进包。

### 说明

- **447 条原子（建议 195 / 约束 252）、12 域、17 份书与规范、5 个从业者项目（仅约束）**；`verify-atoms` 447/447。
- **113 条 `detect: scanner` 中已实现 32 条**，缺口分批在 `docs/research/scanner-triage.md`。
- 全部原子仍为 `review: unreviewed`——机器能验引文，验不了「这条该不该存在」；复核材料已按风险排好。
