# 资料源补齐计划 v2（2026-11-16）

> v1（11-15）只给了三本付费书。这一版按「先免费、再付费、最后才印本扫描」重排，
> 并回答一个方法论问题：**能不能把文献压成向量库来用**（§7）。
> 书目信息里标「待核」的，是文件里没有、我也没有可靠出处的字段；**不编**。
> 补进来不等于能用——每本书仍要过 `absorption.md` 的五问、`study-protocol.md` 的读者/写手分工（§8）。

## 0. 结论

| 动作 | 对象 | 数量 | 成本 |
| --- | --- | --- | --- |
| **立刻下载** | Smashing 四本：Design Systems / Form Design Patterns / Touch Design for Mobile Interfaces / Image Optimization | 4（+1 备选） | **0 元**，HEAD 实测可直下，共 ≈131 MB |
| **登记本地已有** | Every Layout、Inclusive Components | 2 | 0 元，只花抽取时间 |
| **公开免费** | Wilke《Fundamentals of Data Visualization》、Grigorik《HPBN》 | 2 | 0 元 |
| **买电子版** | Johnson / Schwabish / Rosenfeld 等《Information Architecture》4e | 3 | ≈¥400–700 |
| **印本（先不买）** | 《The Illusion of Life》、Tufte、Bringhurst | 3 | 书价 + 扫描工时（2–3 倍入库成本） |
| **不买** | Laws of UX / Universal Principles / 100 Things / Krug / CSS 权威指南 | — | — |

一句话：**这一轮真要花钱的只有 3 本；能立刻补的是 5 本免费书 + 2 本已在本地没登记。**

## 1. 缺口：先按域量，再按模块看

### 1.1 模块层（v1 的数字，未变）

| 模块 | 原子 | 来源数 | 最大单一来源 | 判断 |
| --- | --- | --- | --- | --- |
| copy | 103 | 23 | gds-style-guide 12% | 过剩 |
| ui | 142 | 15 | refactoring-ui 29% | 健康 |
| a11y | 87 | 7 | wai-aria-apg 31% | 健康 |
| ux | 88 | 7 | fluent2 26%（规范） | 书源偏少 |
| dataviz | 31 | **2** | storytelling-with-data 90% | 最薄 |
| system | 19 | 3 | atomic-design 84% | 薄 |
| motion | 19 | **2** | designing-interface-animation 84% | 薄 |

### 1.2 域层（这一版新量，暴露出一个 v1 漏掉的洞）

| 域 | 原子 | 来源数 | 最大单一来源 | 判断 |
| --- | --- | --- | --- | --- |
| icon | 18 | **2** | **the-icon-handbook 89%** | **全库最薄，v1 漏了** |
| depth | 7 | 3 | refactoring-ui 71% | 薄 |
| layout | 16 | 6 | refactoring-ui 63% | 薄 |
| dataviz | 31 | 2 | 90% | 最薄（已知） |
| system | 19 | 3 | 84% | 薄（已知） |
| motion | 19 | 2 | 84% | 薄（已知） |
| typography | 50 | 4 | clreq 44% | 可接受（clreq 是规范） |
| color | 32 | 10 | 41% | 健康 |
| space | 19 | 7 | 37% | 健康 |

**`icon` 比 motion 还糟（89% vs 84%），但模块表上看不出来**——它藏在 `ui` 里，而 `ui` 整体 29% 很健康。
这就是「按模块看会漏」的例子：模块是能力域，缺料发生在子域。
但 icon **不该买书**：图标判据在 Apple HIG（SF Symbols）、Material Symbols、Fluent 2 的图标页里，全在本地 → 归「榨本地」。

**结论：补料按域排。真要买书的是 dataviz / system / motion / layout；icon / depth 走本地。**

## 2. 免费就能拿到的（这一版的主体）

### 2.1 Smashing 现在整站免费（实测，不是听说）

2026-11-16 抓取 `smashingmagazine.com/ebooks`：**每个条目都显示 “Free! Get the eBook”，PDF/ePUB/Kindle 直链、无需登录**。
四个链接做了 HEAD 实测，都是 200 + `application/pdf`：

