# 文案域原子审计（atlas/copy/，59 条）

审计对象：`atlas/copy/` 全部 59 条（DS 13 / VOICE 19 / GOVUK 8 / HIG 7 / SOC 6 / FORM 3 / IDP 3）。
判定口径：只查 frontmatter 自洽（`source_tier`/`stance`/`relation`/`confidence`/`review`/`context`/`conflicts`）与「引文 → 断言/标题」的情态；措辞差异、同义改写不算问题。
依据：`docs/architecture/one-furnace.md` §2 关键约定 3/5/6，`tools/lint-atlas.mjs`，`tools/build-atlas.mjs`。
机检基线：`node tools/lint-atlas.mjs` 在 copy 域 **0 error、0 warning**——下面 11 条全部落在机器闸门之外。

## 1. 结论

- 审 59 条：**字段/条目不自洽 6 条**（DS-04、DS-05、DS-11、VOICE-15、VOICE-17、VOICE-18），**情态升级 4 条**（GOVUK-01、GOVUK-03、HIG-01、VOICE-19），**英文硬套 2 条**（VOICE-17、VOICE-18），**假实证 1 条**（DS-04）；各项有重叠，共涉 11 条。
- 另有 **2 对本该记 `conflicts:` 却互不引用**：DS-05 ↔ HIG-05（对「省略主语」给出相反指令）、VOICE-05 ↔ GOVUK-06/07（道歉与删「抱歉」相反），都是逐字相反，不是措辞差异。
- `relation: adaptation` 全库只有 DS-10–13 四条，4/4 带 `adaptation_note` + `confidence: low`，形式上合规；但这四个字段和 `证据与边界` 都**不被 build-atlas 编译**，packs 里只剩 title/summary/severity。

## 2. 问题表

| ID | 问题类型 | 证据 | 建议改法 |
| --- | --- | --- | --- |
| [DS-04](../../atlas/copy/DS-04.md) | 假实证 + relation 不自洽 | 断言：「用形容词或赞美词代替事实——「优雅、强大、流畅、极致、领先、值得信赖」——即算毛病」，`relation: paraphrase`；同文件边界却写：「源项目的词表是英文的（rich、profound、breathtaking 等），本条只搬「形容词代替事实」这个判据，**不搬词表**」。同一套「英文词表→中文词表」的手法在 DS-12 标的是 adaptation + low。 | `relation: adaptation` + `adaptation_note`；「极致」与 DS-12 去重，或整条并入 DS-12。 |
| [DS-05](../../atlas/copy/DS-05.md) | 断言与边界互斥 + 缺 conflicts | 断言：「用被动句或**省略主语**，把「谁做了什么」藏起来，即算毛病」；同文件边界：「本库按弱信号处理：**单独出现不判**」。HIG-05 边界反向：「中文比英文更常**省略主语，省略是加分项**」。 | 断言加「多处同段出现才判」；两侧互记 `conflicts:`。 |
| [DS-11](../../atlas/copy/DS-11.md) | 来源闸门（wheel 支撑正向要求） | 断言/修复要求「标题**应报出**页面或时间段」，而 evidence 只有 unslop 的禁令 `No greeting headlines like「Welcome back, Damir! 👋」`；wheel 只能支撑约束，不能支撑这种正向规定。 | 删正向要求，或标「我们的判断」；constraint 只留「不写问候式标题」。 |
| [VOICE-15](../../atlas/copy/VOICE-15.md) | relation 不自洽 | `relation: quote`，但断言裁的是中文「我的 X」；边界自述：「原书举的是英文 My X 的例子……本条按原书的理由判，不看惯例」。 | `relation: adaptation` + note（说明是理由迁移，不是同语言事实）。 |
| [VOICE-17](../../atlas/copy/VOICE-17.md) | 英文硬套 | 断言「文字不超过 **50 字符宽**、少于四行」与整段边界都不带「英文」，只有 summary 写了英文；同族 VOICE-16 的断言与边界都写明英文。两条互记 `conflicts`，语种却只声明了一条。 | 断言与边界补「英文」，加 `context: en`（与 DS-08/09 一致）。 |
| [VOICE-18](../../atlas/copy/VOICE-18.md) | 英文硬套 + relation 不自洽 | 断言「按钮文字压到**一到两个词**」，summary「一两个词的按钮被点得更多」也无「英文」；边界「中文的「词」与英文不同，按「一个动作短语」折算」已是改编，`relation` 仍为 quote。 | 断言/summary 补「英文」；`relation: adaptation` + note；加 `context: en`。 |
| [GOVUK-01](../../atlas/copy/GOVUK-01.md) | 情态升级 | 引文 `Error messages should directly include language from the question or fieldset label` → 断言「页面顶部的错误汇总**必须**与字段旁的句子**逐字相同**」。should 变必须，且「逐字相同」超出引文；`stance` 仍是 suggestion。 | 恢复 should：「汇总与字段旁用同一句」；「逐字相同」另找依据或删。 |
| [GOVUK-03](../../atlas/copy/GOVUK-03.md) | 情态升级 | 引文 `General errors are not helpful to everyone.` 是描述，断言写成「错误信息**必须**对应一种具体的出错状态」；suggestion 条目里出现 constraint 语言。 | 改「错误信息要具体到出错状态；万能句不算错误信息」。 |
| [HIG-01](../../atlas/copy/HIG-01.md) | 情态升级 + 加宽 | 引文 `it's almost always best to use a verb` → 断言「按钮、链接、**菜单项**的文字**应当**是一个动词」：丢了「几乎总是」，范围从 buttons and links 扩到菜单项；同文件「为什么」段自己还留着「几乎总是」。 | 断言改「几乎总是用动词最好」，删「菜单项」。 |
| [VOICE-19](../../atlas/copy/VOICE-19.md) | 情态升级 | 引文 `The Oxford Guide to Plain English **recommends** 15-20 words per sentence` → 断言「英文句子**控制在** 15–20 个词」；边界又自认「没说是上限还是目标区间」。 | 改「按 15–20 词为目标区间」，别写成上限。 |
| [VOICE-05](../../atlas/copy/VOICE-05.md) | 缺 conflicts | 断言「真诚**道歉**加一条快速补救路径」；GOVUK-06 断言「不靠客套缓和」+ 修复「删掉「抱歉」「请」」，GOVUK-07 直接禁 `sorry`。同一个支付失败页拿到两份相反指令，两条都未记 `conflicts`。 | 两侧加 `conflicts:`；VOICE-05 注明它管用户可见的故障通知，不进入字段级错误模板。 |

