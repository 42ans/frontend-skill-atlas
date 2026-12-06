# 接手快照（2026-11-13）

> 这份只写**被机器复算过**的事实，以及**与最终目标的差距**。
> 操作性的「别再翻的决策」在 `HANDOFF.md`；未完成项与复算方法在 `debt-register.md`；复核顺序在 `review-queue.md`。
>
> **读法**：§1–§5 是当前值（改完就要跟着改）；**§6 起是按日期追加的历史记录**，里面的数字是「当时的事实」——
> 例如 §8 的「0/447」是那一轮的真实进度，不是现在的（现在是 0/620）。要现在的值，看 §2 和最新一节。

## 1. 目标拆成可判定的三句

> 最终目标（用户原话，见 `CHARTER.md`）：产出可供 AI 严格参考并支持 AI 生成优秀美观宜人的前端的知识&技能库。

| 子句 | 判定问题 | 谁来判 |
| --- | --- | --- |
| 可供 AI 严格参考 | 每条能不能翻回页码/条款？AI 能不能按预算分层加载？ | 机器 |
| 支持生成优秀设计 | 给了它，产出是否更接近书里说的方向（可检测的违例、取值收敛）？ | 机器 |
| 美观宜人 | 一屏是否符合书里的建议？ | 逐条判 符合/不符合/判不了：机器（127 静态 + 7 渲染）直接判，其余 595 条按体征判；判不了不算交人，算体征缺陷（2026-11-27，见 §49） |

**「美观宜人」的标准已裁定（2026-11-13）：符合专业书/规范的建议就是美观，这是唯一较客观的标准。**
所以本库不建方向层、不发明审美判据——判据就是原子本身。缺口因此变成两个可执行的问题：
**书的建议够不够密**（P3）与**符合与否能不能判**（P4），见 `ROADMAP.md`。

## 2. 现在到哪一步（每条都能复算）

| 事实 | 数值 | 复算 |
| --- | --- | --- |
| 原子 | 729 条 / 14 域（建议 314 / 约束 415） | `node tools/selfcheck.mjs` |
| 引文逐字核对 | 693 verified / 36 ocr-words / 0 mismatch / 0 no-quote | `node tools/verify-atoms.mjs` |
| 结构闸门 | 0 error 0 warning | `node tools/lint-atlas.mjs` |
| 编译 | 729 条 → `dist/AGENTS.md` ≈1449 tokens、`llms.txt` ≈483 | `node tools/build-atlas.mjs` |
| 资料 | 38 份抽取源（32 份带研读笔记）/ 63 个登记来源，11,742 页 / 2,651 条笔记；其中 13 份是框架文档快照 | `node tools/coverage.mjs` |
| 任务包 | 3 个手写 pack（46 / 31 / 46 条）+ 12 个按域自动编译 | `node tools/selfcheck.mjs` |
| 模块 | 9 个就绪（ui 191 / copy 127 / a11y 95 / ux 112 / dataviz 75 / system 18 / motion 30 / perf-security 11 / tools 70）+ 2 个计划中（`i18n` / `arch-state`，均 0 条、不装技能） | `node tools/build-tables.mjs` |
| 技能 | 9 个（1 个启动技能 + 8 个模块导览，正文带随开关裁剪的目录） | `node tools/build-tables.mjs --check` |
| 文档自称的数字 | 与事实一致（每轮改完由 `selfcheck` 复算） | `node tools/selfcheck.mjs` |
| 判定演练 | 14 条抽样：符合 11 / 不符合 1 / 判不了 2（两条都是「不适用」，0 条体征缺陷），见 §49 | 一次 demo 页演练，全库仍未逐条判 |
| 人工复核 | **不再是环节**（2026-11-27 用户裁定） | `CHARTER.md`「判定」 |

## 3. 与目标的差距：三句话各自的证据

### 3.1 「严格参考」——成立，但有一处结构性弱点

支持它的：729/729 核对通过（其中 36 条是扫描来源，按词/汉字二元组覆盖率核对，仍需人眼看页图）、lint 0、L0–L3 分层预算、`selfcheck` 把文档自称的数字也变成了断言。

弱点：**引文「在」不等于「够」。** 305 条建议里 **258 条（85%）只有一条证据**。批产时最容易犯的错就是把一句顺带提到的话当成通用规范（APG 那批 6 条里 3 条就是这样，见 `debt-register.md` §3）。机器查不出来，只能人看。

### 3.2 「支持生成优秀设计」——成立，但只在「一致性」上被量过

三组对照（`eval/README.md`）：字号 43→7、间距 71→7、hex 63→0、违例 2 P0→0。这些都能复算。

但改善的是**取值收敛与下限**。同一份记录也写明：样本 n=1、单次生成、不能证明泛化、也不能说哪一版更好看。

### 3.3 「美观宜人」——标准已定，工具没跟上

标准定了：**符合书里的建议就是美观**。于是这一句可以被拆成两个能被推翻的问题，而两个都答得不完整。

**问题 A：书的建议够不够密？**

- 视觉四域合计 62 条建议（typography 16 / color 26 / space 14 / depth 6），其中 depth 全域只有 7 条（1 条来自 M3 半成品来源）。
- 17 本书里真正谈「怎么做得好看」的主要还是 Refactoring UI 一本（本轮又补了 6 条 RU 颜色/纵深条目）。
- 但素材没榨干：color / space / depth 三域的 **77 条候选笔记**已甄别（`refine-77.md`：写 38 / 并入 29 / 弃 10），**38 条已在本轮写入**，29 条并入与 10 条弃的处置也已落定。

**问题 B：一屏符合不符合，能不能判？**

- **`scanner` 127 条，全部有检查**（2026-11-14 逐条判定之后，2026-11-27 由判定演练转出 `ETS-04`，2026-12-01 又由 Next 的三条文件名约定与 axe 的 `withTags` 转出 `TOOL-33/34/35/49`；`tools/detect-coverage.mjs` 把「声明了却没人判」守成一票否决，`scan-test` 127 组用例对得上）。
- **`render` 122 条：7 条已能自动量**（`tools/render-check.mjs`：headless Chrome 里量行盒、命中区、时序、首元素边距），**其余 115 条按体征判**（符合 / 不符合 / 判不了），不补探针。
- **`judgment` 480 条**也按体征判：判的是语境与意图能不能从产物看出来（这段文案是不是在夸用户、这个页面该不该缩进），不是由人补一句「我觉得还行」。
- 也就是说：729 条里 **134 条有机器腿**（127 静态 + 7 渲染），其余 595 条**按体征逐条判**（115 条 render + 480 条 judgment）。判定只有三个值，前两个必须给证据；**「判不了」记成体征缺陷**（写不成可观察事实就改体征，改不出来降 `confidence`），不再转交给人。

→ **结论：目标没有被放弃，是被推迟了。** 「符合即美观」要成立，得先让「符合」可判定（P4），并让书里的建议变密（P3）。可判定的关键不是探针多少、也不是有没有人，而是**体征能不能被执行**——判不了率就是这块的真实进度。

## 4. 域分布（729 条）

| 域 | 合计 | 其中建议 | 备注 |
| --- | --- | --- | --- |
| copy | 127 | 55 | 有 4 个手写包里最厚的 `copy-voice` 与中文专用的 `chinese-copy`；含 GB/T 15834 的 14 条标点用法 |
| component | 112 | 48 | 约束密集，多为控件语义（原 `component` 域迁入 `ux` 模块后仍按域计数） |
| a11y | 95 | 9 | 几乎全是约束；命名类 9 条来自 APG（APG-20…28） |
| typography | 65 | 25 | 中文排版 22 条来自 clreq |
| dataviz | 75 | 42 | 四个来源（Storytelling with Data / Better Data Visualizations / Tufte / Designing Interfaces） |
| layout | 50 | 31 | 含响应式与触控 |
| color | 32 | 26 | 视觉域里最厚的一处 |
| motion | 30 | 13 | |
| space | 19 | 14 | |
| icon | 18 | 11 | |
| system | 18 | 10 | 只剩结构、命名、变体、条目与过渡（团队/治理类已按 `atlas/_PILOT.md` §0 移出） |
| perf | 11 | 6 | 图片交付 |
| tools | 70 | 9 | 2026-12-01/02 两天四批：React 19 / Next 15.5 / Vite 7.1.0 / Vue 3 / Vitest 3.2.4 / Playwright 1.55 / pnpm 10 / Tailwind CSS 4 / axe-core 4.14.1 / Lighthouse CI 0.16.1 / ESLint 9.39.5 / TypeScript 5 官方文档快照，每条带 `framework@version` + `snapshot` |
| depth | **7** | 6 | 仍然最薄，「质感」几乎全靠它 |

## 5. 三个风险（按严重度）

1. **机器报的是「违反」，不是「难看」**：134 条有机器腿（127 静态 + 7 渲染），其余 595 条按「体征」判。这个库能指出「你违反了哪条被引用的建议」，不替人下「这一屏好不好看」的结论——**而这不需要人补位**（2026-11-27 裁定，见 §49）。真正的风险变成了：**体征写得不够可观察**，判不了率高，库就退化成散文。
2. **可信用度上限 = 引文射程 × 体征可执行性**：建议项 85% 单句支撑；20 条建议来自项目自己认定「设计指引没读到」的 M3 / Fluent；判不了率**还没测过**（§49 只有一次 14 条抽样）。
3. **投入产出不均**：`writing-is-designing` 读了 145 条笔记只出 2 条原子，`content-design` 90 条笔记出 1 条；而 clreq 92 条笔记出 22 条。要么这些书确实没料，要么提炼标准没对齐——需要一次定向复查，不能默认「已读=已覆盖」。

## 6. 本轮改动（接手时做的）

- **定了标准**：「符合专业书/规范的建议就是美观」，因此不建方向层、不造审美 rubric（`ROADMAP.md` §0）。
- 新增 `tools/selfcheck.mjs`：把 README / HANDOFF / dist 里自称的数字变成断言。**修掉的漂移**：README 闸门 `359/359`→`369/369`；HANDOFF `364 条 / 建议 158 / 约束 206`→`369 / 161 / 208`、`复核 0/364`→`0/369`、`三对冲突`→`32 条带 conflicts`；README `lint 18 项检查`→`17 项（A0–A16）+ 5 个变体分支`。
- 新增 `tools/review-queue.mjs` + `docs/research/review-queue.md`：把 0/369 排成「出错代价」队列，人的第一小时花在最可疑的条目上，而不是从头读。
- 新增 `docs/research/refine-77.md`（77 条候选笔记甄别：写 38 / 并入 29 / 弃 10，并查出 23 条笔记的 `domain` 标错）与 `docs/research/ROADMAP.md`。
- **本轮最值钱的发现**：`detect: scanner` 88 条 vs `scan.mjs` 实现 6 条。已写进 `selfcheck` 的 `?` 级提示，不会再被忘掉。本轮已把它推到 **18 条实现 + 18 对 fixture + `tools/scan-test.mjs` 回归**，缺口测绘在 `scanner-triage.md`（A 27 / B 39 / C 8 / D 14）。
- **批产 38 条原子 + 并入 28 条证据**：新原子全部从研读笔记的逐字引文写成，`verify-atoms` 407/407。写完之后做了一次**断言 vs 引文**的逐条审计，抓出 **16 条断言超出引文射程**（写手自报 5 处，审计再查出 11 处）；派子代理回原页找到 15 处逐字支撑并补成第二证据，1 处（`ICON-15`）原书没有全称句，断言收窄。**这件事证明机器闸门不够：`✓ verified` 只说明引文存在，不说明它撑得住断言。**
- 教训写在这里，免得再犯第三次：文档里的数字会过期（`debt-register.md` §1 已经记过一次「三包条目数声明不符」）。**解决办法不是再抄一遍，而是让数字能被复算。**

## 7. 工作方式（硬规矩，别破）

1. **原文只在子代理里读。** 主上下文不碰 `extracts/*/text/`、`sources/`、`vendor/`；子代理只回 `ID | page | quote（逐字） | title | claim`，回来即销毁。主上下文只留结论。
2. **批产之后逐条拿断言对引文。** 机器只查「引文在不在」，不查「引文够不够」。
3. **不确定必须可见**：`confidence: low` + `adaptation_note`，并且要进包，不能只留在原子文件里。
4. **撤下的原子进 `atlas/_inbox/REJECTED-*.md`**，写明挡在哪一问。
5. **改完必跑四条**：`verify-atoms` → `lint-atlas` → `build-atlas` → `selfcheck`。

## 8. 2026-11-13：许可、DSH 插件、吸纳管线

上一轮的结论是「闸门全绿，但发不出去」。这一轮解决的是**发布前提**，不是内容。

- **许可定了**：代码 GPL-3.0-or-later、内容 CC-BY-SA-4.0。依据是 CC 官方把 GPLv3 认定为 BY-SA Compatible License（单向，2015-10-08）——所以「内容改编版以 GPLv3 发布」合法，反之不行。三个必须补的洞都补了：引文豁免（`NOTICE`）、目录级切分（`LICENSE.md`）、发布白名单。**引文不属于本库的许可范围**，这条比协议本身更要紧。
- **DSH 插件做出来了**：`plugin/` 是独立 npm 包（`dsh-skill-frontend-atlas`），bundle patch + cordis provider，装进 profile 后会话里多一个 `ui-design` 技能。形状照官方 `dsh-skill-badge`，没有发明机制。细节在 `docs/architecture/plugin.md`。
- **两个真 bug 顺手修掉**：`scan.mjs` 在找不到 `dist/atoms.json` 时会输出「命中 0 条、退出码 0」——**假清白**，现在 exit 2；`dist/AGENTS.md` 与 `llms.txt` 让模型「去读 `sources/`」，而那目录不发布——现在指向 `atlas/` 的《证据与边界》。
- **吸纳有了闸门**：`tools/vendor-licenses.mjs` 把 38 个上游判成三档（可引用+可改编 / 仅可引用 / 仅可借鉴思想），`selfcheck` 反过来卡原子：引用没有判定的 ref 是 error，引用「仅可借鉴思想」来源的引文是 error。流水线写在 `docs/research/absorption.md`。
- **一次口径修正**：`build-atlas` 之前量完正文再加 SPDX 行，导致 build 打印 1385、selfcheck 量到 1407。现在两边都量最终产物。

**还没做**：`npm publish`（要你点头）；复核仍 0/489。

## 9. 2026-11-13（第二轮）：补读三源 + 吸纳 + 清欠账

这一轮全是**量**与**纪律**，不是新机制。

- **补读三个半成品来源**，结论一分两半：
  - **Fluent 2**：+20 条（FLUENT-23…42），并入 12 条到更强来源，弃 3 条无判定力的；
  - **APG**：+13 条（APG-07…19），覆盖 radio / accordion / listbox / spinbutton / treeview / grid 六个 0 覆盖模式；「可访问名称」一整类因整句内嵌 `href` 引号被截断而**未补**，记为本批最大缺口；
  - **Material 3**：**判「本版不做」**，理由写进 [`m3-decision.md`](m3-decision.md)——本地仓只有组件实现与 API 文档，缺颜色/阴影/状态/断点四类正文。这是一个合格结论，不是失败。
- **吸纳再走两批**：A2 收尾（WEB-03 + 3 处并入/补证）与 `gds-vale-styles`（VALE-01…04 + 4 条扫描检查）。
- **审计抓出 5 条越界**（APG-17 方向键、WEB-03 网速、WEB-01 `light dark`、FLUENT-14 持续更新、FLUENT-15 缺逐字句）。前 4 条收窄，第 5 条补到第三条逐字引文。**再次验证：`✓ verified` 只证明引文存在，不证明它撑得住断言。**
- **欠账清了 4 条**：`lint-atlas` 新增 **A17 交叉引用校验**（曾有一条引用不存在的 `WCAG-15`，所有闸门都没响）；6 条 `conflicts` 迁回 frontmatter；A16 词表扩到 20 个软限定并 triage 全部告警；复核**可执行化**——`tools/review-packet.mjs` 生成 15 批材料，每条只留判断需要的四行。
- **写手全部走「子代理抓原文」**：读者读完即弃，原文不进写手上下文，也不进主上下文。

## 10. 2026-11-14：撤目标、定验收方式、修引导、工具化

这一轮定的四件事，都是「减少自欺」，不是加内容。

- **撤掉分域数量目标**（`ROADMAP.md` P3a）：space ≥24 / depth ≥10 是自己拍的数，不是资料给的，留着只会诱导凑数。补的是判据类型（depth 还差阴影层级、状态变化），不是条数。
- **不做逐条复核**：用户定——用成品实验验证，不逐条审原子。机器答不了「引文撑不撑断言」，那就让「装 / 不装各写一屏，量差异」来回答。`review-batches/` 的 15 批材料不删，人想看随时打开。
- **扫描器只做 T1/T2**：113 条自称可判里，有确定阈值、不依赖像素的做；其余降级并写理由。T3（观感、层级对不对）明确归人验收——**代理不替人验收**。
- **修引导**（`skills/ui-design/SKILL.md`）：原表只点名三个包，代理就只读那三个。改成按特征逐条列的路由表（图表→dataviz、动效→motion、图标→icon…），并写明「第 0 步，读完再动手」；再加一条可测的回执：产物末尾留 `<!-- frontend-atlas: 用了哪些 ID -->`。`llms.txt` 与 `AGENTS.md` 也带上同一句闸门。
- **实验工具化**：`.exp/` 里的一次性脚本变成 `tools/eval-prep|run|measure`（准备 / 跑 / 量），报告落在 `.eval/<case>/report.md`。

**一条自我更正（重要）**：上一轮我报「装了插件的代理只读了 SKILL.md，没读包」。**错的。** 我用正斜杠 `references/packs` 去 grep 反斜杠路径（`references\packs\…`），只命中 SKILL.md 里那句指路。解出会话日志后看到的是：**加载技能后 2 秒内读了 visual-foundation、forms-and-actions、copy-voice 三个包，之后才写第一行 HTML**。错在测量，不在代理。这件事直接促成了 `eval-measure` 把「读了哪些文件」变成工具输出，而不是靠人写 grep。

**另一个没解决的问题**：两边都超了 `MOTION-05` 的 500ms 上限。库里有这条、代理也读了包，写的时候仍然没照做——「读到」与「照做」之间还有一段，这是下一轮要验的假设，不是这一轮能宣称的结论。

## 11. 2026-11-14（第二轮）：81 条判定、渲染检查、实战实验

81 笔账一次结清，方式是**逐条判定**，不是逐条实现。判定表与判据在 `docs/research/detectability.md`。

- **T1 静态可判 70 条** → 按域拆成 `tools/scan/rules/*.mjs` 九个模块，每条一对 fixture。`scan.mjs` 从 805 行单文件变成「内联 32 条 + 模块 70 条」：`core.mjs` 放公共解析（颜色、DOM 粗解析、CSS 块、可见文本），`registry.mjs` 登记，`scan-test` 同时认两处来源。
- **T2 要渲染 7 条** → `tools/render-check.mjs`：量 `getBoundingClientRect`、行盒、首元素边距、轮播时序。
- **T3 只能人看 4 条** → `detect: judgment`（CLREQ-08/09/15、DATA-22），理由写进原子的「证据与边界」。
- **不变量**：`tools/detect-coverage.mjs` 让「`scanner` 声明了却没人判」变成一票否决。现在 102/102。

**踩到的三件事**（下一个人会再踩，所以写下来）：

1. Chrome 157 的 `--dump-dom` **已经不出任何输出**（`--headless`、`--headless=new`、加不加 `--virtual-time-budget` 都是 0 字节），但截图正常。改成自建本地服务把页面喂给浏览器、探针算完 POST 回来。
2. Windows 把窗口宽度钳到 **~512px**，`--window-size=375` 根本不生效——窄屏量出来的是 512。改成宿主页里并排两个 iframe（1280 / 375），Chrome 只启动一次。
3. Chrome 的启动器 **fork 完立刻 exit 0**，浏览器本体还在跑。把「子进程退出」当失败会误判成渲染失败（`shot.mjs` 里的轮询就是同一个坑的另一面）。

