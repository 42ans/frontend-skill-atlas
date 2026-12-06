# 交接（2026-11-15）

> 接手顺序：`CHARTER.md`（目标与硬规矩，**用户原话，不可改写**）→ `STATE.md`（事实与差距，§18 是最近一次重构的实测）→ **`docs/architecture/modularization.md`（模块化与技能形态，动手前必读）** → `docs/architecture/plugin.md`（包是怎么拼出来的）→ `ROADMAP.md`（下一步与 D1 决策）→ 本文（别再翻的决策）→ `debt-register.md`（未完成项与复算方法）→ `review-queue.md`（人先看哪条）。

## 0. 下个上下文从这里开始

0. **先读 `CHARTER.md`**：那里的目标是用户原话，不是可以「优化」的方向。硬规矩是「每条规范都能溯源到人写的书或资料，不能自行构造」——这条压过一切产出速度。
1. **先跑 `node tools/gates.mjs`**（要重建产物就 `--fix`）。这 12 道校验闸门是唯一的「绿」，别自己拼命令——**改过内容只跑 `--check` 不重建，等于拿旧产物过闸门**，2026-11-15 就是这么把「447 条」发进了插件。（`--fix` 时前面多三道重建，共 15 步。）
2. **要动内容，按 `absorption.md` 的管线**：读手子代理只回 `loc + 逐字引文 + 一句要求`，写手只读候选表、不开 `extracts/`；批产之后逐条拿断言对引文（机器只查「引文在不在」）。
3. **不扩探针，但判定必须能执行**：`render` 115 条 + `judgment` 420 条按「体征」逐条判 **符合 / 不符合 / 判不了**（机器能判的机器判，判不了的由判读者对着体征判）；**不需要人工复核**——用户 2026-11-27 裁定「我们只知道按照专业书的建议做」，见 `CHARTER.md`「判定」。判不了 = 体征没写成可观察事实，回去改体征或降 `confidence`，不许转交给人。库的本分仍是「可溯源 + 按预算分层加载」，不发明审美。

## 状态

```
node tools/gates.mjs          → 12/12 通过（引文 / lint / dist / 技能表 / plugin / core 纯度 / 数字 / 覆盖 / 扫描 / 插件 / 许可 / 上游）
node tools/gates.mjs --fix    → 先重建 dist、技能表、plugin 再校验（改完内容就跑这个）
```

729 条原子 / 14 域（建议 314 / 约束 415）；**63 个登记来源**（38 份有逐页文本：35 本书 + clreq + GDS 风格指南 + GB/T 15834；Tufte 与 GB/T 15834 是纯扫描，文本来自 OCR，只当索引、引文须目验；另 13 份框架/工具文档快照：React 19 / Next 15.5 / Vite 7.1.0 / Vue 3 / Vitest 3.2.4 / Playwright 1.55 / pnpm 10 / Tailwind CSS 4 / axe-core 4.14.1 / @axe-core/playwright 4.14.1 / Lighthouse CI 0.16.1 / ESLint 9.39.5 / TypeScript 5，每条带版本与抓取日期），11,742 页 / 2,651 笔记；其中 `maturing-design-systems` 已读、按「与前端开发无关的不收」整本不入库（`atlas/_inbox/REJECTED-frontend-scope.md`）。
`dist/AGENTS.md` ≈1447 tokens、`dist/llms.txt` ≈474；产物在 `dist/`，发布物在 `plugin/`（928 个生成文件，3,540 KB）。

**2026-11-15 晚重构之后，代码分成三层**（细节见 `docs/architecture/plugin.md`）：

```
core/        知识服务本体（纯 Node，零 @deepseek-ai 依赖）：store / select / tables / brief / lookup / check / scan
adapters/dsh/ DSH 适配层：host.mjs（provider + 3 个工具 + Config）+ 包元数据
plugin/      纯产物（core 逐字节复制进 lib/core），没有一个手写文件
```

**要改知识** → `atlas/`；**要改模块/来源归属** → `modules/*.json` 与原子的 `domain`；**要改技能正文** → `skills/<技能>/SKILL.md`（改完跑 `build-tables`）；
**要改工具行为** → `core/`；**要改宿主胶水** → `adapters/dsh/`。别直接改 `plugin/`——它下一次构建就被覆盖。