## 3. DS-10–13 专项：adaptation_note 够不够让读者判断「这是推断」

**形式上是本域最好的一处**：4/4 都写清了「英文原规则 + 中文对照 + 未经语料验证」——DS-10「由英文「serves as / boasts / features 替掉 is、has」推出中文「打造/赋能/助力/焕新」，中文表述未经语料验证」；DS-11 同式；DS-12 还自认「中文里哪些词算夸饰也没有公认名单」；DS-13 点明「中文用全角「！」，语气强度与英文不同」。作为文件读，能判断这是推断。

**但它做不到的事有三件**：

1. **编译后归零**。`compilePack` 只搬 title/summary/severity，`confidence`、`relation`、`adaptation_note`、`证据与边界` 一个都不进包。包里 DS-13 那一行是「**[P1] 中文界面文案不用感叹号**」——读者拿不到「未经语料验证」，而它恰是 low confidence。
2. **DS-13 的边界在拆自己的断言**。断言禁全部「！」「！！」，边界却说「连用「！！」才是明显的 AI 味」——扫描规则的宽度超过它自己的证据，annotate 补不回来（`atlas/copy/DS-13.md`）。
3. **四条全是 `severity: P1` + `detect: scanner`**，即「未经语料验证的推断」被登记成可脚本化的硬门槛；`review: unreviewed` 只在稳定化时起作用，拦不住编译。DS-11 的推导是例句直译（`Welcome back` → 「欢迎回来」），是 adaptation 里最弱的一种，却是 P1 + scanner。

**建议**：把不确定性搬进会编译的字段——DS-10–13 先降到 P2 + `detect: judgment`，或在 title/summary 里带「推断」；并让 build-atlas 输出 `confidence`。另：DS-10 的「打造 ↔ serves as」是词义类比，note 应写明「这不是同一条规则的中文版，是借用其判据」。

## 4. 最该删的一条：DS-04

1. 全库唯一把「英文词表 → 中文词表」写成 `relation: paraphrase` 的条目，读者看到的是「转述」，实际是推断——正是本域最危险的那类失真（见 DS-12 的对照：同样的手法，如实标了 adaptation + low）。
2. 断言里的中文词表与 DS-12 重叠（「极致」两处都在），保留它等于给同一个未经语料验证的推断发两张 P1 通行证——DS-12 至少自认 low，DS-04 连 `confidence` 都没有——并且两条 scanner 规则会重复命中同一批文案。
3. 删掉不损失覆盖：DS-12 已覆盖「夸饰词替代功能说明」，DS-04 剩下的「形容词代替事实」判据可由 DS-12 的边界承接。

若不愿删，最低成本是降级：`relation: adaptation` + `confidence: low` + 一条 `adaptation_note`，severity 降 P2。**次优先不是删而是补**：DS-05 与 HIG-05 对「省略主语」给出相反指令，是本次唯一会直接产出互相矛盾文案的一对，必须先记 `conflicts:`。

---
审计时间 2026-11-13；只读审计，未改动 `atlas/`、`packs/`、`tools/` 中的任何文件。

## 5. 落地记录（2026-11-13）

本节由执行方补记，审计正文未改。

| 项 | 落地做法 |
| --- | --- |
| DS-04 | **撤下**（文件删除，理由收进 `atlas/_inbox/REJECTED-DS.md`）；按 §4 的第 1、3 条：relation 实为推断、与 DS-12 重复 |
| DS-05 | 断言加「在同一段里多处出现…单独出现不判」，与自述边界一致；记 `conflicts: HIG-05` |
| HIG-05 | 记 `conflicts: DS-05`（省略主语的相反指令） |
| VOICE-05 / GOVUK-06 / GOVUK-07 | 三侧互记 `conflicts:`，写明情境：用户可见故障通知 vs 字段级错误模板 |
| DS-10–13 | `P1 → P2`、`scanner → judgment`，补 `confidence: low` + `adaptation_note`；DS-11 删掉断言里的正向要求；DS-13 边界改成不自拆 |
| VOICE-15 | `relation: quote → adaptation` + `adaptation_note` |
| VOICE-17 / VOICE-18 | 断言补「英文」、加 `context: en`；VOICE-18 另改 `relation: adaptation` + note |
| GOVUK-01 / GOVUK-03 / HIG-01 / VOICE-19 | 情态降回原强度（必须→用同一句；必须→要；应当→几乎总是；控制在→目标区间） |
| §3 第 1 条（编译后归零） | `tools/build-atlas.mjs` 的 `compilePack` 现在会把 `confidence: low` 标进 pack：`〔推断·low confidence，证据见规则文件〕` |

**一处先前的误记**：§1 与 §3 说「DS-10–13 四条带 `adaptation_note` + `confidence: low`」，当时这两组字段在全库 **0 条**使用。本条记录前已补上，所以现在为真；但审计当时是照着「应该有」写的，不是照着「实际有」写的——这类把预期当现状的写法，比对错更危险。