**噪声测试**（很重要，没有它这套规则就是纸面完整）：拿上一轮实验的两张真实页面跑，第一遍 60 / 37 条命中。`FLUENT-23` 的 25 条里绝大多数是把「描边=填充色的实心按钮」判成对比不足（1.00:1），`USWDS-12` 把 toast 里嵌套小元素的文本当成「提示首句」，`APG-04` 把 `aria-haspopup="dialog"` 也要求 `aria-expanded`。收窄后 37 / 18 条，剩下的看着像真缺陷（ghost 按钮 1.35:1、7 处动效超 500ms）。

再抽 245 个上游文档页（11 个上游各取 40）：**中位 1 条/页，p75 7，p90 19**。最吵的是 `VOICE-19`（127/百页）与 `DS-08`（44/百页）——它们在规范站上会大面积命中，因为长句与破折号在文档里本来就正常。**这不是误报，是拿错了表**：这一组假设你扫的是产品界面。已写进 `tools/scan/rules/copy.mjs` 的模块头。

**边界**：97 条 `render` 不补探针，交人验收（`detect-coverage` 只对 `scanner` 一票否决，对 `render` 只报数）。**这是分工，不是这一轮的谎**：判据能便宜算准的才写成检查，要驱动状态或判意图的写明给人看。

**实战实验（只跑一次）**：`eval/cases/orders-admin.json`——一句「用这份数据做一个能用的订单管理页面」+ 1.9 KB JSON，没有任何设计说明。两侧 15 / 27 分钟，都是 0 P0、6 P1、2 P2，但**命中的不是同一批**。插件那侧把 9 个包全读了（上一轮只读 3 个），回执写了 22 个 ID；**然而两侧都留了同样的三条 a11y 硬伤**（模态没 Esc、`<nav>` 无 `<ul>`、收起面板里还有可聚焦元素）——「读了」不等于「照做」，这条在实战题上又验了一次。颜色 252 → 140 是唯一像体系差异的数字，n=1。详见 `eval/README.md` Run 04。

## 12. 口径更正（2026-11-14）：机检只做「便宜且能算准的」，其余交人

用户裁定：**实在没法机检的就交给人验收；这是知识 & 技能库，不是替用户驱动 LLM 的东西。**

- 因此 `detect` 三档读作**「谁验收」**，不是「机器覆盖率」：`scanner` 机器 · `render` 机器或人 · `judgment` 人。
- **97 条 `render` 不补探针**，`ROADMAP` P4b 撤销，`detect-coverage` 把它们报成「交人验收」而不是「缺口」，`debt-register` §6 记下「这不是欠账」。判据能便宜算准的才写成检查；要驱动状态、模拟字体迟到、判「高亮面积算不算一成」的，写清给人看什么。
- 库交给人验收的方式是**原子的「体征」**：那一节写的就是「坏了长什么样」。L0–L3 与包里照常带着它，人不装任何工具也能盯着一屏逐条核。
- **不再加任何东西**（2026-11-14）：不给 `render` 补探针、不给 SKILL 加「自验」步骤、不生成验收单。理由同上——**数据反馈不了艺术，是否美观只能人来判断**；机器只报「违反了哪条被引用的建议」，不报「好不好看」。
## 13. 2026-11-14（第三轮）：A2 命名类结清、A16 补中文

- **A2 收口**：`APG-20…28` 九条把「可访问名称」这一整类补上（名字取可见文字、`aria-labelledby` 优先级、名字里不写角色名、同角色不得同名、命名覆盖子内容、说明放 `aria-describedby`、地标分别命名、幻灯片命名、网格用 `caption`）。a11y 域 67 → 76。
- **怎么做的**：两个读手子代理各自只回「`loc` + 逐字英文引文 + 一句要求」，写手子代理只读候选表、不读原文。20 条候选 → **写 9 条 / 并入 8 条 / 弃 3 条**；弃的三条都是证据行无法逐字核对（整句跨 `<code>`，或引文内嵌双引号会截断 `> "…" ——` 行）。
- **记下一条工具限制**：APG 快照里 `aria-label` / `aria-describedby` / `dialog` / `table` 常被 `<code>` 包住，而 `verify-atoms` 的 `norm()` 不去 HTML 标签，所以跨这些词的原句一律 mismatch。本批按「截到可核对的前段（逐字、不改词）」处理，并在每条「边界」里写明截到哪儿、被截掉那半句说了什么。彻底修法（`norm()` 去标签）会动到 456 条的核对口径，要单独一轮并全量复验。
- **A16 加中文词表**（不宜/宜/一般/通常/尽量/往往/多数/大多/可以/建议/酌情/视情况/尽可能/最好）。跑完**命中 0**：不是没接线——临时造了一条中文引文 + 「必须」断言，A16 确实报；真实原因是全库 571 行引文只有 14 行含中文（GDS 那批），而 clreq 的引文本身就是英文原文（`"should be justified"`）。所以这条现在是**给将来中文资料留的口子，不是缺口**。
- 结账：456 条、lint 0 error、verify 456/456、`dist` 与 `plugin` 已重建同步。
## 14. 2026-11-15：收尾（把「已同步」变成真的）

- **查出上一轮那句「`dist` 与 `plugin` 已重建同步」是假的**：`dist/skills/ui-design/SKILL.md` 与 `plugin/skills/…` 里写着 **447 条**（真实 456）。根因是 `build-atlas --check` 只校验预算、**从不比对产物内容**——所以「我重建过了」这句话，只跑 `--check` 也说得出口。这是本项目第三次同类「假清白」。
- **补两处守卫**：`build-atlas --check` 现在逐个比 32 个产物的内容（并报出 `dist/` 里源中已无的多余文件）；`selfcheck` 新增「技能正文的原子总数」断言，`skills/`、`dist/skills/`、`plugin/skills/` 三处副本都查。
- **闸门收成一条命令**：`node tools/gates.mjs`（`--fix` 先重建，`--browser` 加渲染自测）。十道闸门写进工具，因为漏跑一道的代价是发出旧数字。
- **宪章落地**：`CHARTER.md` 存用户原话（目标 + 硬规矩 + 省 token 的读法 + 审美口径）；`selfcheck` 新增「宪章」断言，目标句与本文 §1 必须逐字一致。
- **一条操作教训**（这次真踩了）：**不要用 PowerShell 的 `Get-Content` / `Set-Content` 往返写 UTF-8 中文文件**——这台机器的控制台代码页是 GBK，`Set-Content` 会把整篇写成乱码而且**不可逆**（本文档就是这么被写坏、只能按原文重写一次）。改文件只用编辑工具；解析用 Node。
- 数字一个没变：456 条 / 195 建议 / 261 约束、scanner 102 全实现、render 7 探针·97 交人、judgment 250、复核 0/456。

## 15. 2026-11-15 晚：把剩下的资料提炼干 + 收尾到可发布

- **语法修辞讲话 50/50 全部目验**（分 4 个页区间派给读者子代理，逐页 `read_image`）：48 exact、2 fixed（page 上被截断的句子）、0 absent。落 8 条原子 `CN-12`–`CN-19`，全是 `judgment`。
- **校对手册按 A 档落地**：只读第三章语法规范（PDF 70–80）与第四章标点（PDF 81–107），筛出 13 条「看一眼字面就能判」的，写进新模块 `tools/scan/rules/cn.mjs`（`GRAM-01`–`07`、`PUNCT-01`–`06`），各配一对 fixture。**不录成原子**：它是条款汇编，没有作者立场。未判的六类写进模块头注释，让缺口可见。
- **咬文嚼字只落 1 条**（`YW-01` 褒贬词别用反）。原因不是懒：该刊栏目大半是错别字与字源考据，而且它的 OCR 把全角引号读成 `'`/`"` 混排（`“端倪”` → `“端倪' '`），逐字核对过不去。`YW-02` 写出来又撤下——**过不了 evidence 闸门的东西不进库**。这本书只当索引。
- **中文包单独成册**：新增 `packs/chinese-copy.md`（33 条，按「先删 / 再改 / 最后校」三节）。19 条中文规则此前只存在于 `atlas/`，模型按 SKILL.md 读包时根本读不到——这是「有原子但用不上」的典型缺口。
- **补掉一处悬空引用**：`packs/copy-voice.md` 里 3 个 `DS-04` 指向 2026-11-13 就已撤下的原子，`selfcheck` 只比条数不比存在性，所以一直绿。换成 `CN-01`/`CN-14`，`atoms` 46 → 47。
- **`verify-atoms` 的 OCR 空格**：扫描件每个字之间都有空格，`约 5 分钟许` 这种数字夹在中间的引文永远 mismatch。`norm()` 增加了「非 ASCII 与数字/字母相邻不计空白」。**踩过一次**：这一步若排在「引号与连接号折成 ASCII」之前，页面里的 `—` 和引文里的 `-` 会被整成两个形状，26 条英文引文集体报错——顺序是有意义的，别为了省事提前。
- **两次自伤记一笔**：用 PowerShell `Set-Content -Encoding UTF8` 往返改文件会给 JSON 加 BOM（`plugin-test` 与 `license-check` 当场报 `Unexpected token '﻿'`），四份文件各补了一遍去 BOM；`plugin/README.md` 的「456 条 / 102 条检查」也没人量过，现在 `selfcheck` 增加了「插件 README 的原子数与扫描条数」两条断言。
- **发布就位**：`plugin/package.json` → **0.2.0**；`CHANGELOG.md` 落了 `[0.2.0] — 2026-11-15`；`docs/architecture/release.md` 换成一条命令跑全部闸门 + 实测的打包数字（`npm pack --dry-run`：547 文件 / 755 KB / 展开 2.09 MB，路径里没有 `sources|extracts|research|vendor|atlas|eval|tools|docs`）。
- **结账**：**489 条**（建议 215 / 约束 274）、scanner **117 全实现**、`scan-test` 117/117、`verify-atoms` 489/489、lint 0/0、selfcheck 0 error、**10/10** 道闸门；4 个手写 pack；复核仍 **0/489**；`npm publish` 仍等你点头。

## 16. 2026-11-15 接手复核：先跑闸门，再信文档

- 一进来跑 `node tools/gates.mjs`：**9/10**。红的一道是「宪章」——`CHARTER.md` 的目标句当天 13:21 被改过（去掉「设计」二字），`STATE.md` §1 还引着旧句。按规矩 **CHARTER 是用户原话、不可改写**，所以改的是引用方。
- 顺带按复算结果校准了四处「当前值」（都不是内容，是计数）：
  - §1「102 静态 + 7 渲染、人看其余 347」→ **117 + 7、365**（102 是 11-14 的数字；347 连在 102 的时候都对不上，489−109=380）；
  - §3.3 `judgment` 250 → **268**，`scan-test` 102 组 → **117 组**（`HANDOFF` §0、`ROADMAP` P4、`debt-register` §6、`docs/architecture/plugin.md` 同步）；
  - §2 资料「17 本 / 6 份规范，4,481 页」→ **23 份抽取源（17 份有研读笔记）/ 6 份公开规范，6,797 页**（`coverage` 复算）；
  - `README` 与 `release.md` 的「十二道闸门」→ **十道**（`gates.mjs` 实际 10 步；`--browser` 才多一道）。
- **新增 3 条 selfcheck 断言**，让这几处不再靠人记：STATE §2 的页数/笔记数、§1 的「N 静态 + N 渲染 + 人看其余 N」、§3.3 的 `judgment` 条数。三条都用「临时写回旧值会红」验证过。
- `review-queue.md` 重生成（447 → **489 条 / 280 条带风险信号**）：它是人复核的入口，停在 447 会把队列指错。
- 收口：`node tools/gates.mjs` **10/10**；原子一条没动、判定一档没降、探针一条没补。仍未做：`npm publish`（等人点头）、全量人工复核（0/489）。

## 17. 2026-11-15 重构讨论：两级结构 + 结构化技能（**已定，未实施**）

这一轮没有改代码，只**定方向**。完整记录（裁定、依据、实测数字、未定项）在
[`docs/architecture/modularization.md`](../architecture/modularization.md)，动手前必须先读它。

要点（详版以该文档为准）：

- **两级知识结构**：一级**模块**按能力域切（原子唯一归属，不重复）；二级**分区**按来源切（书/规范/轮子，可跨模块重复）。模块清单 11 个：`ui` 144 · `copy` 113 · `a11y` 76 · `dataviz` 31 · `system` 19 · `ux` 87 · `motion` 19 · `i18n` 0 · `perf-security` 0 · `arch-state` 0 · `tools` 0；**有料的正好 489 条**。
- **迁移**：`component` 82 条从视觉挪到 UX（交互语义）；`SOC-19…23` 5 条从 system 挪到 UX。
- **技能形态**：1 个**启动技能**（`frontend-design`，只做路由与全局闭环）+ 每模块 1 个**导览技能**（同目录放自动维护的表：两级、ID 字母序；职责是「是否要用 / 有哪些 / 指使去读」）。
- **自动维护 = 运行时裁剪**：分区表内容只依赖分区，构建期生成；模块 `index.md` 在 `get()` 时按启用的分区裁剪。工具是权威闸门（被卸载分区的 ID 取不到）。
- **三个工具**：`atlas_brief` / `atlas_lookup` / `atlas_check`；案例并入 lookup，模块是参数。
- **核心与 DSH 解耦**：`core/` 纯 Node、零 `@deepseek-ai` 依赖；`adapters/dsh/` 只做胶水；core 由 `build-plugin` vendored 进包并加逐字节闸门。
- **DSH 可视化设置**：用户要求做。机制已核实（`plugins.item` slot + `configForms` + `configEditor.edit()` + Loader 热重载），细节待侦察。
- **依据**（都读过原文）：Agent Skills 开放标准、SkillsBench（聚焦技能 +16.6pp）、Regression Tax（grounding/verification 比流程重要，技能存在即影响行为）、Vercel（常驻压缩上下文胜于按需技能，但要防决策点）、Anthropic 进阶工具用法（3 个工具不需要 Tool Search）。
- **一句提醒**：按 Regression Tax，`planned`（0 条）的模块**不装技能**；技能只要存在就会改变行为。

## 18. 2026-11-15 晚：两级结构与技能体系落地（**已实施**）

[`docs/architecture/modularization.md`](../architecture/modularization.md) §11 的七条未定事项，这一轮全部拍板并落地；
状态从「已定，未实施」改成「已实施」。以下是结果与实测数字。

**结构（`core/` + `adapters/` + 数据）**

- `core/` 20 个文件，纯 Node ESM：`store`（载入与三方校验）、`select`（模块/分区解析与拒绝）、`tables`（两级表）、
  `brief` / `lookup` / `check`、`scan/`（117 条规则的引擎 + 命令行壳，从 `tools/scan/` 迁入）。
- `adapters/dsh/host.mjs` 只做胶水：注册 provider + 3 个工具 + `Config`。
- `plugin/` 变成**纯产物**（642 个文件）：`core/**` 逐字节复制到 `lib/core/**`，适配层与数据拼进去。
  `tools/core-purity.mjs` 是新增闸门：core 零 `@deepseek-ai/*`、不读 `DSH_*` 环境、相对 import 不越出 core，
  并断言 `plugin/lib/core/` 与 `core/` 逐字节一致。

**模块（7 个就绪 + 4 个计划中）**

| 模块 | 原子 | 分区 | 技能 |
| --- | --- | --- | --- |
| ui | 142 | 15 | `ui-design` |
| copy | 103 | 23 | `copywriting` |
| a11y | 87 | 7 | `accessibility-review` |
| ux | 88 | 7 | `ux-design` |
| dataviz | 31 | 2 | `dataviz` |
| system | 19 | 3 | `design-system` |
| motion | 19 | 2 | `motion-design` |

计划中的 `i18n` / `perf-security` / `arch-state` / `tools` **不装技能**（Regression Tax：技能只要存在就改变行为）。

**域抽查（4 个子代理，489 条逐条判）**：确定错放 **26 条**，已改域并搬文件；另有 42 条存疑未动。
改动最大的是 `layout`：`SOC-07…12`、`SOC-24` 六条社群行为挪到 `component`（交互语义），`IDP-24/25` 的语义阅读顺序挪到 `a11y`；
`component` 里一簇 ARIA/表单语义（`IDP-14/15/16/19`、`FLUENT-35`、`USWDS-02`）挪到 `a11y`；`PUNCT-01…06` 从 `copy` 挪到 `typography`。
连同 `SOC-19…23` 的迁移，域分布变成 typography 50 · copy 103 · component 88 · a11y 87 · color 32 · dataviz 31 · motion 19 · space 19 · system 19 · icon 18 · layout 16 · depth 7（合计 489）。

**技能（8 个）**

- `frontend-design`（754 tokens）：路由表 + 三件必做的事 + 五条禁令；正文不放知识。
- 7 个模块导览（520–682 tokens）：正文里 `<!-- ATLAS:INDEX -->` 在 `get()` 时换成**当前开关下**的目录；
  目录 `ui` 312 tokens、`copy` 430 tokens，够小，因为二级表才是逐条的。
- 66 张分区表（`skills/<技能>/tables/<来源>.md`，ID 字母序，链到 `atlas/` 原文）。
- `tools/build-tables.mjs` 生成并 `--check`：表、目录、store 三方一致（行数、ID 集合、分区集合、文件集合）。

**三个工具**

- `atlas_brief`：任务词（CJK 二元组 + ASCII 词，去停用词）打分，按模块命中**推断** 1–3 个模块；
  基础分压得比命中低，所以一条正对题的「建议」压得过一条不相关的 P1 约束。实测「三档定价页」→ ui+copy，12 条决定 ≈565 tokens。
- `atlas_lookup`：一次 ≤3 条，取原文；分区卸载后直接拒绝。
- `atlas_check`：扫源码，按已装模块报命中 + 修法，并报「还有 N 条只能人看」。

**闸门 15/15**：新增 `build-tables --check`、`core-purity`、`plugin-test` 里的工具真跑与目录裁剪断言；
`plugin-test` 现在装了 `dsh-tools` / `dsh-skill` / `schemastery` 作为 devDependencies，能真的 import 插件入口。

**新结构带来的「会悄悄过期」的地方，都补了断言**（这些数字以前没有任何工具量过）：

- `selfcheck` 加「模块条数」：`modules/*.json` 的 `domains` 相加必须等于 489（域既不能漏认领，也不能被两个模块重复认领），
  再逐个对 README 里那一行的 7 个数字。实测改 `ui` 142→141 会 red。
- `selfcheck` 加「模块表」：`modularization.md` §2.1 的 11 行（条数 + 状态）与 §2.2 的 7 行（分区数 + 逐分区条数 + 跨模块来源本数）
  必须等于 store。这条是**审计逼出来的**：§2.2 那张表 7 行里 6 行是域抽查之前的口径（ui 写 14 个分区实际 15、copy 写 24 实际 23、
  a11y 写 8 实际 7、跨模块来源写 9 本实际 10 本），靠记忆维护的定量表格没有一道闸门量过。
- `selfcheck` 加「启动技能路由表」：`skills/frontend-design/SKILL.md` 必须为每个就绪模块写出技能名、**不许**出现计划中模块的技能名、
  提到的每个模块技能都得有目录。实测删掉一行 `motion-design` 会红。
- `selfcheck` 加「闸门数」：README / HANDOFF / release 里写的「N 道」对回 `gates.mjs` 的 `plan()`（12 道校验 / `--fix` 15 步 /
  `--browser` 13 道）。这个数字漂过三轮，现在漂不动了。