## 这轮定下、别再翻的决策

1. **L3 预算是工程预算，按来源分级**：书/轮子 800，规范/指南 1200（`L3_BUDGET`，lint 与 build 两处必须一致）。为什么：规范类天生带 `clause`+`url`+边界段，用 800 卡它们等于逼人删「什么时候不适用」。
2. **不确定必须可编译**：`confidence: low` 会进 pack（`〔推断·low confidence〕`），`adaptation_note` 记改了什么。
3. **A16 放行要留痕**：写 `modality_check`（页码 + 原文强度 + 结论）才跳过告警。
4. **撤下的原子进 `atlas/_inbox/REJECTED-*.md`**，写清挡在哪一条。当前：DS-04（假实证）、APG-06（用示例页支撑规范）。
5. **归因按 `evidence.ref`**，不按 ID 前缀猜（`tools/coverage.mjs`）。
6. **「美观」的可操作定义 = 符合专业书/规范的建议**（2026-11-13 定）。所以：不建方向层、不写风格包、不发明审美 rubric——判据就是原子本身。书没写到的地方，库没有主张，这是刻意留白。推论：能把「符合」判出来，比再加一百条建议更重要（见 `ROADMAP.md` P4）。
7. **断言不得超出引文射程**（2026-11-13 定，最高优先级）：引文说了 A，断言里的 B 必须另有引文，否则降级进「修复/体征」并标「（我们的推断，原书未说）」，或删掉。**用自己的推论补原书空白，与本项目「每条可溯源」的承诺直接冲突**，比引文对不上更危险——引文对不上机器会报错，推论补空白机器`✓`。检查法：断言按句切开，逐句问「实词在引文里有没有对应」。

## 子代理协议（省钱的关键）

- 需要原文时，**让子代理再派子代理**去读，reader 只回：`ID | page | quote（逐字） | title | claim`，回来即销毁。
- 写手只读一个模板文件，不许开 `extracts/*/text/`、`vendor/`。
- **批产之后必须逐条拿断言对引文**：机器只查「引文在不在」，不查「引文够不够」。APG 那批 6 条里 3 条引文不支撑断言，全是机器 ✓。

## 未做完

| 项 | 复算 | 说明 |
| --- | --- | --- |
| **`render` 115 条按体征判（不补探针）** | `node tools/detect-coverage.mjs` | `scanner` 127 条 0 缺口；`render` 122 条里 7 条有探针（`tools/render-check.mjs`），其余 115 条按原子的「体征」逐条判 符合/不符合/判不了。**判不了是体征缺陷，不是待派给人的活**（`CHARTER.md`「判定」），判据能便宜算准的才写成检查 |
| `npm publish` 未执行 | `docs/architecture/release.md` §5 | 插件包已能装、能加载、闸门全绿；公开发布需人点头 |
| ~~本机装上~~ **已装（2026-12-03）** | `docs/architecture/release.md` §3 A | profile `web` 以 `link:` 挂上 0.7.0，`application: applied`；10 个技能 + 3 个工具当场可用。装前把 peer 从写死的 `0.2.2-rc.1` 放宽成 `>=0.2.2-rc.1 <0.3.0-0` |
| ~~A1/A2 吸纳~~ **A2 已结（2026-11-14）** | `docs/research/absorption.md` | A1（Vercel WIG）：12 条候选 → 写 2 条 + 并入若干，**不再批量**。A2（ARIA APG）：共 22 条，APG-07…19 补六个 0 覆盖模式，APG-20…28 补齐**最后一类「可访问名称」**。遗留：APG 属性名常被 `<code>` 包住，`verify-atoms` 不去标签 → 跨这些词的引文只能截前段（已写进各条「边界」） |
| 判定覆盖 未测 | `node tools/detect-coverage.mjs` + `STATE.md` §49 | 全库 0/659 逐条判过；§49 只有一次 14 条抽样演练。2026-11-27 起不再把「0/659 reviewed」当缺口——人工复核不是环节，判不了率才是进度 |
| ~~A16 词表偏窄~~ **已结（2026-11-14）** | `grep SOFT tools/lint-atlas.mjs` | 加了中文词表（不宜/宜/一般/通常/尽量/往往/多数/大多/可以/建议/酌情/视情况/尽可能/最好）。实测**命中 0**：全库 571 行引文只有 14 行含中文（GDS 那批），而 clreq 的引文本身就是英文原文（`"should be justified"`）。中文词表已用临时原子验证会响，留着是给将来中文资料的，不是缺口 |

