# 融于一炉：单一知识源，多出口编译

> 目标：把「知识（书/规范）」「规则（MUST/SHOULD/NEVER）」「反模式（AI 味）」
> 「流程（技能）」「契约（DESIGN.md）」「判定（扫描/截图/清单）」收进 **同一个原子格式**，
> 然后从它编译出所有产物。不是把六个东西并排放，而是让它们共享一个根。

---

## 1. 为什么可以融

调研下来，写作去 AI 味和设计去 AI 味是**同一门手艺的两种皮肤**：

| 维度 | 写作（stop-slop / humanizer） | 设计（avoid-ai-design / unslop） |
| --- | --- | --- |
| 识别 | 「体征」：套话开场、二元对比、被动语态、三段排比 | 「体征」：紫渐变、Inter、居中 hero+三卡、奶油+赤陶 |
| 解释 | 为什么像 AI：语料中位数回归 | 为什么像 AI：训练语料的视觉中位数 |
| 分级 | 严重度 / 0–100 分 | P0/P1/P2（谁会看出来） |
| 定位 | Quick Checks 清单 | ⚙扫描 / 👁渲染 / 🧠判断 |
| 修复 | 改写示例 before/after | Fix + 正例代码 |
| 流程 | 起草 → 检查 → 评分 → 重写 | audit → plan → rewrite → re-scan |

`funboy322/avoid-ai-design` 已经明说自己是 “the design counterpart to the `avoid-ai-writing` skill”，
并且把两边的结构做成了同一套。这说明融合不是我们的发明，而是生态的自然收敛。

**融的支点是一个原子**：任何一条知识，无论来自书、规范还是踩坑，都写成同构的一张卡：

```
断言（claim） → 为什么（why） → 怎么发现（detect） → 怎么修（fix） → 证据（evidence）
```

写作与设计只差最后的「修」落在文字还是落在 token/结构上。

---

## 2. 原子格式（草案 v0.2）

一个原子 = 一个 Markdown 文件 = YAML frontmatter + 固定小节的正文。
放在 `atlas/` 下，按设计域分目录。

**v0.2 的核心变化**：加入 `stance`（约束 / 建议）与来源闸门。
建议比约束更重要，但建议**只能**来自人类写的原始资料，不能由我们发明。

```markdown
---
id: TY-002
type: tell                    # principle | rule | tell | pattern | technique | token-role | check
stance: suggestion            # suggestion（建议）| constraint（约束）
title: 全大写 eyebrow 标签
domain: typography            # typography | color | layout | space | depth | motion | a11y | copy | component | system
scope: [web, marketing]       # 适用范围；空 = 全局
platform: any                 # any | apple | material | fluent | govuk | web
severity: P1                  # 仅 constraint / tell 使用
detect: scanner               # scanner（可脚本）| render（需看像素）| judgment（需读意图）
source_tier: book             # book（人类专业书）| guideline（官方规范）| standard（标准/规范）| wheel（现成轮子）
evidence:
  - ref: refactoring-ui
    loc: "p.63 / Ch.2 Hierarchy"          # 必须可定位
    relation: paraphrase                   # quote | paraphrase | adaptation
    note: "层级靠尺寸/字重/颜色对比，而非装饰"
review: unreviewed            # unreviewed | reviewed（建议项必须 reviewed 才可 stable）
status: draft                 # draft | reviewed | stable
---

## 断言 / ## 为什么 / ## 体征 / ## 修复 / ## 正例反例 / ## 证据与边界
```

**关键约定**

1. `assert / why / signs / fix / evidence` 小节名固定，编译器按名抽取。
2. `detect` 三态（scanner / render / judgment）决定这条知识能否脚本化、要不要渲染。
3. **`stance: suggestion` 的 `source_tier` 只能是 `book` 或 `guideline`**；
   `wheel` 可以支撑 `constraint`，不能支撑 `suggestion`。