- `plugin-test` 加「配置闸门」：关掉 `wcag` 分区后 `atlas_lookup` 仍拒绝 `WCAG-01`（表裁剪只是不容易看见，**工具拒绝才是权威**）、
  关掉 `motion` 后 `atlas_brief` 拒绝按它作答、点名计划中的 `i18n` 时说「还是计划中的」而不是「没有这个模块」。
- `plugin-test` 加「Config 保住开关值」：给 `z.dict()` 加 `.volatile()` 会让 `Config({modules:{ui:false}})` 静默解析成
  `{modules:{}}`——开关失效且不报错。这条是量出来的（本机 schemastery 实测），断言把 `.volatile()` 加回去立刻红。
- `core/select.mjs` 的报错也改了：`resolveModule` 对计划中模块给专门说明（原来会说「没有这个模块」，模型会换个名字再试）。

**审计（子代理逐条核 modularization.md，2026-11-15）**：结论「结构全部落地、闸门全绿」，但**文档数字大面积过期**——
除了上面已修的 §2.1/§2.2，还改了 §2.3 的「144 条」→142、§3.2 全部表尺寸（ui 8,666 字符 / 142 行 / ≈5,633 tokens，
原来写 6,780/144/≈5-6k）、§4 的工具契约（`stack?` 未做、`budget?` 实现为 `max`、没有令牌起点与 packs/cases 索引）、
§5 里那个还不存在的 `client.mjs`、§9.1 的 dist 字符数（340,383 → 398,027）与 pack 字符数、§9.3 的版本号（0.2.1-rc.5 → 0.2.2-rc.1）、
§11.4 的 description 总量（2.4k → 1,377 字符）。

**发布面收尾（2026-11-15，按用户「先把交付面收干净」）**：

- `README.md` 的「在 DSH 里装」原来写 `add link:<本仓库>/plugin`——`pnpm` 只接受 `file:`/`link:` 之后的**绝对路径**，
  相对路径会被 `parseInstallSpec` 直接拒（"a local path must be absolute"）。已改成绝对路径并写清原因。
- README 的「装完多出 `ui-design` 技能…读 `references/packs/…`」是重构前的口径，已改成「8 个技能 + 三层披露 + 三个工具」；
  结构树补上 `core/` / `adapters/` / `modules/` / `cases/`。
- 来源口径原来是「23 本书 + 6 份公开规范」，与 `modules/sources.json` 对不上（21 book / 8 guideline / 1 standard / 5 wheel）：
  正确说法是「23 本有逐页文本 + 7 份按条款引的官方设计系统/指南 + 5 个轮子 = 35 个登记来源」。
- `plugin/locale/{en,zh}.json` 的标题还写着 `(ui-design)`、简介还说「按任务的包 + 扫描器」——那是用户装完在插件列表里看到的**第一句话**，已重写。
- `plugin/README.md` 漏了 `references/tells/`、`llms.txt`、`cases/`；`release.md` 还写 `version 0.2.0`。
  `plugin/README.md` 是 `build-plugin` 从 `adapters/dsh/README.md` 生成的——**改 `plugin/` 里的手写文件等于白改**，必须在 adapters 侧改。
- `motion-design` 的 description 说「CSS 属性性能细节的实测（用 atlas_check 加浏览器）」——`atlas_check` 只读源码，不测性能，已改。
- 新断言：`selfcheck` 的「版本号」（CHANGELOG 顶条 / release.md / modularization.md 三处对 `plugin/package.json`）。
  实测把 release.md 改成 0.2.9 立刻红。
- **`--fix` 的重建顺序本身是个 bug**：原来先 `build-atlas` 后 `build-tables`，而 `build-tables` 会重写
  `skills/*/index.md`、`build-atlas` 才把它们抄进 `dist/`——于是「重建」反而造出一次 `dist/` 漂移，
  第 6 道闸门当场红。已把顺序改成 `build-tables` → `build-atlas` → `build-plugin`，并在 `plan()` 里写了原因。
  这条值得记：闸门工具自己的顺序也是被闸门抓到的。
- **NOTICE 里的「待核」占位符与仓库路径**：出版信息真不在文件里，不编；改成「文件内未注明 / —」而不是留 TODO。
  `sources/`、`tools/`、`sources-map.md` 这类路径都加了「不随包分发」的限定，读者不会照着去找。
- **LICENSE.md 补了「发布包里只有这些路径」那张表**：原来只有仓库视角的切分表，而 `package.json` 写着
  「SEE LICENSE IN LICENSE.md」——装到包里看到的是 14 个不存在的目录，`locale/`、`icon.svg` 这些反而不在表里。
- **`engines` 从 `>=20` 改成 `>=24.9.0`**：DSH 0.2.2-rc.1 自己声明 `">=24.9.0"`，写 20 是错的。
- 包内代码/注释里的仓库路径（`tools/scan.mjs`、`tools/render-check.mjs`、`tools/build-tables.mjs`）都改成带上下文的说法；
  7 条原子的「修复」里写着 `tools/render-check.mjs`，改成 `render-check 脚本`（改长了一句会顶破 L3 预算，lint 当场抓到）。
- `plugin/README.md` 的「不联网、不起子进程」限定到 `lib/`：`scripts/render-check.mjs` 确实要驱动本机 Chrome。- 发布物实测：`npm pack --dry-run` = 642 个文件、891.5 kB tarball、2.5 MB 解包；顶层只有 `lib/ locale/ references/ scripts/ skills/`
  和 6 个元数据文件，没有 `docs/` `extracts/` `tools/` 泄漏。`repository` / `homepage` 字段仍空——仓库地址得用户定，不能编。
**补资料源（2026-11-15，按用户「先准备补齐资料源」）**：

- 先量了一遍「来源铺开度」：`dataviz` 31 条里 28 条来自 Storytelling with Data（90%）、`system` 19 条里 16 条来自 Atomic Design（84%）、
  `motion` 19 条里 16 条来自 Designing Interface Animation（84%）且第二来源是 Fluent 2（规范）——三个模块是**单本书撑起来的**，
  没有第二声音就没有冲突可检（33 条 `conflicts:` 全靠两来源说法不同）。反过来 `copy` 有 23 个来源、最高只占 12%，是过剩不是缺料。
- 候选与理由落成 [`source-plan.md`](source-plan.md)：买 Wilke（dataviz，全文免费）+ Kholmatova（system）+ Johnson（ux 的认知判据）；
  `i18n` / `perf-security` 先上免费标准（CLDR / UAX #9 / BCP 47 / W3C i18n；OWASP / Core Web Vitals）；`layout` 用 Every Layout（本地已有、未登记）；
  明确不补 copy、不靠书做 tools（框架书 18 个月过期，而分区是按 `framework@version` 记账的）。
- 顺带拦了一组「通说」（7±2 菜单、三次点击、首屏之上、8% 色盲、4.5:1 = 可读、Fitts 推大按钮）：这些**引不出原文**，见 `source-plan.md` §6。
- 顺序建议：先榨本地 HIG（173 页只贡献 7 条，是全库最大的「已付费未开采」）→ 免费标准 → 买书。

**补资料源 v2（2026-11-16，按用户「补齐资料源，可以多给几本」）**：

- 先按**域**又量了一遍，抓出 v1 漏掉的一个洞：`icon` 18 条里 16 条来自 The Icon Handbook（**89%**），比 motion 还薄，
  但因为它藏在 `ui`（整体 29%）里，模块表看不出来。→ **只按模块排会漏补料，要按域排。**
- 关键发现（推翻 v1 的「买三本」）：**Smashing 现在整站免费**。`smashingmagazine.com/ebooks` 每条都显示 “Free! Get the eBook”，
  直链无登录；四个链接 HEAD 实测 200 + `application/pdf`：Design Systems 40.3 MB / Form Design Patterns 6.3 MB /
  Touch Design 36.5 MB / Image Optimization 48.3 MB。**这四本比我上一版推荐的三本更该先做**：都是带页码的 PDF、都是网页体裁、一本开一个洞。
- 已登记的 21 本书里，`accessibility-for-everyone` / `inclusive-design-patterns` / `on-web-typography` **已经有了**，别再买；
  没登记但本地有的是 `sources/patterns/every-layout` 与 `sources/patterns/inclusive-components`（0 元，只花抽取时间）。
- 「批量买更便宜」的结论**反过来了**：订阅制单价最低，但**不给固定页码**，`loc` 会从「页」降级成「章」——
  对本库是最贵的选择。A Book Apart 官网已明说不再售卖，Marcotte/Nabors 只能二手纸书 → 又回扫描成本。
  真正贵的是入库工时（400 页 PDF 约 1–2 天/本，扫描件 2–3 倍）。**买一堆读不完比只买三本更贵。**
- 补了一个新洞的答案写进 `source-plan.md` §7：**向量库（RAG）不能当事实层**——不可复现（闸门是字节级 `--check`）、
  分块销毁 `loc`、相似≠权威（会优先召回转述）、把 33 条 `conflicts:` 平均掉、复核没有「第 N 页」。
  能用的位置只有一个：**召回层**（BM25 主 + 向量 rerank，`tools/find-pages.mjs`，零依赖，不进 `core/`）。
  顺带算了「我们已经在做的压缩」：6,820 页 → 2,242 笔记 → 489 原子（≈14 页/条），压缩键是 `(ref, loc, 原句)`。
- 通说清单加第 7 条：**44×44 不是 WCAG 要求**——2.5.8 是 24×24（AA），44×44 是 2.5.5（AAA），44 pt 是 Apple HIG 的建议，三条各有出处。

**遗留（写下来免得下次重新发现）**

- `clreq` 的 `source_tier` 不一致：standard 13 / book 6 / guideline 3。改它要重定核对方式（那 6 条没有 clause），本轮不动，
  `build-tables` 每次都会打印这条提醒。
- `atlas_lookup` 的描述里留着 `kind: case`，而案例库是空的（`cases/index.json` 的 `cases: []`），现在调它会报「还没有收录案例」。
  要么先收案例，要么把这句话从描述里去掉——**先留着**，因为案例是既定方向，去掉会忘记这条能力。
- **可视化设置页仍未做**，但契约已经核实到可动手的程度（[`modularization.md`](../architecture/modularization.md) §6）：
  挂载点是「插件」页的 `plugins.bundle.config`（`plugins.item` 被官方页面占着）；GUI 没有 schema 驱动的自动表单；
  静态包的客户端半侧**没有** `host.call`，只能 `ctx.remote.$mount(TYPERT_REMOTE)` 自挂 typert remote；
  通用设置层（`configForms` + `mutate`）接不住 dict 型配置。因此要写：宿主侧一个 `TypertRemoteService`（`state()` / `set()`）
  + 一个 `./typert` 产物 + 手写的 `lib/client.js`。**动手前需要把插件装进 profile 才能验证**，这一步要用户点头。
- `npm publish` 仍等人点头；人工复核仍 0/489。

## 20. 2026-11-16：书到手了（**只存，未登记、未抽取**）

按用户「先存不读」，这一轮只做落盘与书目建档，**没有开卷、没有抽取、没有登记 `modules/sources.json`**。

**免费五本（Smashing 直连下载）**：Design Systems（289 页）、Form Design Patterns（386 页）、
Touch Design for Mobile Interfaces（402 页）、Image Optimization（521 页）、Maturing Design Systems（下载中）。
前四本已用 pdfjs 实测**有文本层**，不必 OCR。

**九本付费书（用户提供，原件已删）**：Designing with the Mind in Mind（EPUB，3rd ed.）、Information Architecture 4e、
The Illusion of Life、Elements of Typographic Style 4e、Web Form Design、The Visual Display of Quantitative Information 2e、
Responsive Web Design 2e、Animation at Work、Better Data Visualizations。

**为什么删**：附件里每本都有两份——一份文件名干净、一份带 `(z-library.sk, 1lib.sk, z-lib.sk)`；
逐本比 SHA-256，**九对全部相同**，"干净"只是改名。所以这九份都属同一来源，用户决定删。
**我当时的错误**：只按文件名挑了"干净"那份，没有比哈希——等于什么都没筛。
书目与每本的入库要点没有丢，落在 `source-plan.md` §11；等合法副本到位再重建 `INFO.md`。

三条要记住的：

- **页数与文本层全部标「待核」**：没开卷就不写数字。尤其 IA / Illusion of Life / Tufte / Bringhurst 都是 50–70 MB，
  很可能是扫描版——抽取第一步先测文本层，别直接进 `pdf-extract`。
- **Johnson 是 EPUB**：没有稳定页码，而本库 `loc` 优先页码。这本的 `loc` 定为「章 + 准则序号」，并必须写明版次
  （2nd 与 3rd 的准则编号不同）。
- **下载器踩过的坑**（写下来免得重来）：`Invoke-WebRequest` 在 `smashed.by` 上会 `schannel: server closed abruptly`
  或静默截断；必须用 `curl -C -` 断点续传 + **读到 `%%EOF` 才算完整**。只看字节数会误判
  （Content-Length 是十进制 MB，`Get-Item.Length` 是字节，两者差 4.6%，我因此一度以为 38.48 MB 是截断）。
  脚本在 `.exp/fetch-ebooks.ps1`（gitignored）。

**下一步不是抽书**：先把五本 Smashing + 两个本地 patterns 登记进 `modules/sources.json` 与 `docs/sources-map.md`，
一次把 README 的「35 个登记来源 / 23 本有逐页文本 / 6,797 页 / 2,242 条笔记」改到位；然后再按
「一域一本、每本 10–15 条试点」推进。

## 21. 2026-11-26：引文与页码核验（工具补洞 + 32 处修正）

报告在 [`loc-audit-2026-11-26.md`](loc-audit-2026-11-26.md)。起因是给 Smashing 五本做入库准备时发现
**PDF 页序号 ≠ 书上印的页码**（Form Design Patterns 差 2、About Face 差 30），而旧版 `check-verbatim`
只做全文 `includes`——页码写错照样判通过。

两处工具改动：

- `pdf-extract.mjs` 自己测偏移（读书眉页码取众数），`pages.jsonl` 每条多一个 `printed`，
  `meta.folio` 记证据强度；`--folio-only` 可巡检。测了 11 本 PDF，与旧表手工核过的 0/+1/+30/+28 全吻合，
  另补上旧表漏记的三本（+16 / +8 / +5）。完整表进了 `docs/sources-map.md`。
- `check-verbatim.mjs` 改成**按页校**，判定扩到 6 档（exact / loose / HYPH / PRINTED / 不可核 / FAIL），
  并解决三个真障碍：跨行断字（`bal-\n\nance`）、EPUB 残留的 HTML 实体（`&rsquo;`）、一原子引多本书。

核对结果（语料直接取自 489 条原子自己的引文行）：

| 档 | 数 |
| --- | --- |
| exact（逐字 + 页码一致） | **438** |
| loose（标点不一致） | 1 |
| HYPH（只差连字符/大小写） | 1 |
| 不可核（引网页规范） | 2 |
| FAIL | **0** |

写入 32 处：CLREQ-18 的 `loc` 从 `p.90` 改 `p.89`（英文原句在 89，90 是中文版），
31 条引文按源文本原样抄回（主要是直引号→弯引号）。撤回 2 条机械修复：YW-01 的源文本带转义残渣
（`典范\"？`），DATA-17 改完会变成小写起句。

**两个工具的严格度不同**：`verify-atoms`（gate 4）折平引号/破折号、忽略大小写、允许 ±1 页，管全量 489 条；
`check-verbatim` 是「逐字 + 同一页」的严格版，管入库。176 条引网页规范的没有页码概念，只有前者能核
（在源树里找字符串）——能证明引文存在，不能证明它属于声称的那一条。
**另一个坑**：`docs/research/review-batches/` 的复核包每个原子只标一个来源，用它当校验语料会
把别的书的引文按错的 ref 去查（我第一版因此报了 9 条假失败）——那批包要能用于核引文，得让每条引文自带 ref。

跑完 `gates.mjs --fix`：**15/15 通过**。

## 22. 2026-11-26 晚：十四本书入库（登记 → 抽取 → 偏移 → 笔记 → 3 条原子）

这一轮只做「把书变成可引用的东西」，不做批产。结果是：**书全部可查了，原子只加了 3 条**（用来验证链路，不是为了凑数）。

**事实（可复算）**

| 项 | 值 | 复算 |
| --- | --- | --- |
| 登记来源 | **49**（35 book / 8 guideline / 1 standard / 5 wheel） | `modules/sources.json` |
| 有逐页文本 | **36 份**（34 本书 + clreq + GDS 风格指南） | `node tools/coverage.mjs` |
| 页数 | **11,526**（原 6,797 + 4,729） | 同上 |
| 带研读笔记 | **23 份**（6 份是这一轮新写的） | 同上 |
| 笔记条数 | **2,360**（+118） | 同上 |
| 原子 | **492**（+3：BDV-01/02/03） | `node tools/selfcheck.mjs` |
| 闸门 | 15/15 | `node tools/gates.mjs` |

**13 本抽取、1 本只登记**：12 本 PDF（4,445 页）+ 1 本 EPUB（284 段）；Tufte 是纯扫描（191 页、抽样 20 页零文字层），**不抽文本**，要用先 OCR 再目验或换文本版。

**偏移（PDF = 书页 + N）全部是测出来的，没有一本落在「none」**：IA 22 · Web Form 28 · Better Data Viz 15 · Responsive 7 · Animation 6 · Illusion 4 · Design Systems 1 · Form Design Patterns 2 · Touch 1 · Image Opt 1 · Elements 0 · Maturing 0。两种独立量法互相对过（首尾行取样 vs 整页数字行直方图），众数单一。

**补掉探测器两个会让整本页码静默错位的洞**（都在 `tools/pdf-extract.mjs`）：

1. **逐字排版的页码**：Better Data Visualizations 的 `142` 抽出来是 `1 4 2`，旧代码只吃到 `1` → 票数散掉 → 判「无证据」→ 按 0（真值 +15）。现在开头被空格拆开的 2–3 位数先合回去。
2. **页码不在首尾两行**：Web Form Design 每页都有单独一行的页码，但压在页脚水印（`Download at Boykma.Com`）之上，窄窗永远看不见 → 判「无证据」→ 按 0（真值 +28）。现在窄窗无结论时再做**宽搜**（整页独立数字行，门槛 ≥8 页 / ≥80%），`meta.folio.window` 记是哪一档给的结论。

**版次与副本质量：三处清单写错了，按文件本身纠正**（都回写进 `sources/books/INTAKE-2026-11-16.md` 与 `NOTICE` §2a）

- **Designing with the Mind in Mind**：清单记 3rd ed.（2021），实际 EPUB `dc:date` 是 **2013-12 → 第 2 版**。2nd 与 3rd 的准则编号不同，引用必须写版次。
- **The Elements of Typographic Style**：清单记 4e 2012，实际元数据标题 `v3.0`、正文有「Afterword to the Third Edition」→ **第 3 版**；Producer 是 `Paper Capture Plug-in`、**文本层是 OCR**。
- **Responsive Web Design**：清单记 2e 2014，实际 CreationDate 2011-05-31、全书 5 章 157 页 → **更像第 1 版**；标「待核」。
- 另两条：**The Illusion of Life** 是 Internet Archive 扫描 + OCR（引文须目验）；**Web Form Design** 每页带第三方下载站水印（来历存疑，只用它核引文）。

**流程纠正（用户 2026-11-26 指出）**：原文长段不能进**任何**长期上下文——包括负责读书的那层子代理。
改成三层：主代理只收统计 → 编排代理只收紧凑行 → **叶子读页代理**（一个页窗 ≤20 页、最多回 3 条、回完即弃）。
扇出用 `workflow` 分批（每批 4 个叶子，子代理并发上限 8）。实测：`responsive-web-design` 8 窗 → 21 条、`animation-at-work` 8 窗 → 15 条，两条都 100% 逐字命中。