| 书 | PDF 实测 | 页数 | 年份 | 补哪个域 | 为什么是它 |
| --- | --- | --- | --- | --- | --- |
| **Design Systems**（Alla Kholmatova） | 40.3 MB | 288 | 2017 | `system`（84% 单一） | 感知模式 / 共享语言 / 治理参数，正好是 Atomic Design 不谈的三块 |
| **Form Design Patterns**（Adam Silver） | 6.3 MB | 384 | 2018 | `component` 表单 + `a11y` | 10 章 = 10 个真实表单，含校验、错误、上传、长表单；比泛论可引 |
| **Touch Design for Mobile Interfaces**（Steven Hoober） | 36.5 MB | 待核 | 待核 | `component` 目标尺寸 / 触屏 | 作者是触屏研究的一手来源，专治「44px 是不是标准」这类通说（§6） |
| **Image Optimization**（Addy Osmani） | 48.3 MB | 待核 | 待核 | `perf-security`（开张） | 图片是性能事故第一现场；有具体阈值与取舍，不只是原理 |
| 备选 **Maturing Design Systems**（Ben Callahan） | — | 309 | 待核 | `system` 治理/组织面 | 讲「系统为什么会烂」，补 Kholmatova 缺的组织维度 |

> 说明：`Head` 只证明**链接当时可用**，不证明促销永久。许可仍是 Smashing 版权——**能读、能引、不能转售/再分发**。
> 本库本来就不随包发书（`NOTICE` 只列路径），所以不影响发布。

**为什么这四本排在上一版三本之前**：

1. 都是**带固定页码的 PDF** → `loc` 直接可用，不用走 EPUB 章节锚点；
2. 都是**网页体裁** → 不用从印刷/科研往 Web 转译（Wilke 的坑就在这）；
3. 一本直接开一个洞：`system`、表单（`component`+`a11y`）、`perf-security` 开张。

### 2.2 已在本地、只是没登记（0 元）

| 源 | 本地位置 | 补哪个域 | 登记要做什么 |
| --- | --- | --- | --- |
| **Every Layout**（Pickering & Bell） | `sources/patterns/every-layout` | `layout`（16 条，63% 单一） | 确认可引范围 → 抽文本 → `modules/sources.json` 加一行 |
| **Inclusive Components**（Pickering） | `sources/patterns/inclusive-components` | `a11y` / `component` | 同上；另注意不要与已登记的 `inclusive-design-patterns`（书）混为一谈 |

### 2.3 公开免费的书锚

- **Wilke《Fundamentals of Data Visualization》**（O'Reilly 2019，全文 CC BY-NC-ND）：`dataviz` 第二来源。
- **Grigorik《High Performance Browser Networking》**（O'Reilly 2013，[hpbn.co](https://hpbn.co)）：网络机制层，只引「为什么慢」，不引数字（写在 HTTP/2 普及前）。

## 3. 真要花钱的三本

### 3.1 Designing with the Mind in Mind — Jeff Johnson（Morgan Kaufmann，3rd ed. 2021，ISBN 待核）

- **补什么洞**：`ux` 88 条里 26% 是 Fluent 2（平台惯例，说「应该这样」），书源（About Face / DSI / Designing Interfaces）说「业界这样做」。
  这本说「因为人的视觉与注意是这样工作的」——是**机制层**，也是 `a11y` 对比度/动效/阅读宽度的认知依据（不只是「WCAG 要求 4.5:1」）。
- **可引性（高）**：每章末尾有准则小结，可直接对应原子；`loc` 落到「章 + 准则序号」，不怕换版。
- **坑**：①认知心理学部分具体数字后来有修正，**只引准则、不引实验数字与年限**；②界面例子年代较早，写成判据而不是照着抄。
- **获取**：Elsevier / Amazon 电子版。**要 PDF 而非 Kindle**（Kindle 的「位置」不能当页）。