4. 没有 `evidence` 的想法一律进 `atlas/_inbox/`，**不参与编译**。
5. 来源冲突不裁决：用 `conflicts:` 记录，编译为「情境选择」，并注明各自出处。
6. 本土化（中文化）标 `relation: adaptation`，必须附 `adaptation_note` 说明改了哪一层，
   并保持 `review: unreviewed` 直到人工复核。


---

## 2.5 两条轨道：建议优先，约束兜底

| | 建议（suggestion） | 约束（constraint） |
| --- | --- | --- |
| 作用 | 决定「做成什么样」 | 决定「不许出什么错」 |
| 形态 | 有方向、有取舍、看情境 | 二元、可判定 |
| 来源 | **只能是人类专业书 / 官方规范** | 书、规范、标准、轮子都可以 |
| 判定 | 是否忠于来源、是否解释了情境 | 是否违反 |
| 占比 | 约七成 | 约三成 |
| 编译位置 | 技能开头、pack 主体 | 清单、scanner、尾部 |

**流程上建议先行**：技能第一步永远是「这是什么产品、给谁、从哪个世界取材」，
方向定下来之后，再用约束兜住质量地板。约束不负责让设计变好，只负责不让它坏。

---

## 2.6 渐进式披露：四层 + 预算

| 层 | 文件 | 预算 | 内容 |
| --- | --- | --- | --- |
| L0 | `dist/llms.txt` / `INDEX.md` | ≤ 300 tokens | 有哪些 pack、什么任务用哪个 |
| L1 | `skills/*/SKILL.md` | 800–1200 tokens | 流程四步 + 指向哪个 pack |
| L2 | `packs/*.md` | 2–4k tokens | 任务相关的原子摘要（含 ID） |
| L3 | `atlas/**/*.md` | 单条 300–800 tokens（规范/指南来源 300–1200） | 完整断言 / 体征 / 修复 / 证据 |
| L4 | `sources/**` | 不预算 | 书与官方文档，仅在需要核对原文时按引用打开 |

规则：
- 任何一层都**不整包加载**下一层；L2 只列 ID 和一句话摘要。
- 原子 frontmatter 带 `summary`，供 L2 直接复用，避免重复写作。
- 编译器检查预算，超了就让 build 失败，而不是靠自觉。

**L3 为什么按来源分级**：这条预算管的是上下文成本，不是内容质量。书类原子 800 够用；规范/指南类原子必须携带 `clause` + `url` 与「什么时候不适用」的边界段，固定开销天生更高。用同一个 800 去卡它们，会逼着删边界——而边界正是防止规则被用过头的那一段。删冗余可以，删证据不行。分级表在 `tools/lint-atlas.mjs` 的 `L3_BUDGET` 与 `tools/build-atlas.mjs` 的同名常量里，两处必须一致。

---

## 2.7 来源闸门：建议项的准入测试

一条 `stance: suggestion` 的原子，必须同时通过五问，否则进 `atlas/_inbox/`：

1. **谁说的？** 有名有姓的人类作者，或署名的官方规范团队。
2. **在哪？** 页码 / 章节 / 小节，能被第三个人翻到。
3. **原话主张是什么？** 一段不超过 25 词的引文，或一句不改写边界的转述。
4. **我们有没有加戏？** 转述是否只覆盖原话的范围；有没有把「某情境下」写成「总是」。
5. **和别的来源冲突吗？** 冲突就记录 `conflicts:`，给情境，不替作者裁决。

五问里任何一问答不上来，就说明这条是**我们的观点**，不是原始资料的观点——
按约定，它不能进建议层。

---

## 3. 多出口编译

```
atlas/  ──build──▶  dist/
                     ├─ AGENTS.md            规则版（MUST/SHOULD/NEVER，紧凑）
                     ├─ rules/<domain>.md    分域规则
                     ├─ tells/catalog.md     反模式目录（按严重度排序）
                     ├─ checklists/<task>.md 任务验收清单
                     ├─ skills/<name>/       技能包（SKILL.md + references + scripts）
                     ├─ llms.txt             入口索引
                     └─ tokens/              DESIGN.md / tokens.json
```