**笔记怎么验**：`.exp/verify-notes.mjs` 逐条回原文找引文（严格 → 折引号/连字符 → 去掉非字母数字），
不通过再去全书找一遍以区分「页码错」与「引文被改写」。118 条新笔记：**117 条严格逐字、1 条折标点、0 条页码错、0 条找不到**。
顺手扫了旧笔记，发现 **28 处 ±1 页码**（老问题，原子侧有 ±1 容差所以闸门一直是绿的）。

**这一轮学到的两件事**

1. **「探测器没看见」不等于「书上没有」**。两本书的页码都是存在却被取样窗口挡在外面，结论却已经落成「按 0 处理」。凡是默认值，都要在输出里写清它是**假设**还是**测量**——`meta.folio.confidence` 现在也记 `window`。
2. **子代理也会把原文堆进上下文**。不是它不守规矩，是我给的指令只写了「回紧凑表格」，没写「你不许自己读整段」。指令里必须写明：原文只能进**会被销毁的叶子**。

**没做到的**：剩余 7 本还没有笔记（Illusion of Life / Touch Design 的 PDF 无大纲；Tufte 无文字层；Mind in Mind 的 `loc` 只能用章 + 小节）；118 条笔记只落了 3 条原子；`perf-security` 仍是计划中模块，`image-optimization` 的 521 页还没有归属域。

## 23. 2026-11-27：笔记开始变原子（motion 19 → 30）

上一轮把 14 本登记完、6 本出了笔记，但**笔记不是产品**——`dist/` 里没有它，AI 也读不到它。这一轮先把已核过的笔记压成原子，同时用叶子链路补掉一本无大纲的书。

**The Illusion of Life（584 页，OCR 层，PDF = 书页 + 4）**：第 3 章 The Principles of Animation 是 `motion` 缺的那块原理锚。切成 3 个页窗（p.55–70 / 71–88 / 89–106），3 个**一次性叶子**各读一个窗、各回 ≤3 行，回完即弃；我只收到 9 行紧凑笔记。校验：9/9 严格逐字、0 页码错、0 找不到（`.exp/verify-notes.mjs`）。

**这一轮出 11 条原子**（`verify-atoms` 503/503 全 verified，`lint-atlas` 0 error）：

| 来源 | 新原子 | 内容 |
| --- | --- | --- |
| animation-at-work | `MOTION-17…24` | 变幅要可察觉又不致迷失 · 消突变的目的是不切上下文 · 别要求并行追踪两处运动 · 过渡一次交代三个方位 · 补充内容先看视线锥 · 先有规则再有单条动效 · 退场也要动效 · 加载顺序不能倒置（唯一 `render`） |
| the-illusion-of-life | `MOTION-25…27` | 状态改变前先给预备 · 位移走弧线别用直线补间 · 次要动效必须从属主动作 |

去重边界写在各条「证据与边界」里：`MOTION-17` 与既有 `FLUENT-32`（换区用淡变）分开——前者管**幅度**，后者管**过渡类型**；`MOTION-22`（先有规则）不替项目定数值；`MOTION-26` 明确「短到看不出弧度时不必加复杂度」。

**顺带暴露的账**：新来源不只加原子，还要动 5 处结构登记——`motion` 分区 2 → 4（新增 `animation-at-work 8`、`the-illusion-of-life 3`）、技能表 `motion-design/tables/` 多 2 个文件、README / HANDOFF / STATE / modularization / 插件简介的条数。`selfcheck` 一次性点出 18 处过期数字，`gates --fix` 重建 `dist/` 与 `plugin/` 后 **15/15 全绿**。

当前：**503 条原子 / 12 域**（建议 223 / 约束 280），49 个登记来源、36 份逐页文本、11,526 页、24 份带笔记 / 2,369 条笔记。

## 24. 2026-11-27：`system` 域从 19 到 28，并用侦察代理拆掉一本「无大纲」的书

**Design Systems（Kholmatova）→ 9 条原子**：`DSY-01/02/03/04/09/10/13/14/16`，`system` 域 19 → 28。选的是**设计系统作为治理对象**的那部分，而不是组件本身：功能模式 vs 审美模式分开判、用动词定义模式、盘点的目标是共识、先判「何时用」再谈视觉一致、系统之外留实验出口、模块之间也要定关系、通用模块过多致平庸、要牺牲目的才合并就别合并、找不到模式人就绕开系统。

**Maturing Design Systems（Callahan, 2026）→ 18 条笔记**，两级分工：先派 1 个**侦察代理**只读每页前 3 行（每行截 60 字）建章节图，再按图派 6 个**一次性叶子**读正文（p.76–93 / 95–112 / 123–140 / 189–206 / 225–242 / 267–284）。校验 18/18 严格逐字。侦察代理顺带纠正了 `sources-map` 里那份**错**的章起点：PDF 大纲的 `dest` 是一份 1309 页母版的坐标，照它换算会得到 2 / 34 / 75 / 122…，真值是读正文首行量出来的 **35 / 75 / 123 / 153 / 189 / 225 / 267**。这也是一条通用教训：**书自带的大纲不是测量结果，是另一份元数据**。

**两条 lint 当场抓错（都不是我肉眼发现的）**：

1. `A17` 交叉引用悬空：`DSY-13` 的边界写了「与 `DSY-14` 是同一条判据的两面」，而 `DSY-14` 当时还不存在 → 补出这条原子（它本身也是该收的约束）。
2. `A16` 语气不匹配：三条断言用了绝对语气，原文只有 `should`（`MOTION-23`、`DSY-09`、`DSY-10`）→ 没改断言，而是逐条写 `modality_check` 说明「原文是推荐语气，本库按 X 记为约束」，把判断留痕。

**自己踩的坑**：§2.1 的 `system` 行说明里写了「已迁出 `ux`」，而 `selfcheck` 是按「第一行包含 `` `id` `` 的行」取值的——于是 `ux` 那一行被我的说明劫持，报「ux 写 28 条，实际 88」。教训：**表格单元格里不要提别的模块 id**，检查器分不清那是说明还是数据。

当前：**512 条原子 / 12 域**（建议 230 / 约束 282；`judgment` 290、`render` 105、`scanner` 117），49 个登记来源、36 份逐页文本、11,526 页、**26 份带笔记 / 2,387 条笔记**；`dist/AGENTS.md` ≈1441 tokens、`llms.txt` ≈466；**闸门 15/15**。

**下一步**：Maturing 的 18 条笔记还没变原子（`system` 还有料可补）；`touch-design` / `elements-of-typographic-style` / `web-form-design` / `image-optimization` / `designing-with-the-mind-in-mind` 五本仍无笔记；`layout` 域的 63 条笔记（IA 21 · RWD 21 · FDP 21）一条都还没出原子。

## 25. 2026-11-27：`layout` 第一次有第二来源，以及 verify-atoms 的三个假阴性

**Information Architecture（4e, 2015）→ 8 条原子**：`IA4-01/02/04/05/06/08/16/22`，`layout` 域 16 → 24（`ui` 模块 142 → 150），分区 15 → 16。选的是**结构性判断**而不是这本书的例子（举例里的站点基本都消失了）：搜索与浏览要能互转、异质内容别硬套一套分类、混合方案只在浅层成立、层级压在两三级、会长的站宽而浅、精确方案只服务已知项、结果信息量随确定度调、分面问的是「怎么描述」。

**`verify-atoms` 连报 3 条 mismatch，但引文一条都没错**——是工具把真话判成了假话，三处原因各不同：

1. 出版社用 **U+2010 做行末断词**（`organiza‐\ntion`），归一表里只折了 `– — −`，漏了 U+2010 → 引文里的 `organization` 永远对不上。补进折叠集合。
2. **复合词在行末断开**（`narrow-and-\ndeep`）时，既有规则会把连接号吃掉，归一后得到 `narrow-anddeep`，而引文写的是 `narrow-and-deep`。这类无法与「真断词」区分，所以加一条兜底：两边都去掉连接号再比一次（只差连接号才算通过）。
3. 这两条修完，剩下的一条仍然失败，才暴露出第三层：`p.N` 按 **PDF 页索引**比对，而这本书 `PDF = 书页 + 22`——我的 `p.69` 确实是 PDF 第 69 页、也确实落在 Ch3，问题只在上面两条折叠规则。

修完后 **520/520 全 verified**。教训写在这里：**mismatch 不等于引文错**，先看是不是归一化的假阴性，别急着改引文（差点把三条正确引文改坏）。

当前：**520 条原子 / 12 域**（建议 238 / 约束 282；`judgment` 298、`render` 105、`scanner` 117），49 个登记来源、36 份逐页文本、11,526 页、26 份带笔记 / 2,387 条笔记；**闸门 15/15**。

## 26. 2026-11-27：`layout` 有了移动侧的第二只脚

**Responsive Web Design（2e）→ 8 条原子**：`RWD-02/05/06/08/13/16/19`（`layout`）+ `RWD-03`（`typography`），`layout` 24 → 31、`typography` 50 → 51、`ui` 模块 158。

取的是**原则与换算**，不取它的代码——这本书 2011/2014 年的 CSS 已经没有 `srcset`、没有容器查询，照抄代码就是引一份过期实现。所以收的是：不按设备拆分内容、流式网格别用固定留白、百分比内边距的除数是元素自身宽度、`width: 100%` 与 `max-width: 100%` 不是一回事、断点按视口不按设备、媒体查询本身不等于响应式、移动优先是写样式的顺序、相对字号 = 目标 ÷ 上下文。

`RWD-03` 是一个**换算**而不是一条禁令，`detect` 也写 `judgment`（它判的是「分母取对了没有」，机器只能看出 `24em` 这种明显错误）。`RWD-06` 与 `RWD-05` 互相引用：一个说留白要按比例，一个说比例的分母是谁。

当前：**528 条原子 / 12 域**（建议 242 / 约束 286；`judgment` 306、`render` 105、`scanner` 117），49 个登记来源、36 份逐页文本、11,526 页、26 份带笔记 / 2,387 条笔记；**闸门 15/15**。

**下一步**：Maturing 18 条仍待落原子；`layout` 还剩 26 条未成原子的笔记（RWD 13 · IA 13）；`component` 还有 13 条表单模式笔记待落；5 本无笔记的书排在后面。

## 27. 2026-11-27：表单模式进场，`conflicts` 从 34 涨到 37

**Form Design Patterns（Silver, 2018）→ 8 条原子**：`FDP-02/03/05/06/08/09/12/16`，`component` 域 88 → 96（`ux` 模块同增），分区 7 → 8。

这一轮的重点不是「又收了 8 条」，而是**三处真冲突**——它们不是措辞不同，是结论相反：

| 新条目 | 与谁冲突 | 冲突点 |
| --- | --- | --- |
| `FDP-05` 别把实时校验当默认 | `FORM-11`（About Face 4, p.646） | 一边说校验要尽量接近实时，一边说实时反馈要么太早要么太晚 |
| `FDP-06` 别用禁用按钮代替报错 | `FORM-13`（Designing Interfaces, p.398） | 一边说保留用户控制权、按钮照点，一边说占位符还在就该禁用完成按钮 |
| `FDP-09` 多数字段必填时改标可选 | `FORM-08`（Designing Interfaces, p.41） | 一边标必填、一边标可选，前提条件不同、做法相反 |

按惯例**都不裁决**：`conflicts:` 里写明对方出处与情境，正文的「证据与边界」写清本条的适用前提。这也是补料的真实价值——单本书只能给一条规矩，两本书才暴露规矩的边界。

另外两条被 `A16` 挡了一下（原文是 `often` / `should`，断言写成绝对），都补了 `modality_check` 说明而不是改断言：`FDP-05` 记的是「不要把实时校验当默认」而不是「禁止实时反馈」。

当前：**536 条原子 / 12 域**（建议 244 / 约束 292；`judgment` 314、`render` 105、`scanner` 117），49 个登记来源、36 份逐页文本、11,526 页、26 份带笔记 / 2,387 条笔记、**37 条 `conflicts`**；**闸门 15/15**。

## 28. 2026-11-27：`system` 从 28 到 37，治理线凑齐三家

**Maturing Design Systems → 9 条原子**：`MDS-02/03/04/05/07/08/09/13/15`，`system` 域 28 → 37，分区 4 → 5（`maturing-design-systems 9`）。至此这个域有**三个来源**在谈治理：Atomic Design（结构）、Design Systems（模式与语言）、Maturing（成熟度与组织）。

收的九条都是「系统团队怎么活下来」：原则要写今天不写愿景、进件低摩擦但排序严格、文档精力投向卡点、贡献向所有职能开放、只服务一方就活不下去、让人参与流程才换得动、三个 E 不能只做一遍、一致性靠文化不靠库、产品经理是采用的守门人。

**一个小插曲**：`MDS-08` 的边界里写了「贡献渠道对设计、内容、前端同时开放（`MDS-05`）」，而 `MDS-05` 当时还没写——`A17` 又一次在我落笔的同一轮里抓出悬空引用，于是把它补出来（贡献向所有职能开放）。这条规则已经救过两次：**先写关联再写被关联条目，一定会在同一轮被抓住**。

当前：**545 条原子 / 12 域**（建议 249 / 约束 296；`judgment` 323、`render` 105、`scanner` 117），49 个登记来源、36 份逐页文本、11,526 页、26 份带笔记 / 2,387 条笔记、37 条 `conflicts`；**闸门 15/15**。

**下一步**：笔记转原子还剩 `layout` 26 条、`component` 13 条、表单模式 13 条；五本无笔记的书（Touch Design / Elements of Typographic Style / Web Form Design / Image Optimization / Mind in Mind）——其中前三本有文字层，可以走现成的叶子链路，Mind in Mind 需要先定「无分页来源」的引用规则。

## 29. 2026-11-27：又一本「无大纲」的书，以及侦察代理这条新工序

**Touch Design for Mobile Interfaces（Hoober, Smashing, 402 页）**：PDF 没有大纲，书脚还把 ISBN 残片混进页码行（偏移仍测得 +1，众数 12/16）。

流程固化成两步，这轮证明它可复用：

1. **侦察代理**读「每页前 3 行」（每行截 60 字）→ 建章图。它读出 14 章起点（22 / 38 / 62 / 74 / 86 / 116 / 144 / 178 / 198 / 222 / 266 / 292 / 344 / 378），并顺带发现「每章前有一页纯标题扉页 + 其后一页空白页」——这是只看大纲永远看不到的结构。
2. 按章图切 **6 个 ≤18 页的窗口**，派 6 个**一次性叶子**读正文，各回 ≤3 条。

回收 **18 条笔记，18/18 逐字命中**（17 严格 + 1 折标点）。内容是 `layout`/`component` 缺的触摸侧：角落目标约 12 毫米、中心密边缘稀、别用像素定触控尺寸、最小可点不等于最合适、相邻目标要留间距、图标配文字标签、整块可点、危险项远离常用项、别追 100% 命中率、控件也要有尺寸上限、内联链接必须下划线、视差不等于命中点。

**两条工序教训**：
- 「书没有大纲」不等于「结构不可知」——**读首行就是一份目录**，成本是每页三个短行。
- 侦察代理回的是**结构**（页号 + 标题），不是原文；它在返回前就把原文丢掉了。这正是三层委派该有的样子：叶子读原文、侦察不出正文、编排只看统计。

当前：**548 条原子 / 12 域**（建议 252 / 约束 296；`judgment` 326、`render` 105、`scanner` 117），49 个登记来源、36 份逐页文本、11,526 页、**27 份带笔记 / 2,405 条笔记**、37 条 `conflicts`；**闸门 15/15**。

**下一步**：把 Touch Design 的 18 条笔记落成原子（`layout`/`component`）；还剩四本无笔记的书：Elements of Typographic Style（OCR，引文须目验）、Web Form Design（+28，每页带下载站水印）、Image Optimization（521 页，需先定归属域）、Mind in Mind（EPUB 无页码，需先定引用规则）。

## 30. 2026-11-27：触摸侧 9 条原子，`layout` 破 39

**Touch Design 的 18 条笔记 → 9 条原子**：`TDM-01/02/03/07/08/14/18`（`layout`）+ `TDM-11/12`（`component`）。`layout` 32 → 39、`component` 98 → 100、`ui` 166、`ux` 100。

**这一轮最值得记的是「尺寸要上下夹住」**：库里有 `WCAG-01`（可点目标至少 24×24）这类下限，也有本轮新收的 `TDM-01`（边缘与角落约 12 毫米才能稳在 95% 命中）与 `TDM-14`（**尺寸也有上限**——按钮大到像横幅就不再被认成按钮）。三条放在一起才构成一个区间；单看任何一条都会把设计推向一端。`TDM-03` 又把这个区间换了坐标系：不要再拿 px 当尺寸依据，同一个像素值在不同密度下能差出三成。

**两条与既有条目的分工写进了边界**：`TDM-07`（整块可点）与 `DI-07`（目标周围那圈空白也可以点）一个管容器内部的 padding、一个管外部空白；`TDM-12`（正文内联链接必须下划线）与 `IDP-29`（行内链接不能只靠颜色区分）一个是具体做法、一个是判据。

**踩到的两个格式坑**（都是 lint 当轮抓的，不是事后发现）：

1. `platform: touch` 不在枚举里（`any/apple/material/fluent/govuk/web`）——7 个文件一起改成 `any`。触摸不是平台，是输入方式，枚举里本来就没有它。
2. `A16` 又挡了 4 条：原文写 `often` / `should` / `generally`，断言写成绝对语气。照旧不改断言，逐条写 `modality_check`。

**流程上的一条顺序教训**：`build-tables` 读的是 `build-atlas` 产出的 store。先跑 tables 再跑 atlas，表会拿旧 store 生成，闸门会报「列了某分区但这一模块里没有」——**改完原子要先 `build-atlas`，再 `build-tables`，最后 `gates --fix`**。

当前：**557 条原子 / 12 域**（建议 253 / 约束 304；`judgment` 335、`render` 105、`scanner` 117），49 个登记来源、36 份逐页文本、11,526 页、27 份带笔记 / 2,405 条笔记、37 条 `conflicts`；**闸门 15/15**。

**下一步**：还剩四本无笔记的书——Elements of Typographic Style（OCR，引文须目验）、Web Form Design（每页带下载站水印）、Image Optimization（521 页，需先定归属域）、Mind in Mind（EPUB 无页码，需先定引用规则）。

## 31. 2026-11-27：表单完成了 — 加 5 条原子，Web Form Design 补上 18 条笔记

**Form Design Patterns 剩下的 5 条 → 原子**：`FDP-07`（错误文案不写 Please，`copy`）、`FDP-15`（登录标签写清接受的账号，`copy`）、`FDP-18`（搜索按钮写明检索范围，`copy`）、`FDP-11`（优先原生控件，`component`）、`FDP-19`（筛选别一选就自动提交，`a11y`）。这本 21 条笔记已落了 **13 条**原子，覆盖 `component`/`copy`/`a11y` 三个域——一个表单模式库本该如此跨域。

**Web Form Design（Wroblewski, 2008）→ 18 条笔记**，18/18 逐字命中（17 严格 + 1 折标点）。这本的侦察代理发现了一件对叶子很关键的事：**每页前两行是页眉**（书名 + 印刷页码），正文从第 3 行开始，另有 `Download at Boykma.Com` 水印行。这条写进了叶子指令，否则引文会把页眉抄进去。

回收的 18 条正好接住本轮新增的原子：顶对齐标签加速完成、标签别放进输入框、同一表单别混用对齐、动作左对齐放输入下方、**用撤销替代重置**、错误不能只靠颜色、错误别放模态框、成功提示要短、只校验用户不确定的字段、填完再给反馈、别在输入中改写、能推断就别问、红色只留给错误、默认值要对用户有利、开场别先出注册表单、别把注册字段拆成多页、自动建号须可找回。