### 3.2 Better Data Visualizations — Jonathan Schwabish（Columbia University Press，2021，页数待核）

- **补什么洞**：Wilke 讲「图为什么会错」（原理），这本讲「什么时候用哪种图」（决策树 + 大量前后对比）。
  两个加起来，`dataviz` 才有「原理 + 选型」两层，而不是一本书的两个侧面。
- **为什么权威**：大学出版社；作者是 Urban Institute 高级研究员、长期做联邦数据可视化培训，书是「研究者怎么选图」的标准读物之一。
- **可引性（中高）**：按图型分章（比较 / 时间 / 分布 / 关系 / 地理 / 不确定），每章给适用条件与禁忌；`loc` 用「章 + 图型」。
- **坑**：例子偏出版物与政策报告，交互图表少；转 Web 时**只能写书里说了的**。
- **获取**：Columbia UP 电子版（站点对爬虫 403，正常浏览器可买）。

### 3.3 Information Architecture（4th ed.）— Rosenfeld / Morville / Arango（O'Reilly 2015）

- **补什么洞**：`ux` 缺「用户为什么找不到」的判据——信息气味、导航层级、检索与浏览的取舍。这本是 IA 的教科书（「北极熊书」第 4 版）。
- **可引性（中高）**：概念章 + 方法章结构清楚；`loc` 落到章节 + 小节。
- **坑**：写于 2015，举例的站点已死；**只引结构性判断，不引工具与站点**。
- **获取**：O'Reilly。注意：O'Reilly 现在以订阅为主，**订阅阅读拿不到固定页码**（§4）——要么买断电子版，要么接受「章 + 小节」粒度的 `loc`。

## 4. 「批量买更便宜」——便宜不在书价，在工时

- **订阅制（O'Reilly/Safari、Perlego 等）单价最低，但对本库最贵**：`loc` 绝大多数是页码，
  订阅阅读器不给固定分页，等于把 489 条里大部分出处降级成「某章」——**闸门验不了，人也对不了**。
- **A Book Apart 官网已明说不做了**（`abookapart.com/products/animation-at-work` 上原话 “A Book Apart no longer sells or distributes books”）。
  所以 Marcotte、Nabors 这类只能二手纸书 → 又回到扫描成本。
- **Smashing 现在免费** → 最大一笔省在这里，是 0 元，不是 8 折。
- 真正的成本是**入库工时**：一本 400 页 PDF 走 抽取 → 笔记 → 写原子 → 过闸门，按现有产量约 1–2 天/本；
  扫描件再加 render + OCR + 逐页目验，**2–3 倍**。
- 所以：**买一堆读不完，比只买三本更贵。** 批量的正确用法是「一次把免费的全拿」，不是「一次多买几本」。

## 5. 不买 / 缓

| 对象 | 理由 |
| --- | --- |
| Yablonski《Laws of UX》 | 二手汇编（Fitts / Hick / Miller / Von Restorff）。引它等于引二手，而且「定律」被泛化得最厉害（§6） |
| Lidwell 等《Universal Principles of Design》 | 125 条压成两页一条，部分条目无出处、属设计民俗。当索引可以，逐字引会踩「引文撑不住断言」 |
| Weinschenk《100 Things…》 | 流行但证据强弱混杂，与 3.1 功能重叠而严谨度更低 |
| Krug《Don't Make Me Think》 | 经典，规则少、偏倡导；「自明性」已被 About Face 与 Designing Interfaces 覆盖 |
| Meyer & Weyl《CSS: The Definitive Guide》 | 参考手册，不含「该怎么设计」；本库不收实现细节 |
| NN/g 文章 | 适合发现观点，条款分散、部分付费墙；当**线索**可以，当登记来源不行 |
| 《The Illusion of Life》（Thomas & Johnston） | 动画 12 原则的源头，`motion` 缺的「原理锚」——**但只有印本，575 页待核，扫描+OCR 成本最高**。先榨 HIG，等 `motion` 真缺原理层再进 |
| Tufte（2nd ed. 2001） | 是「论」不是规则表；data-ink 被后世过度套用。只做第二证据，不做规则发生器 |
| Bringhurst《The Elements of Typographic Style》（4th ed. 2012） | 印刷权威，网络体裁要转译，容易引成「印刷规矩」；`typography` 已 50 条 |

