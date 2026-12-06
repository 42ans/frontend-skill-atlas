# 现成工程案例与轮子调研（prior art）

> 目的：在动手建库之前，先看清 2025–2026 年「把前端设计知识喂给 LLM」这件事已经有哪些成熟做法，
> 哪些轮到可以直接站在肩上，哪些坑已经被别人踩过。
>
> 调研方法：官方仓库/GitHub API + 公开文档 + 少量网络检索。仓库快照在 `research/prior-art/`。
> 日期：2026-11-12

---

## 0. 结论先行

1. **格式已经收敛**：`SKILL.md`（YAML frontmatter + 说明 + references/）是事实标准，
   由 Anthropic 推动并开放为 Agent Skills 规范（[agentskills.io](https://agentskills.io)）。
2. **纯知识文档不够用**。跑赢的那些项目，无一例外都把「**流程 + 反模式 + 自检 + 视觉反馈**」
   写进技能，而不只是罗列原则。
3. **规则式写法（MUST/SHOULD/NEVER）在当下收益最高**：短、可判定、可直接进 prompt，
   Vercel 的 Web Interface Guidelines 是最好样本。
4. **品牌/风格层用 `DESIGN.md` 承载**：一段「气质描述」+ 色彩/字体/阴影的角色化 token，
   正在成为事实约定（超级设计、frontend-design-md 等已在批量生产）。
5. **真正稀缺的不是知识，是「判定」**：怎么知道自己做得好不好？领先项目用截图、渲染、
   评审清单、签名特征（AI tells）来做闭环——这正是我们可以做出差异的地方。
6. 现有项目普遍**缺三个东西**：可追溯的来源（引用哪本书哪一页）、可验证的判定标准、
   以及「按任务类型组装」而不是「一个大文件」的检索方式。这是本项目的空位。

---

## 1. 四种主流范式（+ 一层基础设施）

| 范式 | 代表 | 形态 | 强项 | 弱点 |
| --- | --- | --- | --- | --- |
| **A. 风格/品味技能** | Anthropic `frontend-design`、`superdesign`、`unslop`、`oil-ui` | 散文式 SKILL.md + references + 脚本 | 能显著提升「不像 AI 做的」 | 主观、难评测、依赖模型能力 |
| **B. 规则清单** | Vercel `web-interface-guidelines` | 100–200 条 MUST/SHOULD/NEVER | 短、可判定、零歧义 | 只覆盖「不出错」，不覆盖「好看」 |
| **C. 设计系统描述文件** | `DESIGN.md`（superdesign / frontend-design-md） | 品牌气质 + token 角色 + 规则 | 可复用、可迁移、可批量 | 质量取决于写作者，易套模板 |
| **D. 工具/服务层** | shadcn MCP、Storybook MCP、design tokens (DTCG) | MCP server / registry / token JSON | 让模型拿到真实组件与 token | 需要工程接入，非纯知识 |

**基础设施层**：Agent Skills 规范、MCP、`llms.txt` 约定、DTCG token 标准。

---

## 2. 逐个案例拆解

### 2.1 Anthropic 官方：`frontend-design` 技能（最重要的基准）

来源：`anthropics/skills` 仓库 `skills/frontend-design/SKILL.md`（已快照到 `research/prior-art/skill-frontend-design.md`）。

**结构**（71 行，无 references，纯散文）：
- frontmatter 只有 `name` / `description` / `license` 三个字段。
- 角色设定：「设计工作室的设计主管，客户已经拒绝了模板化方案」。
- 「从主题出发」：先确定产品/受众/首要任务，再谈视觉。
- 设计原则：字体承载个性、行宽 <80 字符、结构即信息、动效克制。
- **反模式清单（AI tells）**：5 类典型「AI 味」——奶油底+赤陶色、近黑底+荧光绿、
  报纸式细线、SaaS 卡片堆、模板化界面装饰（全大写 eyebrow、`·` 分隔、`→` 结尾）。
- **两遍流程**：先出 token 计划（4–6 个命名色、字体角色、布局 ASCII 线框、原则），
  对照 brief 复查，确认不落俗套后再写代码。
- 自评：截图自查、「出门前摘掉一件配饰」、无障碍与响应式是质量地板。

**为什么值得学**：
- 它证明了「**反模式**比正面原则更有用」——模型知道该避免什么，比知道该追求什么更能改变输出。
- 它把「**先计划后写码**」写进了流程，直接降低了 token 与实现脱节。
- 但它**没有可验证的判定**，也没有引用来源，适合作为「品味层」而非「知识层」。

同仓库其他可借鉴的：
- `theme-factory`：`themes/` 目录下 10 个主题文件，每个是「色彩 + 字体 + 气质」的完整规格；
  先用 showcase PDF 让人选，再应用。→ **主题即数据文件**的好例子。
- `canvas-design`：自带 40+ 开源字体（OFL），把「字体选择」变成「选一个氛围」。
- `brand-guidelines`：把品牌色/字体写成极短的规则，强调「不要用默认字体」。

### 2.2 Vercel `web-interface-guidelines`（规则式的最佳样本）

来源：`vercel-labs/web-interface-guidelines`（1.1k★），同一份内容以三种形态发布：
`AGENTS.md`（156 行，规则版）、`README.md`（长文，解释版）、`command.md`（斜杠命令版）。
在线版：<https://vercel.com/design/guidelines>

**结构**：按主题分组（Interactions / Animation / Layout / Content & Accessibility /
Content Handling / Performance / Dark Mode / Hydration / Design），每条以
`MUST` / `SHOULD` / `NEVER` 开头，一句话一条。

示例：
- `MUST: Full keyboard support per WAI-ARIA APG`
- `NEVER: outline: none without visible focus replacement`
- `MUST: Hit target ≥24px (mobile ≥44px)`
- `MUST: Nested radii: child ≤ parent; concentric`
- `MUST: Meet contrast—prefer APCA over WCAG 2`

**为什么值得学**：
- **可判定**：每条都能写进 review checklist 或 lint 规则。
- **有优先级**：MUST/SHOULD/NEVER 让模型知道冲突时让谁。
- **一份内容三种出口**：同一个知识源，编译成 AGENTS.md / 长文 / 命令——这正是一个知识库该有的编译管线。
- 它明显是从「真实踩坑」里长出来的（hydration、iOS 缩放、overscroll、`min-w-0` 截断……）。

**对我们的启示**：知识库应产出 **机器可执行的规则**，而不是只有散文。

### 2.3 `DESIGN.md`：设计系统的「AI 可读描述」

来源：`Cozythecoder/frontend-design-md`（DESIGN.md 合集，271 个文件，含 60+ 品牌）、
`superdesigndev/superdesign-skill` 的 `DESIGN.md`。
样本已存：`research/prior-art/design-md-stripe.md`。

**典型结构**（以 Stripe 为例，约 20 KB）：
1. **Visual Theme & Atmosphere**：一段有观点的气质描述（「金融科技的金标准」「低语般的权威」），
   点名关键手法（sohne-var + `ss01`、300 字重标题、负字距、蓝调多层阴影）。
2. **Color Palette & Roles**：每个颜色给「名字 + hex + 语义角色 + 对应 CSS 变量」。
3. **Typography Rules**：字体族、字阶、字重、字距、OpenType 特性、monospace 搭配。
4. 后续通常还有：Layout、Elevation/Shadows、Components、Motion、Do/Don't。

**为什么值得学**：
- 它把「风格」这种玄学，落成了 **可执行的 token 角色表**（`--hds-color-heading-solid: #061b31`）。
- 「Atmosphere」那段是给模型的**方向锚**，防止它退回默认审美。
- 一个品牌一个文件，天然适合 `references/` 按需加载。

**风险**：这批文件多为逆向观察生成，**token 名与真实系统不一定对得上**，引用时需标注来源与不确定性。

### 2.4 `superdesign-skill`：把「设计」做成有状态的工作流

来源：`superdesigndev/superdesign-skill`（982★，2026-11 仍在更新）。
结构：`SKILL.md` + `SUPERDESIGN.md` + `INIT.md` + `references/{COMPONENTS,GRAPHIC,PRESENTATION,ASSET_GENERATION,RESUME}.md` + `DESIGN.md` + 多平台插件清单。

**关键做法**：
- **INIT / RESUME**：技能有「初始化」与「断点续做」两个状态入口——长任务不是一次生成。
- **DESIGN.md 作为项目级状态**：先确定设计系统，再按它产出组件与页面。
- **多平台分发**：同一技能打包成 Claude Code / Codex / Cursor / DSH 插件。

**启示**：技能不只是「知识」，还是**带状态、可中断、可恢复的流程**。

### 2.5 `unslop`：用「signs」识别 AI 味，用脚本做视觉闭环

来源：`heydamir/unslop`（14.9k★，现象级）。结构：`SKILL.md` +
`references/{signs,tokens,effects,visuals,refs}.md` + `scripts/{snapshot,story}.mjs`。

**关键做法**：
- `signs.md`：一份「AI 生成界面的体征清单」——从排版、颜色、间距、装饰里识别 slop。
- `tokens.md`：把「设计感」翻译成 token 决策（半径、阴影、字阶、对比度）。
- `scripts/snapshot.mjs`：**截图**；`story.mjs`：生成可视对比。→ 让模型「看见」自己的输出。

**启示**：判定不能只靠文字自省，要有**渲染 → 截图 → 对照**的闭环。
这也是我们做「质量门禁」技能时最该补的一环。

### 2.6 `oil-ui`：多方向探索 + 角色化评审

来源：`oil-oil/oil-ui`（3.2k★，中英日 README）。结构：`SKILL.md` + 20 个 references
（design-direction、motion、layout-and-viewport、ux-review、visual-review、style-explorer、
reviewer-manual……）。

**关键做法**：
- **先探索多个方向再选**，而不是一次生成一个方案。
- 把「评审」拆成角色（UX reviewer / visual reviewer + reviewer-manual），
  并给出各自的检查表。
- 有针对「截图评审」「滚动叙事」「图像创意」的专门参考。

**启示**：知识库应支持「**同一任务、多种风格方向**」的横向对比，而不是给一个标准答案。

### 2.7 shadcn MCP / Storybook MCP：把设计系统变成可调用服务

- **shadcn MCP**：让 agent 浏览、搜索、安装 registry 里的组件（<https://ui.shadcn.com/docs/mcp>）。
  `components.json` 里配置 `registries`，模型用自然语言「用 acme registry 的组件搭个落地页」。
- **Storybook MCP for React**：把 stories、组件 API、设计系统文档暴露给 agent
  （<https://storybook.js.org/blog/storybook-mcp-for-react/>）。
- **Cloudscape**（AWS）已提供面向 AI 工具的文档入口：<https://cloudscape.design/get-started/for-developers/ai-tools-support/>

**启示**：这是「知识库」的另一种形态——不是文档，而是**工具**。
我们的技能库可以在「文档 + 规则」之外，预留一个 MCP 层（查 token、查组件、跑检查）。

### 2.8 文本去 AI 味：`stop-slop` / `humanizer` / `qu-ai-wei`

用户提到「文本去除 AI 味」的项目群，也是理解「融于一炉」的关键证据。

| 项目 | 规模 | 形态 | 结构 |
| --- | --- | --- | --- |
| `hardikpandya/stop-slop` | 18.9k★ | SKILL.md + 3 个 references | 8 条 Core Rules → 12 条 Quick Checks → 5 维评分（<35/50 重写）→ before/after |
| `blader/humanizer` | 68.3k★ | SKILL.md（32KB）+ 校验脚本 | 体征模式库 + 改写流程 |
| `baibanbao/qu-ai-wei` | 73★ | 中文单文件 SKILL | 去 AI 味中文版；合并三家规则并裁决冲突 |
| `Aboudjem/humanizer-skill` | 311★ | 55 patterns + 0–100 分 | 评分制，可做 pre-commit 门禁 |
| `funboy322/avoid-ai-design` | 160★ | 设计侧对应物 | 见下 |

**`stop-slop` 的结构值得抄**：
- 规则极短（8 条），每条指向一个 references 文件，而不是把词表塞进入口。
- 「Quick Checks」可逐条打勾，正好对应「判定」。
- 「Scoring」把主观质量变成 5 个维度 1–10 分，低于阈值就重写——**可执行的停止条件**。
- references 按「短语 / 结构 / 例子」拆，而不是按语法分类。

**`avoid-ai-design` 是已经融过一次的样本**：
- 自称 "the design counterpart to the `avoid-ai-writing` skill"，同一套骨架。
- Modes（rewrite / detect）→ 扫描 → 渲染 → 审计 → 计划 → 重写 → 复扫。
- 严重度 P0/P1/P2 按「谁会看出来」分，而不是按作者厌恶程度分。
- **可检测性三态**：⚙ scanner（源码可确定）、👁 render（需看像素）、🧠 judgment（需读意图）。
- **context profile**：landing / app-component / 仪表盘 / 设计系统内，用不同严格度。
- 自带 `scripts/detect.mjs` 与 `examples/`（slop.html vs refined.html）。

**这说明：写作与设计共享同一个「体征 → 为什么 → 严重度 → 修复」骨架。**
「融于一炉」不是硬凑，而是把这个已经发生的收敛做成显式的单一 schema。
详见 [../architecture/one-furnace.md](../architecture/one-furnace.md)。

---

## 3. 横向对比：什么在起作用？

| 维度 | 做得好的做法 | 反例 |
| --- | --- | --- |
| 入口 | 极短 SKILL.md（<100 行）+ 按需加载 references | 一个 3000 行的巨型文档 |
| 规则 | MUST/SHOULD/NEVER，可判定 | 「要美观」「要留白」这类空话 |
| 反模式 | 明确列出 AI 常见俗套，并说明「何时才可用」 | 只讲正面原则 |
| 流程 | 先计划 → 再实现 → 再自评（两遍法） | 直接输出代码 |
| 判定 | 截图、渲染、checklist、lint | 靠模型自我感觉 |
| 风格 | `DESIGN.md`：气质 + token 角色 | 只给一堆 hex |
| 来源 | 引用官方规范/书籍章节 | 无出处的「经验之谈」 |
| 组织 | 按任务/主题拆文件，可组合 | 单文件塞满所有知识 |
| 分发 | 一份源，多出口（AGENTS.md / 长文 / 命令 / 插件） | 手工维护多份副本 |

---

## 4. 对我们这个项目的设计含义

基于以上，建议我们的库采用 **三层结构**，而不是一个平铺的知识目录：

1. **rules/（判定层）**：像 Vercel 那样，把「不可妥协的」写成 MUST/SHOULD/NEVER，
   每条附「为什么 + 违反后的症状 + 怎么检查」。这是最容易被模型消费、也最容易被 review 的部分。
2. **knowledge/（解释层）**：从书和官方文档提炼的概念、模式、案例，
   每条带 **来源引用**（书名/章节/URL），供需要「为什么」时按需加载。
3. **skills/（流程层）**：像 `frontend-design` / `superdesign` 那样，把知识编排成
   「接到任务 → 计划 → 实现 → 自检」的可执行流程，并配 references 与（可选）脚本。

配套：
- **themes/**：`DESIGN.md` 式的风格包（气质 + token 角色），可直接套用。
- **checklists/**：从 rules/ 编译出的可勾选清单，供人 review 或 agent 自检。
- **`llms.txt` / 索引**：给 agent 一个「先读什么」的入口。

**差异化空位**（现有项目没做好的）：
- 每条知识**可追溯**到原书/官方文档的具体位置；
- 每条规则**可验证**（有检查方法，甚至脚本）；
- 按**任务类型**（做表单 / 做仪表盘 / 做营销页 / 做无障碍审计）组装，而不是按知识点平铺；
- 中文语境（现有项目几乎全是英文）。

---

## 5. 已落地的快照（本项目内）

| 文件 | 内容 |
| --- | --- |
| `research/prior-art/skill-frontend-design.md` | Anthropic 官方前端设计技能全文 |
| `research/prior-art/skill-theme-factory.md` | 主题工厂技能 |
| `research/prior-art/skill-superdesign.md` | superdesign 技能入口 |
| `research/prior-art/skill-unslop.md` + `unslop-signs.md` | unslop 技能 + AI 味体征清单 |
| `research/prior-art/design-md-stripe.md` | DESIGN.md 完整样本（Stripe） |
| `research/prior-art/vercel-AGENTS.md` / `vercel-README.md` / `vercel-command.md` | Vercel 规则三形态 |
| `research/prior-art/anthropics-skills-README.md` | Skills 生态与安装方式 |
| `research/prior-art/stop-slop-SKILL.md` + `stop-slop-structures.md` / `stop-slop-phrases.md` | 文本去 AI 味基准 |
| `research/prior-art/humanizer-SKILL.md` | 68k★ 文本 humanizer 全文 |
| `research/prior-art/qu-ai-wei-SKILL.md` | 中文去 AI 味技能 |
| `research/prior-art/avoid-ai-design-SKILL.md` + `avoid-ai-design-tells.md` | 设计侧去 AI 味 + 体征目录 |
| `research/prior-art/avoid-ai-design-design-md-template.md` | 带 lint/diff 的 DESIGN.md 模板 |
| `research/prior-art/design-md-spec.md` / `design-md-README.md` / `design-md-example-paws.md` | Google DESIGN.md 格式规范与样例 |
| `research/prior-art/repos/`（待补） | 其他仓库清单与结构笔记 |

---

## 6. 主要参考链接

- Agent Skills 规范：<https://agentskills.io/home>
- Anthropic skills 仓库：<https://github.com/anthropics/skills>
- Vercel Web Interface Guidelines：<https://github.com/vercel-labs/web-interface-guidelines> ｜ 在线版 <https://vercel.com/design/guidelines>
- superdesign-skill：<https://github.com/superdesigndev/superdesign-skill>
- unslop：<https://github.com/heydamir/unslop>
- oil-ui：<https://github.com/oil-oil/oil-ui>
- frontend-design-md（DESIGN.md 合集）：<https://github.com/Cozythecoder/frontend-design-md>
- DESIGN.md 格式规范（Google）：<https://github.com/google-labs-code/design.md>
- stop-slop：<https://github.com/hardikpandya/stop-slop>
- humanizer：<https://github.com/blader/humanizer>
- qu-ai-wei（中文）：<https://github.com/baibanbao/qu-ai-wei>
- avoid-ai-design：<https://github.com/funboy322/avoid-ai-design>
- shadcn MCP：<https://ui.shadcn.com/docs/mcp>
- Storybook MCP：<https://storybook.js.org/blog/storybook-mcp-for-react/>
- Cloudscape AI tools support：<https://cloudscape.design/get-started/for-developers/ai-tools-support/>
- W3C Design Tokens (DTCG)：<https://tr.designtokens.org/format/>
- Awesome Design Tokens：<https://github.com/sturobson/Awesome-Design-Tokens>