**三条值得单说的**：
- `WFD-05`（撤销替代重置）与既有 `UNDO-03`（会变成永久结果的动作要能撤销）同向，但它更具体：不是「给大动作配撤销」，而是「把一键清空这个按钮本身改成 Undo」，并因此要求输入过程中持续保存。
- `WFD-10`（只校验不确定的字段）与 `FDP-05`（别把实时校验当默认）**不是同一条**：前者限定「校验谁」，后者限定「什么时候校验」。
- `WFD-11`（填完再给反馈）与 `FORM-11`（尽量接近实时）**真的冲突**——都收下，不裁决。

**流程上踩的坑**：`§2.2` 的分区表要跟着 store 走，一次加三类域（`copy` +3、`a11y` +1、`component` +1）会同时改三行 + 「跨模块来源」计数；`build-atlas → build-tables → gates --fix` 的顺序这次没再出错。

当前：**562 条原子 / 12 域**（建议 255 / 约束 307；`judgment` 340、`render` 105、`scanner` 117），49 个登记来源、36 份逐页文本、11,526 页、**28 份带笔记 / 2,423 条笔记**、37 条 `conflicts`；**闸门 15/15**。

**下一步**：还剩三本无笔记的字：Elements of Typographic Style（OCR，引文须目验）、Image Optimization（521 页，需先定归属域）、Mind in Mind（EPUB 无页码，需先定引用规则）；笔记转原子的积压还有 `layout` 12 条、`component` 5 条、`copy` 4 条。

## 32. 2026-11-27：OCR 书也能逐字核验，`typography` 多了 18 条笔记

**Web Form Design 的 5 条笔记 → 原子**：`WFD-10`（只校验用户不确定的字段）、`WFD-11`（填完再给反馈，`a11y`，与 `FORM-11` 冲突并记入 `conflicts`）、`WFD-13`（能推断就别问）、`WFD-14`（红色只留给错误，`copy`）、`WFD-05`（用撤销替代重置）。

**The Elements of Typographic Style（Bringhurst, 第 3 版）→ 18 条笔记**，18/18 逐字命中。这本是**纯 OCR** 文本层，我原本以为会是这轮最大的风险，结论相反：**OCR 反而让「逐字」更容易成立**——因为引文是照 OCR 原文抄的，只要不改字就必然对上；真正的风险是我们**替 OCR 纠错**（把 `typog-raphy` 改成 `typography`），那才会 mismatch。所以叶子指令里写的不是「引文要正确」，而是「**照抄，包括错字**」。

侦察代理还标出了这本书的**不可引用区**：50–51、255、273、287–300 是整页字体样本与字形表，OCR 出来是大段乱码；附录 B–E（301–356）是字形/术语/铸字厂条目。章图也拿到了：The Grand Design 17 · Rhythm & Proportion 25 · Harmony & Counterpoint 45 · Structural Forms & Devices 61 · Analphabetic Symbols 75 · Choosing & Combining Type 93 · Shaping the Page 143 · The State of the Art 179 · Grooming the Font 198。

回收的 18 条覆盖 `typography` 缺的那层「度量」：行长 45–75 字符（66 理想）、插入块垂直空间取整行距、行长越长行距越大、字号阶梯必须收敛、字重随字号反向调、强调词不带标点、以留白而非字号立威、有标题的首段顶格不缩进、注释字号不得大于正文、先只用一个字体家族、字号克制行距补足、行长与版心比例先定、版心用上下限而非精算、页面比例如音程选协和、页面形状先于内容说话、两端对齐字距弹性上限五分之一、两端对齐按段落计算、屏幕正文选低对比字体。

**一处登记纠错**：`sources-map` 原写「4e, 2012」，按文件里的 `v3.0` 与正文的 Afterword to the Third Edition 改成**第 3 版**。

**又踩一次同样的坑**：`§2.2` 的分区表用脚本替换时，`copy` 行里出现了两个 `web-form-design 1`（两次替换都命中）。闸门没报（它按去重后的集合算），是我自己 `show-rows` 才看见。**改表格要用「整行替换」，不要用「片段追加」**——这已经是第二次因为片段匹配出问题。

当前：**567 条原子 / 12 域**（建议 257 / 约束 310；`judgment` 345、`render` 105、`scanner` 117），49 个登记来源、36 份逐页文本、11,526 页、**29 份带笔记 / 2,441 条笔记**、38 条 `conflicts`；**闸门 15/15**。

**下一步**：Elements 的 18 条笔记待落原子（`typography`）；还剩两本无笔记的书——Image Optimization（521 页，需先定归属域）、Mind in Mind（EPUB 无页码，需先定引用规则）。

## 33. 2026-11-27：`typography` 从 51 到 60，并给两本「卡规则」的书定了做法

**Elements 的 18 条笔记 → 9 条原子**：`ETS-02`（插入块垂直空间取整行距）、`ETS-04`（字号阶梯必须收敛）、`ETS-07`（以留白而非字号立威）、`ETS-09`（注释字号不得大于正文）、`ETS-12`（行长与版心比例先定）、`ETS-13`（版心用上下限而非精算）、`ETS-16`（两端对齐字距弹性限五分之一）、`ETS-17`（两端对齐按段落算）、`ETS-18`（屏幕正文选低对比字体）。`typography` 51 → 60、`ui` 175。

**刻意没出的 9 条**，都是与既有原子重复：`ETS-01`（行长 45–75）与 `RU-TY-03` 数值完全一致；`ETS-03`（行长越长行距越大）已有 `TYPO-01`；`ETS-05`（字重随字号反向调）已有 `TYPO-07`。**补料的价值不是把同一句话再说一遍**，重复的宁可留在笔记里。

`ETS-09` 是一次「方向照搬、数值不照搬」的示范：原书给的是印刷点数的 8–9pt，网页上 8pt≈10.7px 已低于可读底线；原子写「注释不得大于正文」，把数值改成应用值并在边界里注明这是按无障碍要求收紧的。

**两本卡规则的书，做法定了下来**（下一轮开工）：

1. **Image Optimization（521 页）**：内容确实是性能——图片格式、压缩、响应式图片、懒加载。强行塞进 `layout`/`component` 会让分类说谎，所以正确做法是**新增 `perf` 域**，并把计划中的 `perf-security` 模块激活为 `thin`。这要动五处：`lint-atlas` 的域枚举、`modules/perf-security.json` 的 domains、`build-tables` 生成的技能与表、启动技能路由表、README/插件简介的模块数。属于**结构性变更**，不能和「读一本书」混在一轮里做。
2. **Mind in Mind（EPUB，无页码）**：`A7`/`A14c` 要求 `p.NNN`，而这本书只有章与节。做法是给工具加一条**按章核验**路径：`loc: "Ch.5 §4"`，`verify-atoms` 解析到 `extracts/*/text/chapters/NNN.md` 里查引文。这样「无分页来源」也能机器核验，而不是靠人眼。

两条都不在这轮硬推——**规则先定、再动工**，比一边写原子一边改契约便宜。

当前：**576 条原子 / 12 域**（建议 261 / 约束 315；`judgment` 354、`render` 105、`scanner` 117），49 个登记来源、36 份逐页文本、11,526 页、29 份带笔记 / 2,441 条笔记、38 条 `conflicts`；**闸门 15/15**。

**下一步**：先做 `perf` 域的结构性变更（枚举 + 模块 + 技能 + 文档），读 Image Optimization；再做 EPUB 的按章核验，读 Mind in Mind。

## 34. 2026-11-27：Elements 再补 4 条，Image Optimization 读完（笔记待入 atlas）

**Elements 又出 4 条**：`ETS-06`（强调词不带标点）、`ETS-08`（有标题的首段顶格，边界里写明与中文段首缩进 `CLREQ-08` **不是冲突**，是两套正字法）、`ETS-10`（先只用一个字体家族）、`ETS-14`（页面比例如音程选协和）。`typography` 60 → **64**、`ui` **179**、原子 **580**。

**Image Optimization（521 页）→ 18 条笔记**，18/18 逐字命中。侦察代理读出 22 章（`<img>` 26 · 画质 44 · 格式 55 · 色彩 69 · 解码 81 · 测量 101 · JPEG 116 · PNG 145 · WebP 171 · SVG 201 · 响应式 224 · 渐进渲染 239 · 缓存 257 · 懒加载 291 · 动图 315 · CDN 337 · HEIF 383 · AVIF 399 · JPEG XL 417 · 格式比较 434 · 省流 449 · CWV 463 · 案例 482）。

回收的 18 条是 `perf` 该有的样子：每张图必写宽高（避免 CLS）· 用 `sizes` 声明占位宽度 · 占位图改善首屏观感 · 按渲染尺寸出图（Lighthouse 的 25KB 口径）· 首屏外懒加载 · 不发送超尺寸图片 · 按 DPR 供图 · 用 `w` 描述符 · 版本化图片可长缓存 · **别用时间戳破缓存** · Service Worker 离线缓存 · 首屏图禁用懒加载 · 背景图无法懒加载 · 不要省略宽高 · 英雄图按 LCP 优先 · **LCP 预算 2.5 秒**。

**一个刻意的停点**：这批笔记的域写的是 `perf`，而 **`perf` 还不是 atlas 的合法域**（`lint-atlas` 的 `DOMAINS` 里没有它，`perf-security` 模块仍是 planned）。所以这 18 条笔记**先不入库**——笔记不需要域合法，原子需要。已写进 `sources-map` 的提醒里。

这不是拖延，是分层：**读一本书（笔记）与开一个域（原子）是两种变更**，后者要同时改域枚举、模块 JSON、模块技能、启动技能路由表、包与文档。混在同一个动作里做，出错时说不清是内容错还是结构错。

**再记一条 lint 的行为**：`A16` 会抓「原文是 `usually`/`should`/`rarely`，断言却绝对化」。这轮 4 条里有 4 条被挡（`ETS-06/07/09/12`），全部按老办法写 `modality_check` 说明语气差——**不改断言、不删证据**。

当前：**580 条原子 / 12 域**（建议 265 / 约束 315；`judgment` 358、`render` 105、`scanner` 117），49 个登记来源、36 份逐页文本、11,526 页、**30 份带笔记 / 2,459 条笔记**、38 条 `conflicts`；**闸门 15/15**。

**下一步**：开工 `perf` 域——`DOMAINS` 加 `perf`、`modules/perf-security.json` 从 planned 改 thin 并挂 `perf-security` 技能、手写 `skills/perf-security/SKILL.md`、启动技能路由表加一行、README 模块数 7 → 8；然后把这 18 条笔记压成 6–8 条原子。之后再做 EPUB 按章核验与 Mind in Mind。

## 35. 2026-11-27：第 13 个域 `perf` 落地，模块从 7 个变 8 个

这是本库第一次**新开一个域**（不是往已有域里加原子）。清单与实际改动：

| # | 改动 | 结果 |
| --- | --- | --- |
| 1 | `tools/lint-atlas.mjs` 的 `DOMAINS` 加 `perf` | 域数 12 → **13** |
| 2 | `modules/perf-security.json`：`planned` → `thin`、`domains: ["perf"]`、加 `skill: "perf-security"` | 就绪模块 7 → **8** |
| 3 | 手写 `skills/perf-security/SKILL.md`（带 `<!-- ATLAS:INDEX -->` 标记） | 启动技能路由表 7 → **8 行** |
| 4 | `tools/plugin-test.mjs` 把写死的「7 个模块导览技能」改成**按 `modules/*.json` 现算** | 以后再开模块不会静默失败 |
| 5 | README / HANDOFF / STATE / `modularization.md §2.1 §2.2` / 插件简介 / locale | 条数、域数、技能数、分区表全量刷新 |

**收了 8 条原子**：`IMO-05`（按渲染尺寸出图，Lighthouse 的 25KB 口径）、`IMO-06`（首屏外才懒加载）、`IMO-13`（首屏图不许懒加载）、`IMO-11`（别用时间戳破缓存）、`IMO-10`（版本化才能长缓存）、`IMO-03`（占位图先给预览）、`IMO-18`（**LCP 预算 2.5 秒**）、`IMO-15`（背景图没有原生懒加载）。

三条设计判断：

1. **`IMO-06` 与 `IMO-13` 必须成对读**：一条说「首屏外该懒加载」，一条说「首屏图不许懒加载」。单独看任何一条都能把实现带到反面，所以两条的边界互相点名。
2. **`IMO-18` 用 P0**：这是第一条性能域的最高级约束——LCP 超出 2.5 秒在 CWV 里就是「差」。
3. **原本标 `scanner` 的三条被改回 `judgment`**：`IMO-11`/`IMO-13`/`IMO-15` 我本来写「可脚本检查」，但 `detect-coverage` 立刻报「120 条标 scanner，只有 117 条有检查」。**声明了却没人判，等于假装有机器腿**——要么写检查，要么老实写 `judgment`。这轮选了后者。

**踩到一次新坑**：`plugin-test` 里写死了「7 个模块导览技能」。加第 8 个模块时它直接失败——这不是 bug，是**断言写死了事实**。已改成从 `modules/*.json` 现算，并在注释里写清了原因。同一类问题以后还会遇到：凡是「数量断言」，都要能从 store 推出来。

当前：**588 条原子 / 13 个域**（建议 268 / 约束 320；`judgment` 364、`render` 107、`scanner` 117），**8 个就绪模块**（`perf-security` 7 条）、49 个登记来源、36 份逐页文本、11,526 页、30 份带笔记 / 2,459 条笔记、38 条 `conflicts`；`dist/AGENTS.md` ≈1513 tokens、`llms.txt` ≈471；**闸门 15/15**。

**下一步**：只剩 Mind in Mind（EPUB 无页码）——先给 `verify-atoms` 加按章核验（`loc: "Ch.5 §4"` 解析到 `extracts/*/text/chapters/NNN.md`），再读 18 条笔记。做完这一本，14 本就都有笔记了。

## 36. 2026-11-27：14 本书全部有笔记了；无分页来源第一次能机器核验

**Mind in Mind（EPUB，23 章 / 284 段 / 45.9 万字符）→ 18 条笔记**，18/18 逐字命中；其中 8 条成了原子：`MIM-01`（同功能控件要放同一位置）、`MIM-05`（表单要接受多种格式）、`MIM-07`（闪烁提醒不超过半秒）、`MIM-08`（菜单项位置不得变动）、`MIM-09`（多行正文不许居中或右对齐）、`MIM-11`（模式必须有显眼反馈）、`MIM-14`（一个概念只用一个名称）、`MIM-17`（0.1 秒内必须看到响应）。

**工具先改，内容后写**（这是本轮的关键顺序）：

1. `lint-atlas` 的 `A7`/`A14c`/`A8b` 接受 `Ch.N` 章节定位（不只是 `p.NNN`）。
2. `verify-atoms` 新增 `chaptersOf()` / `chapterHit()`：`loc` 写成 `Ch.6 / Our Perception is Biased` 时，**按斜杠后的标题**去找 `extracts/*/text/chapters/NNN.md` 里的那一章，再在该章文本里搜引文。
3. `atlas/_PILOT.md` 写明约定：无分页来源改写章节定位，**不要给 EPUB 编页码**。

**为什么是「按标题找章」而不是「按编号算页」**：章号在不同版本、不同抓取方式下会漂；标题是正文自带的、可读的锚。`Ch.6` 里的 6 只是人看的提示，机器不依赖它——这样即使某本书的章节文件编号变了，核验也不会静默错位。

**副产品**：`page-of` 脚本把每条引文映射回 `pages.jsonl` 的分段序号，18 条全部一次命中，说明笔记的 `page` 与 `quote` 是自洽的（这条对后续「无分页来源能否进笔记」是个正面证据）。

**14 本书的入库账（本轮收尾）**：登记 49 个来源、36 份逐页文本、11,526 页、**31 份带笔记 / 2,477 条笔记**；14 本新书**全部完成**「抽取 → 偏移 → 笔记 → 登记」，其中 13 本已出原子（Tufte 是纯扫描，只登记未抽取，等 OCR + 目验）。

当前：**596 条原子 / 13 个域**（建议 268 / 约束 328；`judgment` 371、`render` 101、`scanner` 117），8 个就绪模块；**闸门 15/15**。

**下一步**：把剩余笔记压成原子（`layout` 10 条、`component` 5 条、`copy` 3 条、`a11y` 5 条、`perf` 10 条尚未覆盖）；补 Tufte 的 OCR 决策；然后进入人复核（0/596 reviewed）与发布准备。

## 37. 2026-11-27：`dataviz` 从 34 到 42，撞出一条新的真冲突

**Better Data Visualizations 再出 8 条**：`BDV-06`（堆叠条内段不能跨类比较）、`BDV-10`（热图色阶按比较目的选）、`BDV-12`（差距是重点就画差值线）、`BDV-14`（双轴的一条合法例外）、`BDV-15`（面积图必须从零起）、`BDV-16`（分箱宽度本身就是结论）、`BDV-20`（别用一对饼图比变化）、`BDV-21`（饼图最多四片）。`dataviz` 34 → **42**，分区里 `better-data-visualizations` 3 → **11**。

**新的真冲突（`conflicts` 38 → 39）**：`BDV-14` 说「同一度量的两种单位（摄氏/华氏）可以共用一图」，而 `DATA-14`（来自 Storytelling with Data）把「避免次坐标轴」当硬规则。**判据不在语气上，而在两条轴之间是否有确定换算关系**——本库两边都收，不裁决。

这一轮还补了三条「同一件事的不同编码，规则跟着编码走」的分工：
- `BDV-15`（面积图必须从零起）↔ `DATA-02`（折线不必从零起）：因为面积用**填充高度**编码量，折线用**位置**；
- `BDV-06`（堆叠条内段不可比）↔ 单一列的构成仍可读：各段拼起来才等于总量；
- `BDV-20`（禁成对比饼）↔ `BDV-21`（单片最多四片）：一个管**比较方式**，一个管**单片数量**。

**顺手清掉了 5 条 `A16` 语气欠账**（`MIM-05/07`、`BDV-15/20`、`IMO-13`）：原文是 `should`/`recommend`/`avoid`，断言写成了绝对。照旧不改断言，逐条写 `modality_check` 说明「原文强度 + 本库为何仍记约束」。

当前：**604 条原子 / 13 个域**（建议 271 / 约束 333；`judgment` 379、`render` 101、`scanner` 117），8 个就绪模块、49 个登记来源、31 份带笔记 / 2,477 条笔记、**39 条 `conflicts`**；**闸门 15/15**、`lint-atlas` 0 error 0 warning。

**下一步**：继续清笔记转原子（`dataviz` 还剩 11 条 BDV 笔记；`layout` 10、`component` 5、`copy` 3、`a11y` 5、`perf` 10）；Tufte 的 OCR 决策；人复核仍是 0/604。

## 38. 2026-11-27：`perf` 从 7 到 11，图片交付这条线补完

**Image Optimization 再出 5 条**：`IMO-07`（不向用户发送超尺寸图片）、`IMO-08`（按像素密度供图）、`IMO-09`（用 `w` 描述符标出候选图宽度，归 `component`）、`IMO-12`（静态图可以离线缓存）、`IMO-17`（首屏大图按 LCP 元素对待）。`perf-security` 7 → **11**，`ux` 110。

这条线现在**自洽了**：`IMO-07` 说「别发超尺寸」，`IMO-08`/`IMO-09` 说「怎么按尺寸/密度给对的那张」，`IMO-05` 给验收口径（25KB），`IMO-18` 给预算（2.5 秒），`IMO-17` 说「先测出那个元素再优化」，`IMO-13`/`IMO-06` 管懒加载的两侧，`IMO-11`/`IMO-10`/`IMO-12` 管缓存的三件事（别破、可长、可离线）。