另：**`designing-interfaces` 有第 3 版，但不换**——本库 24 条原子全按第 2 版（2011）页码核对过，换版等于让这 24 条 `loc` 失效。

## 6. 写的时候要挡的通说

| 通说 | 实际 |
| --- | --- |
| 「菜单不超过 7 项（7±2）」 | Miller 讲的是绝对判断与即时记忆容量，不是菜单项数；Cowan 后来的估计是 4±1。当设计规则属误用 |
| 「三次点击原则」 | 没有出处；NN/g 有专文辟过。真正影响成败的是信息气味，不是点击数 |
| 「首屏之上（above the fold）」 | 报纸隐喻；网页上没有对应证据 |
| 「8% 的男性色盲」 | 数量级大致对（北欧血统男性约 8%），但「色盲=红绿不分」是错的；引 WCAG 1.4.1 更稳 |
| 「对比度 4.5:1 就可读」 | 4.5:1 是**下限**，不是可读性保证；大字号 3:1 的「大」有 WCAG 定义（18pt / 14pt 粗体） |
| 「Fitts 定律说明按钮要大」 | 触屏还有精度与遮挡因素；引 APG / WCAG 2.5.8（24×24）更硬 |
| 「44×44 是 WCAG 要求的触控目标」 | **混了两条**：WCAG 2.2 的 2.5.8 是 24×24（AA），44×44 是 2.5.5（AAA）；44×44 pt 是 **Apple HIG** 的建议。三条各有出处，别合成一条 |

## 7. 把文献压成向量库：能不能用在这里

### 7.1 那个实践其实有三件事，别混着说

| 做法 | 做什么 | 产物 | 能给 `loc` 吗 | 适合本库吗 |
| --- | --- | --- | --- | --- |
| **RAG / 向量检索** | 分块 → 嵌入 → 近邻召回 → 片段塞进上下文 | 一堆相似片段 | **不能**（向量存语义不存地址） | 只能当召回层 |
| **蒸馏 / 微调** | 把语料蒸进权重 | 一个模型 | 不能 | 不能：输出不可追溯，与「逐字引文」直接冲突 |
| **结构化抽取**（知识图谱） | 抽成实体/关系/断言 | 三元组 | 能（若保留出处字段） | **这就是本库在做的事**，只是人工核 |

### 7.2 为什么不能当事实层（对着现有闸门说）

1. **不可复现**：近似最近邻 + 分块边界，同一查询两次可能给不同结果。本库闸门是**字节级** `--check`（表 66 文件 / 包 642 文件），检索结果进不了确定性产物。
2. **分块销毁地址**：489 条原子每条要 `loc` 指到页/节。已经抽了 6,820 页、写了 2,242 条笔记，**全部意义就是能指回原文**；向量把页边界扔了。
3. **相似 ≠ 权威**：一篇转述博客和原著在向量空间里挨着，甚至更近（博客用词更贴查询）。系统会**优先召回二手**——正是 CHARTER 禁的。
4. **冲突被抹平**：33 条 `conflicts:` 是「两处原文对同一件事说法不同」。在向量空间里它们在同一个邻域，差异被平均掉；而冲突是这个库最有价值的部分。
5. **复核不可行**：人工复核（现在 0/489）的动作是「打开书第 N 页对引文」。向量没有第 N 页。

### 7.3 它能用的位置：召回，不是事实

- 现状不是「不能检索」：`extracts/*/pages.jsonl` 一行一页、带 `page` 与 `text`，`grep` 已经能给出 slug + 页码。
  缺的是**排序**、**多词打分**、**中文切词**——这三件正好是 BM25 的活。
