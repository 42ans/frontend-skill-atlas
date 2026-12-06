# Pilot 合同（v0.2 落地版）

本文件是提炼代理的唯一格式依据。与 `docs/architecture/one-furnace.md` 冲突时，以那份为准；
以本文件为准时，只允许窄化（更严），不允许放宽。

## 0. 前端相关性闸门（2026-11-26 定，2026-11-27 修订，最优先）

**本库只收「前端产物该怎么做、怎么演进」的知识。** 一条候选先过这道闸，再过 §2 的五问。

**分界线是「产物还是人」**：界面、代码、版本号、更新公告都是 LLM 要亲手产出的东西；谁负责、怎么招人、怎么培训不是。

判据（两问都要答得出）：

1. 它能否落成**产物的要求**——标记、CSS、组件 API/变体、令牌、文案、资源交付、交互行为，或**产物的演进**？
2. 违反它时，能不能在**浏览器、代码或构建产物里指出来**（哪怕是「要读意图」的判断项）？

**明确要收的演进类知识**（2026-11-27 用户点名，别再用「流程」一刀切掉）：

| 收的类别 | 具体是什么 |
| --- | --- |
| 版本管理 | semver 的兼容性含义、什么时候允许破坏性变更、预发布版本（alpha/beta/rc）怎么标、版本号与依赖范围怎么写 |
| 弃用与迁移 | 弃用要先公告多久、保留几个大版本、迁移说明写给谁看、旧写法与新写法并存时怎么标 |
| 更新公告 | changelog 的分节与措辞（新增 / 变更 / 修复 / 破坏性）、更新日志给用户看的那份怎么写、发布说明要不要写「为什么」 |
| 发布与回滚 | 版本化资源文件名、缓存与更新如何共存、灰度/回滚时对用户可见的部分 |

以下整类**不收**（已读也不入库，只在 `docs/sources-map.md` 记「已读未入库」＋原因）：

| 不收的类别 | 例子（本项目实际遇到过的） |
| --- | --- |
| 团队与组织 | 系统必须有专人负责、跨职能团队、谁向谁汇报、文化决定一致性 |
| 预算、采购与采用度量 | 文档精力怎么分配、按学科衡量采用、让产品经理当守门人 |
| 人的流程 | 贡献流程、进件排期、成熟度阶段、治理章程、评审会怎么开 |
| 招募、培训与社区运营 | 怎么招新开发者、入职先教语言、社区怎么冷启动、推送频率策略 |
| 纯研究方法 | 访谈脚本、招募、问卷设计（除非结论直接决定界面实现） |

**整本都不够格时，整本不入库**：来源照常登记（页码、笔记、偏移都留），但 0 条原子，并在 `sources-map` 写明「已读未入库：内容属组织/流程，不属前端开发」。不要为了「一本书不能白读」硬凑条目——凑出来的条目会污染 `atlas_brief` 的排序。

先例：`maturing-design-systems`（《Maturing Design Systems》）18 条笔记全部过闸失败，整本不入库，见 `atlas/_inbox/REJECTED-frontend-scope.md`。

## 1. 一条原子 = 一个文件

路径：`atlas/<domain>/<ID>.md`，UTF-8 无 BOM。

```markdown
---
id: RU-LY-03
type: principle                # principle | rule | tell | pattern | technique | token-role | check
stance: suggestion             # suggestion | constraint
title: 层级靠对比，不靠装饰
summary: 一句话，编译器直接塞进 pack，不重复写作（≤40 字）
domain: layout                 # typography | color | layout | space | depth | icon | dataviz | motion | a11y | copy | component | system
scope: [web, marketing]        # 适用范围；空数组 = 全局
platform: any                  # any | apple | material | fluent | govuk | web
severity: P1                   # 仅 constraint / tell 必填，其余省略
detect: judgment               # scanner（可脚本）| render（需看像素）| judgment（需读意图）
source_tier: book              # suggestion 只能是 book 或 guideline
evidence:
  - ref: refactoring-ui
    loc: "p.63 / Ch.2 Hierarchy"
    relation: paraphrase       # quote | paraphrase | adaptation
    note: 原文如何支持本断言（≤30 字）
review: unreviewed
status: draft
---

## 断言
一到两句。必须是**书里说的话**，不是我们对书的理解。

## 为什么
书自己给的因果。没有就写「原书未展开」。

## 体征
违反它时，屏幕上具体长什么样。要能被眼睛认出来，不写抽象形容词。

## 修复
可执行动作。写「把 X 从 A 改到 B」，不写「注意层级」。

## 正例反例
两行对照，各一句。反例必须是真实的常见错法。

## 证据与边界
> "verbatim English quote, ≤25 words" —— p.NNN

边界说明（中文）：这条在什么情境下**不**成立、原书有没有限定。
```