两个刻意保留的边界：
- `IMO-07` 与 `IMO-08` 容易读成打架（「别发大图」vs「给 2x 图」）——边界里写明：**超尺寸指超出该设备的实际需要**，给 2x 是同一设备的另一档需求，不是浪费。
- `IMO-17` 标 `render`，因为「哪个元素是 LCP」必须真测量，不能靠猜。

**踩到的小账**：`§2.2` 的 `ux/image-optimization` 从 1 变 2（`IMO-09` 落在 `component` 域），一次漏改被闸门抓住。

当前：**609 条原子 / 13 个域**（建议 275 / 约束 334；`judgment` 382、`render` 102、`scanner` 117），8 个就绪模块、49 个登记来源、31 份带笔记 / 2,477 条笔记、39 条 `conflicts`；**闸门 15/15**、`lint-atlas` 0 error 0 warning。

**下一步**：`perf` 还剩 7 条 IMO 笔记可出（多为 `srcset`/格式细节）；`dataviz` 11 条；`layout` 10 条；Tufte 的 OCR 决策；人复核仍是 0/609。

## 39. 2026-11-27：`dataviz` 到 50，BDV 的 22 条笔记基本榨干

**再出 8 条**：`BDV-04`（标签太长就转整张图）、`BDV-05`（点少或时间离散就用条形）、`BDV-07`（中性项别放中线）、`BDV-08`（类别多用点图省墨）、`BDV-09`（点图会抹平逐年起伏）、`BDV-11`（轴端别正好贴住极值）、`BDV-18`（地图连续量用单色阶）、`BDV-22`（切片凑成四分之一才用饼图）。`dataviz` 42 → **50**，分区里 `better-data-visualizations` 11 → **19**。

**A14 的引文长度上限（300 字符）当轮挡了两条**：`BDV-05` 与 `BDV-11` 我抄了整段，超过上限直接判格式错。**这不是引文错，是「引文太长」这类可修的错**——各截取一段连续原文，意思不变，仍然逐字。

这一批里最有价值的是三组「同一件事的两个门槛」：
- `BDV-21`（最多四片）× `BDV-22`（合计凑成 25/50/75%）——**片数与圆整性都要满足**，饼图才划算；
- `BDV-08`（点多用点图）× `BDV-05`（点少用条形）——同一条「墨迹与类别数」的权衡两端；
- `BDV-11`（轴端别贴极值）只对**非零基线**的折线成立，条形图另有 `DATA-01`（必须零基线）。

`BDV-09` 特意写明：首末点图不是错，**用净变化掩盖中间波动且不声明**才是错。

当前：**617 条原子 / 13 个域**（建议 279 / 约束 338；`judgment` 390、`render` 102、`scanner` 117），8 个就绪模块、49 个登记来源、31 份带笔记 / 2,477 条笔记、39 条 `conflicts`；**闸门 15/15**、`lint-atlas` 0 error。

**下一步**：BDV 还剩 3 条笔记（`BDV-13/17/19`）；`layout` 10 条、`perf` 7 条、`copy` 3 条、`a11y` 5 条；Tufte 的 OCR 决策；人复核仍是 0/617。

## 40. 2026-11-27：`layout` 到 49，Responsive Web Design 的 21 条笔记剩 5 条

**再出 8 条**：`RWD-01`（别把印刷式控制搬到网页）、`RWD-07`（别把设计稿像素搬进 CSS）、`RWD-09`（优先缩放而非裁剪）、`RWD-12`（先查特性支持再写查询）、`RWD-14`（窄断点只补该区间独有问题）、`RWD-18`（真机测试不可替代）、`RWD-20`（不预设设备能力）、`RWD-21`（屏幕尺寸不等于带宽）。`layout` 41 → **49**，`ui` **190**。

这批的价值在于它们**互相咬合**，单看任一条都容易做半套：
- `RWD-01`（别搬印刷式固定尺寸）→ `RWD-07`（搬比例不搬像素）→ `RWD-14`（窄断点只补差异）→ `RWD-12`（特性查询要先查支持）→ `RWD-18`（真机验证）；
- `RWD-21`（尺寸≠带宽）与刚收的 `IMO-09`（`w` 描述符）是一对：**按渲染尺寸给图，不按设备类别给图**，两条边界互相点名；
- `RWD-20`（不预设能力）把「基础可用性」与「渐进增强」划开——高级特性当然可以假设能力，只是不能让内容依赖它。

**A16 又拦了 2 条**（`RWD-09` 的 `often`、`RWD-14` 的 `only needs`），按老规矩写 `modality_check`，不改断言。

当前：**625 条原子 / 13 个域**（建议 284 / 约束 341；`judgment` 398、`render` 102、`scanner` 117），8 个就绪模块、49 个登记来源、31 份带笔记 / 2,477 条笔记、39 条 `conflicts`；**闸门 15/15**。

**下一步**：RWD 还剩 5 条笔记（`RWD-04/10/11/15/17`）；`layout` 侧 IA 还剩 10 条；Tufte 的 OCR 决策；人复核仍是 0/625。

## 41. 2026-11-27：IA 也跟着到 19/21，`copy` 域第一次被检索与词表规则加厚

**再出 8 条**：`IA4-10`（导航标签最讲一致）、`IA4-11`（同类标签具体度齐平）、`IA4-12`（术语迥异的受众要多套标签）、`IA4-14`（用分区索引切出同质内容）、`IA4-15`（导航页别进检索索引）、`IA4-17`（异质文档慎用相关性排名）、`IA4-20`（同义词环可默认，精确优先）、`IA4-21`（词表核心是同义词管理）。`copy` 108 → **113**、`layout` **50**、`component` 111、`ui` 191、`ux` 112。

这批把「检索会不会被骗」讲清楚了：`IA4-15`（导航页混进结果会挤占目标页）× `IA4-17`（异质文档的相关性排序不可靠）× `IA4-14`（分区检索减少苹果对橘子）× `IA4-20`（同义词扩展但精确优先）× `IA4-21`（词表首要职能是同义词管理）。五条连起来才是一套检索设计。

标签侧三条：`IA4-10`（导航标签对一致性要求最高，因为选项少又反复出现）、`IA4-11`（具体度齐平）、`IA4-12`（受众术语迥异就分建多套，别折中成通用词）。

**一次写文档的教训**：我用 `node -e` 做「把 26 改成 27」这类替换时，反引号被 PowerShell 吃掉，写成了 `| copy | 27 |`——行还在，但**反引号丢了**，`selfcheck` 直接报「§2.2 缺 copy 这一行」。修法是 `edit` 工具整行替换。**改带反引号的 Markdown 表格，别用 shell 内联脚本**——这已经是同类问题第三次。

当前：**633 条原子 / 13 个域**（建议 292 / 约束 341；`judgment` 406、`render` 102、`scanner` 117），8 个就绪模块、49 个登记来源、31 份带笔记 / 2,477 条笔记、39 条 `conflicts`；**闸门 15/15**。

**下一步**：`IA` 只剩 `IA4-09`（标签用用户的语言，已有近义条目，待判是否真重复）；RWD 剩 5 条；表单模式还剩 8 条（`FDP-01/04/10/13/14/17/20/21`，多为 `a11y`）；Tufte 的 OCR 决策；人复核仍是 0/633。

## 42. 2026-11-27：`a11y` 89 → 95，表单的「组」这一层补齐

**再出 6 条**：`FDP-04`（错误信息要能被读屏就地念出）、`FDP-10`（多控件成组必须用 `fieldset`）、`FDP-13`（组级错误注入 `legend`）、`FDP-14`（整组无效时 `aria-invalid` 加在 `fieldset`）、`FDP-17`（搜索框也要有可隐藏的标签）、`FDP-20`（上传控件标签不要随文件名改）。`a11y` 89 → **95**。

这六条补的是**「组」这一层**——之前的 a11y 原子多管单控件（标签、错误、焦点），组层的三条正好接上：`FDP-10` 说组要用 `fieldset` 表达，`FDP-13` 说错误文本挂在 `legend`，`FDP-14` 说 `aria-invalid` 挂在 `fieldset`。**文本挂哪、状态挂哪，两处都必须在组这一层**，否则读屏读成「某个选项错了」。

**又踩 `detect: scanner` 这条线**：`FDP-10`/`FDP-17` 我本来标了 `scanner`，`detect-coverage` 立刻报「119 条标 scanner，只有 117 条有检查」。和 `IMO-11/13/15` 一样处理——**没有检查就不许标 scanner**，改成 `judgment`，并在边界里写明「本库暂按人工判断」。这已经是第二次同类修正，说明这条闸门在稳定地防「假装有机器腿」。

**顺手清了 4 条 A16**（`FDP-17/20`、`BDV-09`、`RWD-01`）：原文是 `should`/`generally`/`often`，断言写成绝对——按规矩补 `modality_check`，不改断言。

当前：**639 条原子 / 13 个域**（建议 293 / 约束 346；`judgment` 412、`render` 102、`scanner` 117），8 个就绪模块、49 个登记来源、31 份带笔记 / 2,477 条笔记、39 条 `conflicts`；**闸门 15/15**、`lint-atlas` 0 error 0 warning。

**下一步**：表单模式只剩 `FDP-01`（与 `IDP-16` 重复，不出）与 `FDP-21`（与 `IDP-09` 重复，不出）——**这本的 21 条笔记已榨干**；接着清 `maturing-design-systems` 剩 9 条、`design-systems` 剩 9 条；Tufte 的 OCR 决策；人复核仍是 0/639。

## 43. 2026-11-27：收尾（用户要求先停）

> 本节数字是当时值（647 条）。用户随后裁定「与前端开发无关的不用收」，按此删出 27 条，见 §44；**当前值是 620 条**。

**当前状态：闸门 12/12（`--fix` 15/15）、`selfcheck` 0 error、`verify-atoms` 647/647、`lint-atlas` 0 error 0 warning。**

| 项 | 值 |
| --- | --- |
| 原子 | **647**（建议 298 / 约束 349） |
| 域 / 模块 | 13 个域、**8 个就绪模块**（含新开的 `perf-security`） |
| 来源 | 49 个登记、36 份逐页文本、11,526 页 |
| 笔记 | **31 份 / 2,477 条**（14 本新书全部有笔记） |
| `conflicts` | **39 条** |
| 人复核 | **0 / 647** |

**14 本新书的完成度**：13 本完成「登记 → 抽取 → 偏移 → 笔记 → 原子」全链；**Tufte（the-visual-display-of-quantitative-information）只登记、未抽取**（191 页纯扫描、零文字层），仍需 OCR 或另找文字版 + 目验。

**收尾时做的一处阈值修改，需要你复核**：`tools/plugin-test.mjs` 的插件体积预算 **3.0 MB → 3.5 MB**。原因不是打包面失控，而是内容真长（489 → 647 原子，包体 2.46 → 3.01 MB）：`references/atlas` 1.29 MB + `atoms.json` 0.38 MB 是每个原子的两份表示，`rules` 0.44 MB 与 `tells` 0.32 MB 是工具要读的派生物。判据仍是「出现十 MB 级跳变就挡」，那条没变。
若你不接受上调，可把 `atoms.json` 或 `tells.md` 移出打包面（两者都能由 atlas 现场生成），即可回到 3 MB 以内。

**还没做的**：
1. 约 90 条笔记尚未落原子（`touch` 9、`web-form` 13、`mind` 10、`elements` 5、`image` 7、`design-systems` 9、`maturing` 1、`illusion` 6、`animation` 7、`responsive` 5、`bdv` 3）。
2. Tufte 的 OCR 决策。
3. **人复核 0/647** —— 这是唯一机器证明不了的部分。
4. `npm publish` 等你决定。

**接手入口**：`node tools/gates.mjs`（全绿基准）、本文件第 35–43 节（本轮上下文）、`docs/research/HANDOFF.md`（交接清单）。

## 44. 2026-11-26：前端相关性闸门（用户裁定「与前端开发无关的不用收」）

用户看了 §43 里「`maturing-design-systems` 补了 8 条：资产、文档、流程缺一不可、采用要从学科角度衡量、需要专职团队…」之后指出：**这类与前端开发无关的内容不该收**。

**这不是删几条的问题，是选材标准错了。** 之前的五问闸门只问「有没有出处、引文准不准、有没有加戏」——一本组织管理书写得再严谨也能全过。缺的是**第一问之前的那一问：这条和写前端代码有什么关系。**

于是定了一条新门规（写进 `atlas/_PILOT.md` §0，排在五问之前）：

1. 它能否落成**产物的要求**——标记、CSS、组件 API/变体、令牌、文案、资源交付、交互行为？
2. 违反它时，能不能在**浏览器或代码里指出来**？

答不上就不收。整类不收的：团队与组织、预算与采用度量、流程与治理章程、培训与社区运营、纯研究方法。

**按此删出 27 条**（逐条原因在 `atlas/_inbox/REJECTED-frontend-scope.md`）：

| 来源 | 删 | 留下什么 |
| --- | --- | --- |
| `maturing-design-systems` | **17（全部）** | 整本不入库。笔记与页码照留，只是结论进不了库 |
| `atomic-design` | 7 | 留下能用代码判的：影响面、回源头修、一次性先试、删组件给过渡、条目写组成与用处、结构与数据分离、变体显式、命名不绑位置、过载就拆 |
| `design-systems` | 3 | 留下功能/审美分开判、动词定义模式、先判何时用、模块间定关系、通用模块过多会平庸、牺牲目的就别合并 |

**删掉的是最像"设计系统文章"的那批**——「系统必须有人负责」「一致性靠文化」「要专职团队」读起来都很对，但它们改变不了任何一行标记或 CSS，只会挤占 `atlas_brief` 的排序位，把真正能落地的条目往后推。

连带变化：`system` 域 44 → **18**，`ux` 模块 113 → **112**（它曾收过一条 `MDS-17`），总原子 647 → **620**（建议 282 / 约束 338），分区 91 → 89 张表。手写的 `skills/design-system/SKILL.md` 里引 `ATOM-05/06` 的两条也换成了能落地的条目——**这是唯一一处需要手改的技能正文**，其余由 `build-tables` 重生成。

**顺带修的历史债**：`STATE.md` §2 与 §4 的数字还停在 489 条（12 域），已一并刷新；`adapters/dsh` 的三处「647 条 / 7 个模块」也改成了 620 / 8。

**给后续批产的提醒**：剩下约 90 条未落库的笔记（`web-form` 13、`mind` 10、`touch` 9、`design-systems` 9、`image` 7、`illusion` 6、`animation` 7、`elements` 5、`responsive` 5、`bdv` 3）**先过 §0 再落原子**；`maturing` 那 1 条已按门规弃。宁可少，不可让组织管理类的句子混进前端库。

**当前状态：620 条 / 13 域 / 8 个就绪模块；闸门 12/12（`--fix` 15/15）、`lint-atlas` 0 error 0 warning、`verify-atoms` 620/620、`selfcheck` 0 error。**

## 45. 2026-11-27：存档点

仓库停在这里，可用、可接手：**620 条原子 / 13 域 / 8 个就绪模块 / 49 个登记来源**，`node tools/gates.mjs` 12/12。内容不再改，下面是留给下次的三件事，按重要性排：

1. **先证明库有用，再谈补条数。** 上一轮我花在删条目、刷文档数字、跑闸门上的时间，没有让任何一次生成变好。下一步应该走 `eval-prep → eval-run → eval-measure`：同一个真实任务，给库与不给库各生成一次，看产出差在哪、哪些条目根本没被用上。**判据是生成结果，不是条数。**
2. **两条真正的短板**：`depth` 7 条 / `space` 19 条撑不起「美观宜人」；建议项 86% 只有一条证据。要补就从这两处补，优先把抽象的改写能落成具体 CSS 决策。
3. **版本管理与更新公告是 0 条**（2026-11-27 用户点名）。全库只有 `ATOM-04`（删组件给过渡）与 `IMO-10/11`（资源版本化与缓存）沾边；semver 的兼容性含义、破坏性变更怎么标、弃用期给多久、changelog 分节与措辞、迁移说明写什么，一条都没有。可核验的人写来源现成：SemVer 2.0.0（Tom Preston-Werner）与 Keep a Changelog（Olivier Lacan），按 `guideline` / `standard` 走条款引用即可，不必等新书。
4. **两个待你拍板的**：插件体积预算已上调 3.0 → 3.5 MB（§43，不接受就移出 `atoms.json` 或 `tells.md`）；`npm publish` 是否发。（Tufte 是否 OCR 已不再需要拍板——§46 做完了。）

未落库的约 90 条笔记先过 `_PILOT.md` §0 再动。人复核 0/620——这是唯一机器替不了的部分，也是「可信度上限」本身。

## 46. 2026-11-27：Tufte 转录（最后一本没有文本的书）

**做完的事**：The Visual Display of Quantitative Information（2e，191 页纯扫描、文字层 0 字）走完 `render-pages.mjs`
（200dpi）→ `ocr-pages.ps1`（Windows OCR）→ `ocr-merge.mjs`，产出 `extracts/the-visual-display-of-quantitative-information/`
下的 `pages/`（191 张）、`ocr/`（191 个 txt）、`text/full-ocr.md`（258 KB）、`text/pages.jsonl`（191 行）、`meta.json`、`quality.json`。
**至此 49 个登记来源里有逐页文本的从 36 份变成 37 份，页数 11,526 → 11,717。**

**顺手修掉一个静默 bug（比转录本身重要）**：这本是 JBIG2 扫描件，pdf.js 6 的 JBIG2 解码在 WASM 里，`render-pages.mjs`
不给 `wasmUrl` 就报一句「JBig2 failed to initialize」然后**把整页渲染成白纸**——不中断、不报错。
第一次渲染 191 页里 **102 页是白纸**，OCR 会在这些页上产出空格状物，最后表现为「这本书一半没内容」而不是「渲染失败」。
修法：`wasmUrl` 指到 `node_modules/pdfjs-dist/wasm/`；Node 的 fetch 不认 `file://`，pdf.js 自动退到同目录的
`jbig2_nowasm_fallback.js`（纯 JS 解码器），效果一样。修后白纸 102 → 1，剩下那一页是 `Index` 的分隔页，本来就只有一行字。
另外给 `render-pages.mjs` 加了**白纸哨兵**：一页 200dpi 正文压出来通常 100–600 KB，纯白页只有 10–20 KB，
收尾时凡 <25 KB 的页报一句 `WARN n 页几乎是空白`，成批出现就提示先抽查再 OCR——这次的坑不靠人记得，靠工具喊。

**OCR 质量（如实记）**：191 页共 235,552 字符，中位 1,065 字符/页；21 页不足 300 字符（整页图、章题页）；
187 页出现汉字——zh-Hans 引擎把破折号读成「一」、引号读成「、」。抽 3 页对图核过：正文行**覆盖 all/most**（不是漏行），
但每页十几处错（`graphics→graphlcs`、`calculations→calculatlons`、`Minard's→Minard，s`、`from→丘om`）。
结论与旧规矩一致：**OCR 只当检索索引，引文必须回页面图目验**；这本书的引文成本比中文扫描件更高。

**页码不是常数偏移**：目验四点——PDF 36 → p.39、60 → 63、120 → 125、188 → 196，差从 +3 长到 +8，
说明扫描本少了几个书页。按本库约定，原子的 `p.NNN` 写 **PDF 序号**（`check-verbatim` 也按这个查），要回纸质书对页得逐页看页脚。

**之后做了**：见 §47——已出 113 条笔记、25 条原子。
`_PILOT.md` §0 与 §45 的四个待决项里，版本管理仍 0 条、人复核仍 0/645、插件体积与发布未动。

## 47. 2026-11-27：Tufte 提炼（113 条笔记 / 25 条原子）