## 2026-11-13 收口：发布前提已解决

**决策（已定，不再讨论）**

1. **许可切分**：代码 `GPL-3.0-or-later`、内容 `CC-BY-SA-4.0`。依据：CC 把 GPLv3 认定为 BY-SA Compatible License，**单向**（BY-SA 的改编版可用 GPLv3 发布，反向不行）。所以不需要找「兼容的中间许可」——分目录授权就够了。
2. **引文不授权**：逐字引文版权在原作者，本库只在引用/评论目的下使用；`NOTICE` 明文豁免，列了 27 个来源。转载者需自行评估。
3. **发布物是 `plugin/`，不是仓库根**：根保持 `private: true`（构建仓），插件包独立带 `version` / `files` / `dsh.bundle.patch`。
4. **吸纳上游先过许可闸**：`docs/research/upstream-licenses.md` 由 `tools/vendor-licenses.mjs` 生成，`selfcheck` 反向卡原子。GPL 系与 NC 系上游只能取思想。
5. **插件不发明机制**：bundle patch + cordis `apply` + `ctx.skills.registerProvider`，照官方 `dsh-skill-badge`。细节见 `docs/architecture/plugin.md`。

**闸门从四条变九条**

```powershell
node tools/verify-atoms.mjs
node tools/lint-atlas.mjs
node tools/build-atlas.mjs
node tools/build-plugin.mjs --check
node tools/plugin-test.mjs
node tools/license-check.mjs
node tools/scan-test.mjs
node tools/selfcheck.mjs
node tools/vendor-licenses.mjs --check
```

**这一轮修掉的三个真缺陷**

1. `scan.mjs` 找不到 `atoms.json` 时 `push()` 静默丢弃命中 → 输出「0 条命中、退出码 0」，**假清白**。现在按脚本位置找表，找不到 exit 2。
2. `dist/AGENTS.md` / `llms.txt` 让模型「去读 `sources/`」，而那目录永不发布。已改为指向 `atlas/` 的《证据与边界》。
3. `.gitignore` 漏了 `sources/` 与 `research/`（买来的 PDF 与上游原文摘录可能进版本库）。已补，并被 `license-check` 守着。

## 2026-11-14：引导闸门 + 实验工具化

**决策（已定）**

1. **引导必须是「第 0 步」，且可验证**：`skills/ui-design/SKILL.md` 改成按特征逐条列的路由表（含 dataviz / motion / icon / system / a11y），写明「读完再动手」，并要求产物末尾留 `<!-- frontend-atlas: 用了哪些 ID -->` 作为回执。`dist/llms.txt` 与 `AGENTS.md` 带同一句闸门，`packs/` 每包尾部回指第 0 步表。
2. **L1 预算 1200 → 1300 tokens**：闸门与路由表约 150 tokens，这是让 L2 真正被读进来的代价；1300 仍不到单个 L2 包的一半。L0 预算 300 → 380，同理。
3. **失败归因要落到工具上**：上一轮我把「代理没读包」当结论，实际是 grep 用错斜杠。现在「读了哪些文件」由 `tools/eval-measure.mjs` 从会话日志里解出来，不再靠人写正则。
4. **对照实验三件套**：`eval-prep`（对称 profile + 差异校验）→ `eval-run`（同提示词、仓库外工作区）→ `eval-measure`（产出 / 扫描 / 读了什么 / 回执）。case 在 `eval/cases/*.json`，产物在 `.eval/`。
5. **不替人验收**：扫描器只做 T1/T2；T3 与「好不好看」由人看图，工具只报告事实。（**2026-11-27 改口**：判定不交人，改由判读者按体征判 符合/不符合/判不了，见 `CHARTER.md`「判定」；这一条的「工具只报告事实」仍然成立。）