**证据行的格式是硬约束**，`verify-atoms.mjs` 按这个格式抓引文去原文核对：
- 必须是 `> ` 开头的引用行；
- 引文用**直角双引号 `"`**（不是「」，不是感叹号）；
- 结尾 `—— p.NNN` 或 `-- p.NNN`，页码是 PDF 页码；
- **无分页来源（EPUB 等）**改写章节定位：`—— Ch.6 / Our Perception is Biased`。`Ch.N` 只是给人看的书名章次，机器核验按斜杠后的**章节标题**去 `extracts/<slug>/text/chapters/NNN.md` 找那一章，再在该章里搜引文。**不要给 EPUB 编页码**——编出来的页码比没有更难查。
- 一条原子至少一行。三行以上请拆原子，不要堆引文。

格式不对 = 无法核对 = 和编造等价。lint 会直接判 error。

## 2. 五问闸门（任一答不上 → 进 `atlas/_inbox/`）

1. 谁说的？有名有姓的人类作者。
2. 在哪？页码可被第三人翻到。
3. 原话主张是什么？≤25 词逐字引文，或一句不改边界的转述。
4. 有没有加戏？是否把「某情境下」写成「总是」。
5. 和其他来源冲突吗？冲突记 `conflicts:`，给情境，不裁决。

**答不上就扔。宁可少，不可编。** 我们的角色是搬运工，不是设计师。

## 3. 硬规则

- `stance: suggestion` 的 `source_tier` 只能是 `book` / `guideline`；`wheel` 只能支撑 `constraint`。
- `detect: scanner` 必须真的能写成一条检查；写不出脚本就降级为 `render` 或 `judgment`。
- 不确定性必须进**会编译的字段**：`relation: adaptation` 的条目写 `adaptation_note`（改了什么、凭什么改），并写 `confidence: low`。`tools/build-atlas.mjs` 会把 low 标进 pack，读者在包里就能看到「这是推断」，而不是只在原子文件里看到。
- 原文带 `can / may / often` 这类限定、断言却出现「必须/禁止」时，lint 的 A16 会报警。逐页核对后确认不算漂移的，在该原子写 `modality_check:`（一句：页码 + 原文强度 + 结论），A16 才放行。**放行必须留痕**——不写清楚查了哪一页，就等于静默豁免，那比报警更糟。
- 一条原子只讲一件事。两件事就拆两条。
- **必须保留原文的情态与范围**：原文说「你不需要 X」「X 是最后手段」「通常用 Y」，断言里不许变成「禁止 X」「必须 Y」。
  这是本项目最容易犯的错——把**省力建议**或**优先级建议**读成禁令，生成结果就会变得没设计感。宁可写「优先 X，Y 是最后手段」。
- **断言的每一句都要有引文里的话撑住（2026-11-13 定，最高优先级）**。引文只说了 A，断言不能把「A，因此 B」里的 B 当事实：
  B 要么另有逐字引文，要么降级进「修复/体征」并标明「（我们的推断，原书未说）」，要么删掉。
  **最隐蔽的构造不是编引文，是用自己的推论去补原书的空白**——机器查不出来，只有人能看。
  判断方法：把断言按句切开，逐句问「这句里每个实词，引文里有没有对应的词？」答不上来的部分就是要删的部分。