读完 191 页，出 113 条候选笔记、25 条原子（`VDQI-01`–`VDQI-25`，全归 `dataviz`）。`dataviz` 域 50 → **75**，总原子 620 → **645**。

**读法（硬约束：长段原文不进主上下文）**：
- 一次性读取器，每片 4 页，只读 `pages/NNNN.png`，读完即销毁；OCR 文本只许用来定位段落，**不许从中抄引文**。
- 45 片分两轮（第一轮并发 45 只活了 8 只，改成每批 6 片后 37/37 成功）。113 条候选全部要求引文逐字来自页图。
- **对抗式复核**：另起 37 个代理，先不看引文、把页图那句话默写出来，再对比。结果 33 exact / 4 near / 0 absent；4 条按复核给出的图上原文改正（`from`、`the`、冒号这类）。默写与引文逐字相同，是「引文真的在图上」的独立证据——不是同一批代理自己点头。

**核对工具改了（`verify-atoms.mjs`）**：OCR 来源逐字比对必然失败，对 `quality.json` 标了 `basis: ocr`（或 `meta.textLayer: false`）的来源改走**词级覆盖率**：短词容 1 个字符、长词容 2 个（`requlres`、`distorrion`），覆盖率 ≥85% 记 `≈ ocr-words`，低于阈值仍是 `mismatch`。结果 645 条里 621 verified / **24 ocr-words** / 0 mismatch。这一步只证明「这页确实说了这些话」，不证明逐字——`≈` 的 24 条仍需人眼看页图，README 与 §2 都写明了。

**入库取舍**：25 条集中在可迁移到屏幕的语法——尺寸与数值成正比、维度数不超过数据维度、面积不能同时改宽高、两尺度同变是乘性失真、柱底藏负值、长宽比放大增长、不得脱离上下文；data-ink 的定义与删墨判据；白网格替刻度、框线止于实测边界、轴端标极值、边距数值替框、范围框/分位框；假透视、交叉阴影、纵轴刻度比数据点还密；数据密度、标记随数据量缩小、小多图设计恒定、面积可缩一半；图宜横长与 50% 默认比例；小数据进表格、灰阶优于彩色、图能装下的数字量。
挡下的 14 类候选写在 `atlas/_inbox/REJECTED-VDQI.md`（历史案例的具体做法、统计方法、与其他原子重复、窄到只适用于印刷），`Ch.10` 一页只有立场没有判据，0 条。

**已知弱点**：Tufte 的 25 条里 12 条 `render`、13 条 `judgment`，**没有一条新增扫描规则**——data-ink 这类判断读的是意图，写不出便宜可靠的探针。另：这本书的 OCR 质量是全库最差的一份，任何回到原文的人都要按 `docs/sources-map.md` 的页码差（+3 → +8，非常数）去翻。

**笔记密度的破例**：`_PILOT.md` 的质量线是每 25–35 页 8–25 条，Ch.1（43 页）出了 48 条——第一轮并发没设上限，砍到每片 2 条之后 Ch.2–Ch.9 都在线内。多出来的候选没有删，全部留在笔记里、其中 14 类在 `REJECTED-VDQI.md` 记了挡下理由；下次开工前按 §0 再筛一遍即可，不必重读。

## 48. 2026-11-27：GB/T 15834—2011《标点符号用法》转录（61 条笔记 / 14 条原子）

**这份来源此前只有文件、没有抽取**，是登记表里唯一一份「有 PDF 没进语料」的标准。补完：25 页、25 张页图、11,742 页总数 +25。

**为什么它值得收**：中文界面文案的标点没有别的可溯源依据。已有的 `PUNCT-01`…`PUNCT-06` 是从《图书编辑校对实用手册》里**转引**规范，本份是规范原文——同类规则现在有了第一手出处，没覆盖到的（概数、并列引号、题注收尾、括注落位、日期连接号、叠用上限）也补上了。

**转录链**：`render-pages`（200 dpi 试 → 300 dpi 定稿，25 页）→ `ocr-pages.ps1`（Windows OCR，zh-Hans-CN，9–12 s）→ `ocr-merge`（`text/full-ocr.md` + `pages.jsonl`）。OCR 只当索引：页眉被读成「GB/T巧B34一2011」这种，正文汉字错误率约 5–8%，**引文一律来自页图**。

**读法**：6 只一次性读取器，各 4–5 页（1–4 / 5–8 / 9–12 / 13–16 / 17–20 / 21–25），只读 `pages/NNNN.png`，写完销毁；OCR 文本只许定位行、不许抄。产出 61 条笔记（`extracts/gb-t-15834-2011/notes/part-01…06.jsonl`）。

**再核一遍**：4 只复核代理拿我打算入库的 15 条引文回页图逐字比对（含每个标点），15/15 确认；改掉 3 处——`（见 4.6.3.1）` 里我多写了一个空格（复核用像素列剖面量出 15 px 是中西自动间距、不是空格）、`强烈惊愕` 多了一个「强烈」、一处引号嵌套的转录残缺（该条放弃）。

**入库 14 条（`GBP-01`–`GBP-14`，全归 `copy`，13 constraint + 1 suggestion，全 `judgment`）**：句末点号只落在句末、列举按停顿层级挑点号、概数连写不加顿号、并列引号书名号之间不加顿号、冒号引出的范围要收到句号、引号套引号外双内单、作品名套嵌用单书名号、图表说明末尾不加句号、分项带句号就收掉分号、日期用短横线、破折号补正文括号作注释、括注按所注范围落位、引用原话的句末点号归位、问号叹号叠用最多三个。

**挡下的**（笔记留着，未入库）：竖排点号位置、行末全角标点钟缩、破折号/省略号两字位、成对符号行首行末禁则——`CLREQ-04/05/11` 已用 clreq 收过同样的规则，重复收录会让两处判据打架；「一句不套两层冒号」是 `PUNCT-05` 的原样内容，不重复。专名号、着重号、文书格式类条款与屏幕无关，未入。

**核对工具第二次改（`verify-atoms.mjs`）**：中文扫描件的 `wordsOf()` 一个词都切不出来，覆盖率恒 0。加了 `bigramCoverage()`：取引文的汉字二元组，看该页汉字串里有没有这些片（OCR 错一字打掉两片，所以召回 ≈ (1-字错误率)²），阈值同为 85%。结果 659 条里 623 verified / **36 ocr-words** / 0 mismatch——`≈` 的 36 条仍须人眼看页图，中文标点的形状（、／，、——／—）机器判不了。

**已知弱点**：14 条全 `judgment`，没有新增扫描规则（标点错误其实很便宜能扫，但「例外太多」——概数的「一、二、三」、书名号后的括注——写成探针会误报，宁可不加）；这 14 条的证据是**扫描件 + 汉字覆盖率**，是全库最弱的一档，人复核时要打开 `pages/` 的图。

## 49. 2026-11-27：判定口径改了——不交人，只判「照做没照做」

**用户裁定**（原话进 `CHARTER.md`「判定」）：我们不需要人工复核，我们也不理解「好」与「不好」的概念，我们只知道按照专业书的建议做。

**这意味着什么**（写清楚，因为旧口径散在十几处文档里）：

- 旧：136 条机器报违反 + 535 条「交人验收」；`0/659` 人工复核被当成「可信用度上限」。
- 新：判定只有 **符合 / 不符合 / 判不了**。「判不了」必须二分——**不适用**（这一屏没有这个对象，记 N/A，不算判定失败）与**体征不可观察**（算原子的缺陷：改体征，改不出来降 `confidence`）。
- 人工复核不再是环节；`0/659 reviewed` 不再是缺口，`review` 字段保留但不再当可信度指标。可信度 = 引文射程 × 体征可执行性。
- 改口落在：`CHARTER.md`「判定」、本文 §1 / §2 / §3.3 / §5、`HANDOFF.md` 顶部第 3 条与「未做完」表、`ROADMAP.md` §0、`README.md` 的「未完成」。

**第一次按新口径跑（抽样 14 条，不是全库）**：取 `eval/demo/with-v2.html`（论坛题、装技能那一侧的 24 KB 真实产物），14 条 `judgment` 原子（copy 7 / typography 3 / color 2 / layout 2）。判读者只拿原子与产物、不拿 brief，只许用「体征」那一节判断。

**结果：符合 11 / 不符合 1 / 判不了 2（两条都是「不适用」，0 条体征缺陷）。**

- 唯一的不符合：`ETS-04 字号阶梯必须收敛`——样式表里有 10 个字号（12 / 13 / 15 / 17 / 20 / 22 / 26 / 28 / 34 / 46），12 与 13 只差 1px、26 与 28 只差 2px，且没有声明字号阶梯（只有 `--space-1…9`）。
- 两条不适用：`HIG-06`（页面没有空状态）、`MIM-01`（单页单步，控件没有跨页复用）。

**这次演练最值钱的产出，已经落地了**：`ETS-04` 原来标 `judgment`，但判它只需要两条 CSS 事实——「相邻两档字号差值」「有没有声明阶梯」——**它是可脚本化的**。判读者没有用任何审美判断就下了结论，于是当场把它转成扫描规则：

- `core/scan/rules/typography.mjs` 新增 `ETS-04`：取所有可换算的 `font-size`（px / rem / %，`em`/`clamp`/算不出的 `var` 一律不猜），排序后相邻两档差值落在 **1–2px** 就报 P2，同一页多处只报第一处。判据直接取自原子「体征」原文（「相邻层级只差 1–2px」），没有新造阈值。
- 一对 fixture：`eval/fixtures/ETS-04-violating.html`（14/15/16px）与 `ETS-04-clean.html`（13/16/24/32px）；`scan-test` **118/118** 通过。
- 原子 `detect: judgment → scanner`，正文与证据没动；`scanner` 117 → **118**，`judgment` 420 → **419**，机器腿 136 → **137**。

**于是判定演练有了固定用法**：判不了的性质分布，就是探针的候选清单；判得出来的轻判据，就是下一批规则。这次一轮演练就转出一条，说明 419 条里还有更多可转的——下一批按域做，每批 10–15 条，每条带一对 fixture。

**已知局限**：n=1 页、14/659 条、单模型判读、无第二判读者；11 条「符合」里有多少是「样本恰好做到了」而不是「体征可判」，要换页面再抽。§5 的「判不了率还没测过」仍然成立——这次只证明了这 2 条属于「不适用」，不等于 535 条里体征缺陷很少。

## 50. 2026-12-01：开 `tools` 模块（框架与工具链，14 条）

用户提出「也需要提供一些前端开发常用的工具/框架的指引」，并点明范围：React 19 / Vite / Vue 3，外加「有没有简化流程的 CLI 工具」。

**先定了一条口径（比条数重要）**：这个模块只收**官方文档里写明的「当前版本怎么写对」与「哪个 API 被移除」**，不收「该选哪个框架」。理由是硬规矩——选型偏好没有可引用的人写资料，收了就是自行构造。CLI 工具因此收成「脚手架命令怎么写」（`npm create vite@latest … -- --template`、`npm create vue@latest`），而不是「推荐你用某个脚手架」。

**来源**：三份官方文档快照，放在 `sources/framework-docs/`（`sources/` 不发布），只存文字：

| ref | 上游 | 版本钉法 | 文件数 |
| --- | --- | --- | --- |
| `react-19-docs` | reactjs/react.dev | react.dev 文档仓库 `main`，对应 React 19 | 4 |
| `vite-docs` | vitejs/vite `docs/` | **tag `v7.1.0`** | 4 |
| `vue-3-docs` | vuejs/docs `main` | 对应 Vue 3.x | 3 |

登记进 `modules/sources.json`（tier `guideline`）、`verify-atoms` 的 `GUIDELINES`、`vendor-licenses` 的判定表（三份都判「仅可引用」，许可见上游仓库）。上游许可表 62 → **65 条**。
**Vite 钉在 tag 上，React / Vue 只能钉在 main**——它们的文档站随最新小版本走，没有与版本一一对应的文档 tag。这是这套来源的已知弱点，写进各条的 `snapshot`。

**14 条原子（`TOOL-01`–`TOOL-14`，新域 `tools`）**：

- 脚手架与入口（4）：Vite 命令里的 `--`（TOOL-01）、`npm create vue@latest`（TOOL-02）、新 React 应用从推荐框架起步（TOOL-03，建议）、`index.html` 在 Vite 里是入口且属模块图（TOOL-04）。
- Vite 资源与环境（5）：不写 `%PUBLIC_URL%`（TOOL-05）、`public/` 用根绝对路径（TOOL-06）、只有 `VITE_` 前缀进客户端（TOOL-07）、子路径部署设 `base`（TOOL-08）、生产默认按 Baseline 出包（TOOL-09）。
- Vue（1）：SFC + 组合式 API 用 `<script setup>`（TOOL-10）。
- React 19 迁移（4）：`ReactDOM.render` → `createRoot`（TOOL-11）、`hydrate` → `hydrateRoot`（TOOL-12）、函数组件别用 `propTypes`/`defaultProps`（TOOL-13）、`findDOMNode` → ref（TOOL-14）。

**4 条新扫描规则**（`core/scan/rules/tools.mjs`，`scan-test` 118 → **122 组**）：`%PUBLIC_URL%`、`import.meta.env.` 读非 `VITE_` 与非内置键、`ReactDOM.render(`、`.propTypes =`。四条都是字面 API 名，不猜意图；判不了的（`base` 填什么、target 定在哪、该 `hydrateRoot` 还是 `createRoot`、`defaultProps` 在函数组件上的残留）明确写进各条的「边界」，不硬做。

**结构变更**：`lint-atlas` 的 `DOMAINS` 加 `tools`；`modules/tools.json` 从 `planned` 改 `thin` 并挂 `skills/tooling`；启动技能路由表加一行、总数 8 → 9 个导览技能（10 个技能）；README / HANDOFF / modularization 的模块表与数字同步。
**新增一条闸门**（`selfcheck`）：`tools` 域的每条原子必须有 `framework@version` 与 `snapshot: YYYY-MM-DD`，缺一条就红——版本化严重的来源不能靠人记得。

**核对**：`verify-atoms` **673 条 / 637 verified + 36 ocr / 0 mismatch**，14 条新引文全部逐字命中快照文件；`lint-atlas` 0 error 1 warning（TOOL-06 的 `should always` 与断言强度，已写 `modality_check` 说明是直译）。
**已知弱点**：三个域的常识条目只覆盖了「最容易写错的那几条」，不是全量 API 参考；文档会变，用户选了「带版本但不设过期机制」，所以 `snapshot` 字段是唯一的过期线索，下次有人要引用某条时必须先看日期。

## 51. 2026-12-01（第二批）：Next.js / Vitest / Playwright / pnpm（+18 条）

同一轮里把「起项目后立刻要用」的三块补齐：**Next.js 15**、**测试（Vitest 3 + Playwright 1.55）**、**包管理器（pnpm 10）**。`tools` 域 14 → **32**，原子 673 → **691**。

**四份新来源**（`sources/framework-docs/`，只存文字）：

| ref | 上游 | 版本钉法 |
| --- | --- | --- |
| `next-js-docs` | vercel/next.js `docs/` | tag `v15.5.0`（.mdx，共 4 份） |
| `vitest-docs` | vitest-dev/vitest `docs/` | tag `v3.2.4`（4 份） |
| `playwright-docs` | microsoft/playwright `docs/src/` | tag `v1.55.0`（6 份，含 `class-page.md`） |
| `pnpm-docs` | pnpm/pnpm.io `versioned_docs/version-10.x/` | **无 tag 可钉**（该仓 0 个 tag），按 10.x 文档目录记 |

**18 条原子（`TOOL-15`–`TOOL-32`）**：

- **Next 15**（4）：`app/` 下 page/layout 默认是 Server Component（15）、`'use client'` 加在具体交互组件上而不是整片 UI（16）、只有 `NEXT_PUBLIC_` 进浏览器（17）、图片用 `next/image`（18，建议）。
- **Vitest 3**（5）：装成 devDependency（19）、文件名要含 `.test.`/`.spec.`（20）、默认环境是 node、测 DOM 要显式切 jsdom/happy-dom（21）、覆盖率要另装 `@vitest/coverage-v8`（22）、CI 里用 `vitest run` 而不是裸 `vitest`（23）。
- **Playwright**（5）：用 `npm init playwright@latest` 初始化（24）、用 `webServer` 让测试自己起服务（25）、不用 `waitForTimeout`（26，**扫描规则**）、定位器优先 role/label（27）、失败靠 trace 看现场（28）。
- **pnpm 10**（4）：开发依赖用 `-D`（29）、一次性命令用 `pnpm dlx`（30）、`--frozen-lockfile`（31）、用到的包必须写进依赖（32）。

**新扫描规则 1 条**：`waitForTimeout(`（TOOL-26），`scan-test` 122 → **123 组**。其余判不了的不硬做——`-D` 归哪栏、`'use client'` 画在哪、`next/image` 该不该用，都要读意图或要看产物结构。

**修掉一个真缺陷（`verify-atoms`）**：它的轮子白名单只认 `.md`，而 Next.js 文档全是 `.mdx`——4 条引文明明在文件里却被判 mismatch。白名单补上 `mdx/markdown` 后 691 条 **655 verified + 36 ocr / 0 mismatch**。这类「白名单跟不上上游格式」的失败会伪装成「引文抄错」，第一次遇到很容易去改引文而不是改工具。

**文档对齐**：README / HANDOFF / STATE §1·§2·§3.3·§4·§5 / modularization §2.1·§2.2 全部跟着改；`tooling` 技能正文补了 Next/测试/pnpm 三节，模块 `routing` 关键词加 `next / vitest / playwright / pnpm / npm`。版本 0.5.0 → **0.6.0**。

## 52. 2026-12-01（第三批）：补 5 份文档 + 3 块新来源（+29 条，共 61 条）

用户点名两件事一起做：**把现有 5 份框架文档没挖的部分挖完**，并**新增 axe-core / Lighthouse CI / Tailwind v4** 三块来源。`tools` 域 32 → **61**，原子 691 → **720**，版本 **0.7.0**。

**补现有文档（+15 条）**

- **Next 15**（33–35）：`app/**/route.ts` 按 HTTP 方法名导出（不是默认导出组件）、`metadata` 只能从 Server Component 的 page/layout 导出、`error.tsx` 的第一条语句必须是 `'use client'`。三条都**转成了扫描规则**——判定只需要「文件名 + 同文件里有没有那句字面量」，不需要读意图。
- **React 19**（36–38）：`ref` 是普通 prop（不必再包 `forwardRef`）、`use()` 的三个前提（缓存的 Promise、Suspense 边界、不能 try/catch）、表单 Action 与 `useActionState`。三条都是 judgment：手写 pending、在 render 里建 Promise 都要读意图。
- **Playwright**（39–41）：截图基线依赖生成它的环境、`storageState` 复用登录且状态文件不进版本库、用例要能单独跑。`--shard` 与 `expect.poll` 主动放弃：前者只有机制描述，展开就变成「什么时候该分片」的选型；后者与 `TOOL-26` 的边界重叠。
- **Vitest**（42–44）：`vi.mock` 工厂的提升陷阱（工厂在 import 之前执行，闭包变量那时还没赋值）、假定时器要在 `afterEach` 里 `useRealTimers`、多环境用 `test.projects`。
- **pnpm**（45–47）：`workspace:` 协议、`--filter` 选包、`catalog:` 集中版本。缺一条：`pnpm-workspace.yaml` 必须声明 `packages`——撑这条的两句原文都把文件名用反引号包住，撞本轮的「引文内不得出现反引号」硬约束，被迫留待下批（见 §53）。

**新来源（+14 条）**