**下一轮要验的假设**：上一个实验中，装插件的一侧**读了** motion 相关的包仍是空的（当时路由表没点名 motion），两侧都超了 `MOTION-05` 的 500ms。现在表里点名了 motion——重跑同一 prompt，看这条违例是否消失。**这条假设成不成立，比「整体更好看」可测得多。**

## 2026-11-14（第二轮）：81 条判定 + 渲染检查 + 实战实验

**决策（已定）**

1. **「声明 scanner」= 必须有检查**：81 条逐条判定（`docs/research/detectability.md`），70 条静态、7 条渲染、4 条降 `judgment`。`tools/detect-coverage.mjs` 把这条守成一票否决——以后再加 `detect: scanner` 的原子，不配规则就直接红。
2. **规则按域拆模块**：`tools/scan/rules/*.mjs` + `core.mjs`（公共解析）+ `registry.mjs`（登记，单条规则崩溃只失效这一条）。`scan.mjs` 保留原 32 条内联不动——**不重写能跑的东西**。
3. **要渲染的检查另起一个工具**：`tools/render-check.mjs`。别把「要浏览器」的检查塞进 `scan.mjs`：那会把零依赖的插件变成要有 Chrome 才能跑。
4. **假阳性优先于假阴性**：每条规则都要求「证据不足就 `skip`」，并配一对 fixture（clean 文件必须不命中）。真实页面跑出噪声就收窄规则，不许留着「大多数是对的」。
5. **实验只跑一次**：`eval/cases/orders-admin.json` 是「一句提示词 + 一份数据」，跑完不复跑；复跑挑好的那一次就是作弊。

**这一轮修掉的三个真缺陷**

1. **Chrome 157 的 `--dump-dom` 已失效**（0 字节），`--window-size=375` 被 Windows 钳到 ~512px——两件事都不报错，只会静默给出错的数据。
2. **插件里的扫描器找不到表**：路径改写把 `path.join(..., 'atoms.json')` 的字面量也改了，拼成 `references/references/atoms.json`。
3. **三条规则在真实页面上大面积误报**（`FLUENT-23` 实心按钮、`USWDS-12` 嵌套文本、`APG-04` 的 `aria-haspopup="dialog"`），噪声测试发现后收窄。

**下一轮要验的**：同一个 `orders-admin` case 里「读没读包 / 违了多少条」能不能稳定解释产出差异（n=1 仍然不是结论）。**不再补 `render` 探针**——97 条交人验收，见 `detectability.md`。

## 2026-11-15 收尾：把「假清白」再修一次，闸门收成一条命令

**发现的真缺陷**：`build-atlas --check` 只校验 token 预算，**从不比对 `dist/` 的内容**。于是：
`skills/ui-design/SKILL.md` 早改成了 456 条，而 `dist/` 与 `plugin/` 里那两份**一直写着 447**——
十道闸门全绿，发出去的插件却带着旧数字。上一轮我报的「`dist` 与 `plugin` 已重建同步」是**假**的，
因为那次跑的是 `--check`。这是本项目第三次同类事故（前两次：`scan.mjs` 找不到表、Chrome `--dump-dom` 空输出）。

**修法（三件，都不是加内容）**：

1. `build-atlas` 先把 32 个产物算进内存再落盘；`--check` 逐个比内容（`atoms.json` 去掉每次都变的 `generated`），
   不一致就红，并列出 `dist/` 里「源里没有」的多余文件（`dist/` 从此被完全接管：多一个少一个都报）。
2. `selfcheck` 新增「技能正文的原子总数」断言：`N 条里这里只有` 必须等于真实条数，**`skills/`、`dist/skills/`、`plugin/skills/` 三处都查**。
   这条防的是「产物过期」，与 dist 比对互为保险——产物过期时至少有一个人报错。
3. 新增 `tools/gates.mjs`：一条命令跑完十道闸门，`--fix` 先重建；`--browser` 再跑 `render-check --selftest`。
   **把「哪几道闸门」写进工具，比写进人脑可靠**——这次就是这么漏的。

**没有改的东西**：原子一条没动、判定一档没降、探针一条没补。这一轮全是「让已经说的为真」。