- 引文逐字，不改标点、不改大小写；允许跨行（校验器会规范化空白与连字符断行）。
- 中文表述，但**不要把英文原意磨圆**：原书说 "usually" 就写「通常」，不写「一定」。
- **数字只有两个合法来源**：来自引文，或明确标注 `（应用值，非原书）`。
  书只给方向而没给数时（例如「行高随字号变化」），你补的 1.5–1.6 属于应用值，必须标注。
  不标注的数值，读者会以为书这么写——这是最隐蔽的加戏。
- 不引用你没读过的页，不引用别的书来补强这一条。

## 4. ID 分配（防冲突）

| 代理 | 前缀 | 域 |
| --- | --- | --- |
| REFINE-RU-A | `RU-LY-` / `RU-SP-` | layout / space |
| REFINE-RU-B | `RU-TY-` / `RU-CL-` / `RU-DP-` | typography / color / depth |
| REFINE-IDP | `IDP-` | a11y / component / copy / layout |
| 后续 | `DI-` `AF4-` `APG-` `GOVUK-` | 按来源书 / 来源规范 |

## 4.5 官方规范作为「建议」来源（已裁定：可以）

裁定：**官方规范可以作为 `stance: suggestion` 的来源**，条件是必须能考证。具体到字段：

```yaml
evidence:
  - ref: wai-aria-apg            # 规范代号，登记在 docs/sources-map.md
    loc: "Accordion Pattern / Keyboard Interaction"
    relation: quote
    note: 该模式对键盘交互的规定
    clause: "APG 1.2 §Accordion" # 规范条款号或小节路径，缺一不可
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/accordion/"
```

硬要求：
1. `clause` 必须写到能被第三个人一层层点进去的位置（章节名或编号），**不能只写文件名**。
2. `url` 必须指向官方域名，且是能打开的具体页面，不是首页。
3. 引用原句 ≤25 词，逐字；不规范的地方用 `relation: paraphrase` 并在 note 说明。
4. 规范之间冲突（例如 ARIA APG 与 HTML 规范对某角色的说法不同）记 `conflicts:`，不裁决。
5. `source_tier: guideline` / `standard` 都允许；`wheel` 仍然不允许支撑建议。
6. **规范没有页码**，所以证据行改写条款名而不是页码：

```markdown
## 证据与边界
> "Use sentence case for headings and labels" —— HIG / Writing

（边界说明…）
```

`tools/verify-atoms.mjs` 不查页码，而是去该来源的**本地快照**里搜这句引文：
搜到 = `✓ verified`，搜不到 = `✗ mismatch`。所以本地必须有原文，`clause` 与 `url` 是给人回的。

## 4.6 轮子作为来源（去 AI 味、规则库）

裁定：`source_tier: wheel` **只能支撑 `constraint`**（"不许出现这些"），不能支撑 `suggestion`（"该做成什么样"）。
理由：轮子是别人的取舍，不是人类专业书；它们没有义务解释为什么，也常常互相矛盾（见 `research/upstream/skills-libs.md` §4）。

要求：
1. `ref` 必须是已登记来源：`humanizer` / `stop-slop` / `unslop` / `wai-aria-apg` 等，登记在 `tools/verify-atoms.mjs` 的 `GUIDELINES`。
2. 证据行写文件与章节：`> "exact phrase" —— humanizer / §5 Pattern 12`。
3. **中文化必须标 `relation: adaptation`**，并在 `adaptation_note` 写清改了什么（英文的标点习惯、副词规则通常不能直接搬到中文）。
4. 许可：`unslop` 是 CC-BY-4.0，证据 `note` 里必须保留署名；其余 MIT 保留出处行即可。
5. `review` 保持 `unreviewed` 直到人工复核——这类条目最容易被当成"放之四海而皆准"。

## 5. 交付时必须报告

1. 产出条数、按域分布。
2. **被闸门挡下的候选**（`atlas/_inbox/REJECTED-<prefix>.md`）：原文页码 + 挡下原因（五问中的第几问）。这份比通过项更能说明规矩在不在起作用。
3. 与其他来源的冲突（若有）。