- 建议 `tools/find-pages.mjs`（零依赖，约 150 行）：输入一句候选断言 → 输出 top-5 `{slug, page, 命中原句, 前后 120 字}`。
  规模：9.16M 字符 / 6,820 页，内存索引几十 MB，建索引秒级，查询毫秒级。
- **向量只做 rerank**：BM25 召回后再用本地小模型重排；产物进 `.exp/`（已 gitignore），**不进包**。
  硬约束：`core-purity` 规定 `core/**` 只许 `node:` 内置（fs/path/url/crypto/os），任何嵌入库只能待在 `tools/`。
- 为什么向量不能做主召回：我们要找的是**「含这句原文的页」**，字面匹配更准；向量的强项（同义改写）恰好是最危险的召回方向。

### 7.4 其实我们已经在做「压缩成库」，压缩键不是向量

| 层 | 单元 | 规模 | 压缩比 | 可复核 |
| --- | --- | --- | --- | --- |
| 原文 | 页 | 6,820 页 / 9.16M 字符 | — | — |
| 笔记 | 「这页有规范句」 | 2,242 条（117 个文件） | ≈3 页/条 | 目验 |
| **原子** | **断言 + 页码 + 原句** | **489 条** | **≈14 页/条（4.6 条笔记→1 条原子）** | **闸门 + 人** |
| 表 | 分区表 / 模块导览 | 66 张 + 7 个导览 | 运行时按开关裁剪 | 自动 |

一句话：**这个库的「向量」是 `(ref, loc, 原句)` 三元组；丢了 `loc`，压缩出来的就只是传言。**

### 7.5 什么情况下才值得上向量

- 要做「读者问答」（从库里查答案）：对象是 489 条原子，规模太小，BM25 就够。
- 要做**跨语言找对应条款**（中英对照、CLDR 与中文排版需求对读）：向量才有边际价值。
- 结论：**等原子过千或要做跨语言，再谈**。现在上向量是给一个 9 MB 的语料配一套需要 GPU 记忆的基础设施。

## 8. 补一本书的成本（会被闸门点名的位置）

1. `sources/books/<书名>/` 放原件 + `INFO.md`（书目、许可、本地文件、能否直连）。
   `sources/README.md` 说新资源要登记 `CATALOG.md`——**该文件不存在**，登记表实际是 `modules/sources.json`。
2. 抽文本：`tools/pdf-extract.mjs`（有文本层）/ `epub-extract.mjs` / `text-to-pages.mjs` → `extracts/<slug>/pages.jsonl`；
   扫描件走 `render-pages.mjs` → `ocr-pages.ps1` → `ocr-merge.mjs`（OCR 只当检索索引，引文要目验）。
3. 读手子代理按 `study-protocol.md` 产出 `extracts/<slug>/notes/*.jsonl`；写手只读候选表，**回完即弃**。
4. `modules/sources.json` 加一行（`title` / `tier` / `scope`），`docs/sources-map.md` 加一行。
5. 原子写好后**分区自动多一个**（分区 = 主来源 `ref`）：`tables/` 多一张表、技能目录多一行，`build-tables --check` 会要求同步。
6. `selfcheck` 会点名：README 的「35 个登记来源 / 23 本有逐页文本 / 6,797 页 / 2,242 条笔记」，以及模块/分区条数表。
   **每加一本，这几个数字都要同步改**——v2 加 4 本免费书就会全变。
7. 许可：书**不进包**，`NOTICE` 只列仓库路径并注明「不随包分发」；`license-check` 管边界。

## 9. 建议顺序

1. **榨本地**（0 成本，今天可开工）：Apple HIG 的 motion / materials / icon 页 → `motion` / `depth` / `icon`；Fluent 2 的 elevation / 状态同理。
   HIG 173 页现在只贡献 7 条，是全库最大的「已付费未开采」。
2. **拉免费书**（0 成本，131 MB）：四本 Smashing 落 `sources/books/`，先抽 PDF 文本，确认页码落点。
3. **登记本地两个 patterns**：Every Layout、Inclusive Components。
4. **免费标准开张**：CLDR / UAX #9 / BCP 47 / W3C i18n（`i18n`）；OWASP + CWV（`perf-security`）。
5. **买三本**：Johnson / Schwabish / IA 4e。可与 2–4 并行，另一条读者/写手链跑。