- **技能不复制知识**，只引用：`skill.uses: [pack:forms, pack:slop]`。
- **pack 是任务视角的原子集合**（表单、仪表盘、营销页、无障碍审计……），
  解决「按任务组装」而不是「按知识点平铺」。
- **AGENTS.md 是压缩产物**：只取 `type: rule` 且 `status: stable`，每条一行。
- **scanner 是校验产物**：取 `detect: scanner` 的原子，生成规则表。

### 编译规则（示例）

| 产物 | 取哪些原子 | 排序 |
| --- | --- | --- |
| `AGENTS.md` | type=rule, status=stable | 域 → 严重度 |
| `tells/catalog.md` | type=tell | severity → domain |
| `checklists/forms.md` | pack=forms 内全部 | 用户操作顺序 |
| `skill/form-design` | pack=forms + 流程模板 | 流程 |

---

## 4. 与现成轮子的关系

| 轮子 | 我们怎么用 | 不重复造 |
| --- | --- | --- |
| **Agent Skills**（SKILL.md） | 技能层直接采用；一份源编译成多平台 | 加载协议 |
| **DESIGN.md**（Google 开放格式，28.8k★） | 项目级契约；`themes/` 与 `dist/DESIGN.md` 都输出成它 | token schema、lint、diff、导出 |
| **Vercel 规则式** | 原子的 `type: rule` 写法借鉴 MUST/SHOULD/NEVER | 规则语法 |
| **avoid-ai-design** | 借用 P0/P1/P2、⚙/👁/🧠、context profile | 判定分级 |
| **stop-slop / humanizer** | 借用「体征 → 修复」与 before/after | 写作反模式词表 |
| **shadcn / Storybook MCP** | 未来可把 `tokens/` 与组件索引暴露成 MCP | 工具协议 |

**我们新增的**：原子级的来源追溯、按任务组装的 pack、写作与设计共用一套 schema、
以及「跨层一致性」（`DESIGN.md` 的 token 与 `atlas` 的 token-role 原子互校）。

---

## 5. 目录草案

```
atlas/                     # 唯一知识源
├── typography/
├── color/
├── layout/
├── space/
├── motion/
├── a11y/
├── copy/
├── components/
└── system/                # DESIGN.md、token、跨页一致性

packs/                     # 任务视角的原子集合（yaml 列表）
├── forms.yaml
├── dashboard.yaml
├── marketing.yaml
├── audit-a11y.yaml
└── deslop.yaml

skills/                    # 流程层（编译产物 + 手写流程）
├── frontend-design/SKILL.md
├── deslop/SKILL.md
└── form-design/SKILL.md

themes/                    # 风格包（DESIGN.md 格式）
├── editorial-calm/DESIGN.md
└── ...

dist/                      # 编译产物（gitignore 或生成）
tools/build.mjs            # 编译器
tools/scanner/             # 可脚本化检查
```

---

## 6. 第一版范围建议

先证明「一炉」能跑通，而不是先求全：

1. **一个域**：`typography`（10–15 个原子，含 3 条 tell、3 条 rule、2 个 token-role）。
2. **一个 pack**：`deslop`（把写作 + 设计的 AI 味体征各取 5 条，证明同构）。
3. **一个技能**：`deslop/SKILL.md`（audit → plan → rewrite → re-scan 四步）。
4. **一个编译产物**：`dist/AGENTS.md` + `dist/checklists/deslop.md`。
5. **一个扫描器**：只做能确定的三条（全大写标签、emoji 装饰、连续三段同长句）。

跑通后再横向铺开。

---

## 7. 待定问题

1. 原子正文用中文还是英文？（面向中文用户 → 中文；面向模型 → 英文更稳。可双语：`title` 英文、正文中文。）
2. `DESIGN.md` 只作为输出，还是也作为 `themes/` 的输入格式？（建议两者都支持。）
3. scanner 用什么实现？（Node 零依赖，和现有工具一致；后续可加 Playwright 做 👁 渲染检查。）
4. 书里的知识怎么进原子？（先人工提炼，每条带 `ref + loc`；暂不做自动抽取。）