- **axe-core / @axe-core/playwright 4.14.1**（48–52）：测试里 `AxeBuilder(...).analyze()` 后要按 `violations` 断言、`withTags` 是白名单而不是追加（只给 `wcag2a` 就扫不到 AA）、排除第三方区域要缩范围并写理由而不是整条关规则、axe 只覆盖可机器判定的那部分、`incomplete` 与 `violations` 分开处理。这一块的用处是把 `a11y` 域的 95 条从「只能人看」推进到「能跑出违规」——但 axe 的规则集与 WCAG 条款不是一一对应，所以只在 `tools` 里写「怎么用它」，不去改 a11y 原子的 `detect`。
- **Lighthouse CI 0.16.1**（53–56）：`lighthouserc` 的 collect/assert/upload 三段分工、断言键是审计 ID 或 `categories:<id>` 且只有 `error` 档才拦构建、`error` 与 `warn` 要分档、每个 URL 跑多次按中位数判定。`staticDistDir` 与「审计线上站点」的关系写成边界而不是原子：文档只写了前者会起本地静态服务器，没写后者不该用。
- **Tailwind CSS 4**（57–61）：只写 `@import "tailwindcss"`（三条 `@tailwind` 指令已移除）、主题配置落在 CSS 的 `@theme` 里（旧 JS 配置要显式 `@config`）、Vite 用 `@tailwindcss/vite` 插件而不是 postcss 里那行、浏览器基线（Safari 16.4 / Chrome 111 / Firefox 128）、任意值里引用 CSS 变量改圆括号 `bg-(--brand)`。

**版本固定的现实**（这是这批最该记的一条）：11 份来源里，**6 份能钉到 tag**（Vite 7.1.0 / Next 15.5.0 / Vitest 3.2.4 / Playwright 1.55.0 / axe 两仓 4.14.1 / LHCI v0.16.1），**3 份只能追分支**（React / Vue 的文档仓不打版本 tag；Tailwind 的站点仓 0 tag、0 release，版本号只能从站点源码 `package.json` 反推），**2 份连 tag 都没有**（pnpm 的 docs 仓、Tailwind 的站点仓）。`snapshot: 2026-12-01` 因此是唯一的新鲜度线索，不是机制——这是用户选的「带版本但不设过期机制」的代价，写在 `modules/tools.json` 的 summary 里。

**许可**：Tailwind 的站点仓**没有 LICENSE**，README 明示不开源、版权归 Tailwind Labs——判「专有 / 仅可引用」，与其他框架文档同一处置（只存文字快照、`sources/` 不发布）。上游许可表 69 → 73 条。

## 53. 2026-12-01：这一轮学到的三个坑（都写进工具了）

**1. 新规则不重建索引 = 零命中，且伪装成「规则写错」。** `core/scan/scan.mjs` 的 `push()` 用 `dist/atoms.json` 过滤（`if (!atom) return;`，防止凭空造规则）。索引是旧的，新写的三条规则一条都不报，`scan-test` 报「违例文件没有命中」——看起来像正则写错了。实际 `dist/` 还停在 691 条。正确顺序是 **`build-atlas` → `scan-test`**，已写进 CHANGELOG 的「修复」和本条。这个坑的危险在于：它只在**新增 ID** 时触发，改已有规则的逻辑永远不会遇到。

**2. 按文件名判的规则，`.html` fixture 表达不出来。** `TOOL-33/35` 要看 `route.ts` / `error.tsx` 的文件名，而 `scan-test` 原来只认 `<ID>-violating.html`。改成也认**目录形式**：`eval/fixtures/<ID>-violating/<name>.ts`（目录里只放一个文件，多文件会让「哪个算用例」含混）。`scan.mjs` 本来就把显示路径传进 `ctx.file`，规则侧不需要改。连带把 `route` 与 `error` 的文件名判定收进 `isAppFile()`，`'use client'` 的「必须是第一条语句」收进 `afterTrivia()`（不用一次性正则，嵌套量词在长文件上回溯很凶）。

**3. 我给写手的「引文里不许出现反引号」是过严的规矩。** 8 个写手里 3 个报告这条与上游文档冲突：Next 文档几乎每句规范性表述都有内联代码，去掉反引号只能取半句；pnpm 那条「必须声明 `packages`」因此整条没写成。实测 `lint-atlas` 的 A14b 并不因反引号触发——本轮 react / tailwind 的原子带着反引号引文，**0 error 0 warning**，`verify-atoms` 也 0 mismatch。也就是说：这条禁令是 0.6.0 那次「A14b 报错后删反引号」的过度归纳，代价是把整句削成半句、证据强度下降。下次批产应改成「引文内允许反引号，只要求与快照逐字一致」，并把 pnpm 的 `packages` 那条补回来。

## 54. 2026-12-02（第四批）：补回 pnpm `packages` + 两块新来源（+9 条，共 70 条）

用户点名三件事：把 §53 第 3 条欠下的 pnpm 那条补回、加 **ESLint 9 flat config**、加 **tsconfig**；`arch-state`（架构与状态）先只做选书调研。`tools` 域 61 → **70**，原子 720 → **729**，登记来源 61 → **63**，版本仍 **0.7.0**（未发布，第四批并进去、不另起号）。

**补回上批欠的那条（+1）**

- **TOOL-62**「工作区成员要在 `pnpm-workspace.yaml` 的 `packages` 里声明」。两句原文都带反引号（`pnpm-workspace.yaml` / `packages`），上批被我自己那条过严的禁令挡掉；撤掉禁令后一条就写成了，**引文一字未改**。顺带发现两件事：`must have a … file in its root` 那句在 **workspaces.md** 而不是 `pnpm-workspace_yaml.md`；后者在 main 上已被 `vercel.json` 重定向到 `/settings`，只能从 `versioned_docs/version-10.x/` 取（与仓里既有 pnpm 快照同一分支，`catalogs.md`/`workspaces.md`/`filtering.md` 逐字节相同）。文件里的方括号是上游 Markdown 的链接写法，引文照抄，边界里写明了这一点。

**tsconfig（+4）**：`moduleResolution: "bundler"`（给打包器用；与 Node 几档的差别落在「相对导入不要求扩展名」）、`paths` 不改写 `tsc` 输出所以别名必须在打包器里成对配、`baseUrl` 是给浏览器 AMD 加载器的（4.1 之后 `paths` 不再需要它，且它的解析优先级高于 `node_modules`）、`verbatimModuleSyntax` 下「带 `type` 的整个丢掉、不带的一律留着」。来源是 `microsoft/TypeScript-Website` 的 tsconfig 参考页（`packages/tsconfig-reference/copy/en/options/`）。

**ESLint 9 flat config（+4）**：配置文件是项目根的 `eslint.config.js` 且导出数组、旧 `.eslintrc` 在 v9 **默认不加载**（不是删除）、`ignores` 只有单独成对象才升级为全局忽略（且只有全局忽略能匹配目录）、`files`/`ignores` 用 minimatch 且相对配置文件求值（`!` 取反仍在）。

**没有写的那条**：原计划里有一条「`jsx` 设 `react-jsx`，否则每个文件都得手写 `import React`」。核实后 `jsx.md` 只在值列表里给出各档含义（`react-jsx` → 产出优化过的 `_jsx` 调用、`react` 标为 Legacy React runtime），**没有一句**能支撑「automatic runtime 不需要 import React」。按「引文射程内说话」的原则整条放弃，不拿常识补。

**版本固定的现实**：ESLint 能钉到 tag（**v9.39.5**，MIT）；TypeScript 的文档仓**默认分支叫 `v2`**、没有版本 tag，只能钉 commit（`v2@bfee36f9`），文档许可 **CC-BY-4.0**（代码 MIT），快照未带许可文件，按与其他框架文档同一处置判「仅可引用」。上游许可表 73 → **75** 条。

**扫描器：0 条新增，是故意的。** 这 9 条都判不了机器：单包仓建 `pnpm-workspace.yaml` 只为 `onlyBuiltDependencies` 是合法用法；tsconfig 的选项组合要看 `module`/`moduleResolution`/产物目标一起看；ESLint 的配置要不要全局忽略取决于仓库分区意图。硬写成扫描规则会造出「照文档写法被报错」的假阳性，所以全部 `judgment`，`scan-test` 仍是 127 组。

## 55. 2026-12-02：这一轮学到的四件事

**1. 我的三条「常识」里错了两条，都是派子代理去核才发现的。** 调研 ESLint 的子代理回了两条与我口述前提相反的原文：`.eslintrc.*` 在 v9 **没有被移除**（`This config system is deprecated and not enabled by default.`，可用 `ESLINT_USE_FLAT_CONFIG=false` 开启），`!` 取反在 flat config 里**仍然可用**（真正的语义限制是 global vs non-global、以及只有 global 才能匹配目录）。如果我按原计划写，会得到两条与官方文档正面冲突的「规范」。落实成流程：**派出去核来源的子代理，要明确允许它反驳 prompt 里的事实前提**，并在回报里单列「与前提不符」一栏——这次两条纠正就是这样进来的。

**2. A14 的正则禁掉了引文里的双引号，这限制的是能引什么，不只是能写什么。** `^>\s*"([^"\n]{15,300})"` 要求引文内不能再出现 `"`。`moduleResolution` 那页最关键的一句是 `this mode supports package.json "imports" and "exports"`，因为句中有双引号，整句引不进来。补救是拆成两段可引的片段（`'bundler' for use with bundlers.` 与「never requires file extensions…」），并在边界里说明「同一 bullet 的 `exports`/`imports` 部分本条没有引文支撑，不断言」。这个限制本身是合理的（引文行必须能机器切分），但**挑引文时要先看有没有内嵌双引号**，否则会误以为「这句不能用」。

**3. 补一条欠账的成本，取决于当时为什么欠。** §53 第 3 条记着「决定放宽引文规则」，但宽松只写在笔记里、没落到规程上；这轮真去补时，写手还是会照旧规矩办。教训不是「记得补」，而是：**放宽规则要同时改下发物**（写手 prompt、`atlas/_PILOT.md` 的硬约束段），否则下一批仍按老规矩生产。

**4. `arch-state` 卡在来源，不在工程量。** 派子代理做了选书调研：真正以「状态与数据流」为主线、且有可逐字拆解的规范句的候选只有《React状态管理与同构实战》（2018，React 16 语境，脚手架实现占篇幅）；框架无关的那类候选（*Web Application Architecture*、*Frontend Architecture for Design Systems*）分别偏后端与偏设计系统治理，不对题。**结论：不写。** 等用户定来源；能立刻做的一小块是 react.dev 的状态结构三页，但那会把模块焊死在 React 上，与「框架无关的分层」的定位冲突，所以也先不做。

## 56. 2026-12-03：装进本机 DSH（profile `web`），外加三处「工具说错话」的修正

**装上了。** `plugin_manager install_bundle` 指向 `plugin/` 的绝对路径，返回 `application: applied`：profile 的 `package.json` 多一行 `link:` 依赖，`cordis.patch.yml` 由工具写入 `frontend-skill-atlas` 一行。当场生效——本会话的技能目录从 12 个变成 22 个（新增 10 个）、`atlas_brief` / `atlas_lookup` / `atlas_check` 各实跑一次都通。

**装之前必须先修的一块：peer 范围写死了版本号。** `dsh-skill` / `dsh-tools` 原来钉 `0.2.2-rc.1`（写它时 DSH 的版本），而当前装的是 `0.2.2-rc.5`；DSH 的版本闸门按 peer 判，钉死会让**每一次 rc 升级都装不上**。改成 `>=0.2.2-rc.1 <0.3.0-0`、补 `engines.dsh`（同范围）、`cordis` 从 `~4.1.0` 放宽到 `^4.1.0`。写 `>=…-0` 的上界是故意的：DSH 升到 `0.3` 时要重新验一遍，不能默认兼容。

**两处是工具自己在说假话，装上第一次调用就撞上了：**

- `atlas_brief` 把「这次没选中」的模块塞进「本库没有出处的部分」，还标成「本次没装的模块」。用户明明装着 a11y，却被告知 a11y 没出处——这直接违反本库最硬的那条规则（有出处就说有出处）。改成单列一段：「本次没选中的模块（都装着、也有出处，只是没进这份 brief）」。
- `atlas_check` 同一个病：`filtered` 的语义是「这次没扫」（用户用 `module` 限定了范围，或配置关了），文案却写「属于没装的模块，要处理就先装对应技能」。改成「这次没扫的模块，要处理就在 `module` 里选上它」。

**README 的数字落后了三批。** `plugin/README.md`（源在 `adapters/dsh/README.md`）还写着「8 个技能 / 7 个模块导览 / 共 81 张表」，实际 10 个技能、9 个模块导览、105 张表（漏了 `perf-security` 与 `tooling` 两个模块）。`selfcheck` 只查 `README.md` / `HANDOFF.md` / `STATE.md` 这类文档的自称数字，**不看发布物的 README**，所以三轮都没被发现。教训：发出去的 README 也要有一道数字闸，不能只靠维护者记得。

**收尾数字**：`gates --fix` **15/15**（12 道校验 + 3 步重建）、verify-atoms 693 verified / 0 mismatch、scan-test 127/127、plugin 928 个文件 / 3,540 KB；`npm pack --dry-run` 实测 **928 个文件 / 1,253 KB tarball / 3,540 KB 展开**，顶层只有 13 项，`references/atlas/**` 这 729 个文件是**有意进包**的内容（旧文档把 `atlas` 也列进禁词，是错的）。`npm publish` 仍未执行，仍等用户点头。

## 57. 2026-12-05：插件长出第一页界面（设置页）+ 接上官方热更新 + 许可证补「或更高版本」

这一轮用户要四件东西：设置页（能配地址与默认行为）、两份许可都写明「最新版本且允许分支用更高版本分发」、42ANS WORKSHOP 的标识进设置页与两份 README、以及接上 DSH 官方的热更新。**没有发布**（`npm publish` 仍未执行）。

**`volatile` 的旧结论是错的，错在读法。** 旧代码里写着「别给这两个 dict 加 `.volatile()`，实测 `Config({ modules: { ui: false } })` 会解析成 `{ modules: {} }`」。这一轮拿 probe 脚本重测：解析没丢，丢的是**读取**——volatile 字段是「稳定引用」，值必须 `.get()`，直接读属性当然拿到空对象。两件事因此同时成立：
- DSH 设置面板**只投影 volatile 字段**（`dsh-settings` 的 `volatileForm` 走 `schema.meta.volatile`），非 volatile 字段在界面上根本不存在——所以想让设置页能改，字段**必须** volatile；
- 取值统一走 `readConfig()`（`lib/index.js`），`plugin-test` 加了两条断言：每个字段都 volatile、经 `.get()` 取值不丢。

**设置页 = 一个 client 半 + 三个配置字段。** `adapters/dsh/client.mjs` 是手写的浏览器包（`window.__ModuleLoader__.load`，没有构建步骤），注册 `settings.section` 与 `settings.section.icon`，用 `ctx.configForms.get('frontend-skill-atlas')` 读写（命名空间是 **patch 条目 id**，不是 `include:` 那层全名）。页面三件事都是就地生效：知识库地址（`libraryPath`，`getStore()` 改成按目录分键缓存）、默认决定条数（`defaultMax` 8–15）、模块开关（`modules`）。构建期把 logo / 模块表 / 计数 / 版本号注入 `lib/client.js`（`__ATLAS_*__` 占位符），替不进去构建直接报错——顺带让「页面上的模块表」与 `modules/*.json` 不可能各说一套。

**官方热更新是两条链路，都验过了：**
- **Host 半**：`plugin_manager set_bundle enabled:false → true`（一次 profile 重组）之后，`cordis_inspect_query` 读到的 Config schema 立刻是新的一份（四个 volatile 字段齐全），**没有重启 DSH**。旁证很直接：禁用那一刻本会话的 10 个 atlas 技能从技能目录里消失，重新启用又回来了。
- **浏览器半**：`dsh-client-hmr` 按包入口产物的 mtime/ctime/size 判定，`lib/client.js` 一变就推一帧、页面原地替换。仓库侧补的是「源码 → `plugin/`」这一段：`tools/watch-plugin.mjs` + `pnpm dev:plugin`，实测改了 `brand/` 里的文件 1.1 秒后重打包完成。

**热更新的一个坑**：watcher 看到 `brand/` 里任何文件都会重打包，而打包那时是**整目录收**——我的一次探针文件被抄进了 `plugin/brand/`（文件数 934 → 935）。已改成只收 `.svg`。同类的道理：`--check` 用文件数比对，多一个探针文件就能让闸门红，但红的原因跟内容无关。

**许可证补的是条文，不是新授权。** `LICENSE.md` 新增 §1.2，把两份许可的「或更高版本」分开讲：代码走 SPDX `GPL-3.0-or-later` 自带的表述；内容走 **CC-BY-SA-4.0 §2(a)(5)(B)**——**改编版**可以按更高版本分发，**逐字副本**仍按 4.0（§3(a)）。也就是说「分支以更高版本 CC-BY-SA 分发」是 CC 正文自己给的，本项目没有加码。同节把「GPL 现行最新版是 v3、CC-BY-SA 是 4.0」写成**发布时要重核的事实**（`release.md` §7 有清单），不写死成永久承诺。`brand/` 另立一档：`LICENSE.md` §8 与 `NOTICE` §7 写明它不在 GPL/CC-BY-SA 内、出现在包里是署名不是授权、fork 要换名字与标识。

**收尾数字**：`gates` **12/12**（selfcheck 0 error）、`plugin-test` 27 条全绿（新增 7 条盯 client 半：`exports["./client"]`、`dsh.client`、占位符替换、模块表一致、logo 在包里……）、plugin **934 个文件 / 3,593 KB**、`npm pack --dry-run` 实测 **934 文件 / 1,271 KB tarball / 3,593 KB 展开**。

**2026-12-06 命名与品牌收尾（用户看了截图之后）。** 用户指出两处名字不一致：插件列表还是 `dsh-skill-frontend-atlas`，设置页还叫「前端技能库」。根因在**发布元数据少了一行**：`package.json` 没导出 `./locale/*.json`，DSH 读不到 `meta.title` 就按文档静默退回 `package.json` 的 `name`/`description`（`dsh-doc` 的 `host-plugin.md` 写得很清楚：缺字段才回退，回退本身不报错）。补上导出后列表标题走 `locale/zh.json`。三处显示名统一成 **`LLM 前端技能图鉴`**（设置页槽位 label 与标题、`locale/zh.json` 的 `meta.title`、两份 README 的 H1）；目录名、npm 包名、技能 id 不动——标识符与显示名不是一回事。

**同一轮的品牌改动**：资源移到 `assets/brand/`；README 弃用 `<picture>` + `prefers-color-scheme`，改成用户点名的那种写法 `![42ANS Workshop](assets/brand/logo-horizontal-banner.svg)`——透明底、黑色、298×36（一级标题 2em ≈ 32px，只大一点），放在 H1 上方。**代价是深色主题下会看不见**：`<img>` 里的 SVG 不跟随页面主题，透明底黑色只能二选一，用户明确选了黑色，所以不做主题适配。`plugin-test` 新增 3 条断言：`exports["./locale/*.json"]`、`locale/zh.json` 的标题是这句中文、包内 README 的图片路径指向包内。

**新数字**：plugin **935 个文件 / 3,594 KB**、`npm pack --dry-run` 实测 **935 文件 / 1,271 KB tarball / 3,594 KB 展开**（多出来的是 `logo-horizontal-banner.svg`）。设置页与插件列表的**渲染效果由用户截图确认过**，不是我验的。

**未经验证的一件**：设置页的**渲染效果**。本机的 `dsh web` 需要 token URL 才能登录（`ipsenav` 的那只浏览器是独立 profile，没有 cookie），所以这一轮只验到「Host 换上了新代码、client 半在包里、闸门全绿」，像素层面没看过。要看得给我 `dsh web` 控制台打印的那条带 `token=` 的 URL。