## 10. 需要拍板

> **2026-11-16 状态**：书已经到手——五本 Smashing 直连下载、九本付费书由用户提供，逐个核过 sha256；
> 每本都有 `sources/books/<书名>/INFO.md`。**未登记、未抽取、未开卷**（用户要求「先存不读」）。
> 记录见 `STATE.md` §20。下面的「买不买」已经不是问题，剩下的是**先登记哪几本、按什么顺序入库**。

- **免费的四本要不要现在下**：我可以直下 PDF 放 `sources/books/`（已实测可用），但这会把 README 的「35 个登记来源 / 23 本有逐页文本」等数字全改一遍——**要不要一次改到位**。
- **付费三本买哪几本**：我建议三本都买（¥400–700）；只买两本时优先 3.1 + 3.2。
- **能不能拿到 PDF 而不是订阅/纸书**：拿不到的话，IA 4e 的 `loc` 只能到「章 + 小节」。
- **要不要我先把 `tools/find-pages.mjs` 写掉**（零依赖 BM25，不动 `core/`）：它能让后续每本书的抽取都少靠人翻。

## 11. 九本付费书的书目与入库注意（2026-11-16 记录，原件已删）

九本由用户提供，但**附件原件带 `z-library.sk / 1lib.sk / z-lib.sk` 文件名标识**，且"干净名"那份与它 SHA-256 完全相同
（只是改名，不是另一份文件）。因此**均已从 `sources/books/` 删除**，本表只留下书目知识与入库要点，
等合法副本到位再重建 `INFO.md`。

| 书 | ISBN | 格式 / 文本层 | 入库要点（坑） |
| --- | --- | --- | --- |
| Designing with the Mind in Mind（3rd ed.，2021）| 978-0-12-818203-1 | EPUB，可检索 | **无固定页码**，`loc` 用「章 + 准则序号」并写明版次（2nd 与 3rd 编号不同）；只引准则，不引实验数字 |
| Information Architecture 4e（2015）| 978-1-4919-1168-6 | PDF，待核（可能扫描）| 举例站点多已消失，只引结构性判断；可产出：导航深度、标签用词、检索与筛选分工 |
| The Illusion of Life（1995 Disney ed.）| 978-0-7868-6070-8 | PDF，待核（很可能扫描）| 十二原则是**作者的归纳**，不是物理定律；手绘动画要克制转译，只取时序与重量 |
| Elements of Typographic Style 4e（2012）| 978-0-88179-212-6 | PDF，待核 | 印刷体裁，绝对尺寸/小型大写不可直接搬；最有价值的是它的"判据化写法" |
| Web Form Design（2008）| 978-1-933820-24-8 | PDF，待核 | 无移动端原生控件/自动填充/现代校验 API，只取"人的填写行为"那层 |
| Visual Display of Quantitative Information 2e（2001）| 978-0-9613921-4-7 | PDF，待核 | **data-ink 被过度套用**，引用必须带"它服务于什么"，否则会与 `a11y` 冲突；是"论"，`loc` 用章 + 小节 |
| Responsive Web Design 2e（2014）| 978-1-952616-50-1 | PDF，待核 | 术语原出处；技术已过时（无 `srcset`/容器查询），只引原则不引代码 |
| Animation at Work（2017）| 978-1-937557-59-1 | PDF，待核 | 80 页、条目密度低，预计 6–10 条；只引行为与判据，不引 API 名 |
| Better Data Visualizations（2021）| 978-0-231-19311-5 | PDF，待核 | 与 Wilke 分工（选型 vs 原理）；与 `storytelling-with-data` 重叠大，入库要主动找冲突否则是堆量 |

**教训（写下来）**：判断"是不是同一份文件"只能比哈希，不能看文件名。我当时按"干净名"挑选，等于什么都没筛。
