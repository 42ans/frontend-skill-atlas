# 来源地图（Source Map）

> 规则：**建议**只能来自人类专业书 / 官方规范；**约束**可来自规范与轮子。
> 每条出处必须能落到页/章。状态：`local` 本地可查 · `blocked` 网络不可达 · `gap` 缺失 · `deferred` 暂缓。

## 一、书（建议层主来源）

| 书 | 本地 | 页数 | 负责的域 | 章节定位（书内页码） |
| --- | --- | --- | --- | --- |
| Refactoring UI | `extracts/refactoring-ui` | 252 | 层级、间距、排版、颜色、深度、图片、收尾 | 起手 7 · 层级 35 · 布局间距 65 · 文字 101 · 颜色 137 · 深度 171 · 图片 199 · 收尾 219 · 进阶 249 |
| Designing Interfaces（2nd ed., 2011） | `extracts/designing-interfaces` | 577 | 模式词典：导航、页面布局、列表、操作、图表、表单、移动、视觉风格 | 用户行为 1 · 信息架构 25 · 导航 77 · 页面布局 131 · 列表 197 · 操作 239 · 复杂数据 281 · 表单 341 · 社交 400 · 移动 441 · 视觉风格 479 |
| About Face 4 | `extracts/about-face-4` | 722 | 目标导向、人物角色、交互原则、流与错误、平台控件 | Part I 目标导向 · Part II 用户 · Part III 交互细节 249+ · Part IV 平台 433+ |
| Inclusive Design Patterns | `extracts/inclusive-design-patterns` | 313 | 语义优先、导航、菜单、列表、过滤、表单、测试驱动 | 引言 8 · 文档 20 · 段落 46 · 博客 70 · 评估 108 · 导航 124 · 菜单按钮 154 · 原型 180 · 列表 190 · 过滤 224 · 注册表单 260 · 测试驱动 290 |
| Atomic Design | `sources/books/Atomic-Design/docs` | 约 130 | 组件分层、设计系统治理 | 已通过 jsDelivr 取得第 1–5 章 Markdown 全文 |
| Conversational Design（2018） | `extracts/conversational-design` | 137 | 语域、对话式语气、什么时候不该像人说话 | Erika Hall，A Book Apart；`--no-render` 只取文本 |
| Strategic Writing for UX（2019） | `extracts/strategic-writing-for-ux` | 192 | voice & tone 体系、界面文字模式、可衡量性 | Torrey Podmajersky，O'Reilly |
| Writing Is Designing（2020） | `extracts/writing-is-designing` | 243 | 把文字当设计材料、无障碍、协作流程 | Metts & Welfle，Rosenfeld Media |
| Content Design（2017, EPUB） | `extracts/content-design` | 约 130k 字符 / 3 个 spine 文件 | 内容设计、用户需求导向、GOV.UK 血统 | Sarah Richards。**源文件名误写成 "Halvorson, KristinaRichards, Sarah"——EPUB 内 `dc:creator` 只有 Sarah Richards** |

### 2026-11-26 新入库的十四本（用户提供 9 + Smashing 免费 5）

| 书 | 本地 | 页数 | 负责的域 | 定位与坑 |
| --- | --- | --- | --- | --- |
| The Illusion of Life（Thomas & Johnston，1981 / Disney 版 1995） | `extracts/the-illusion-of-life` | 584 | `motion`：十二原则的原理锚 | PDF = 书页 + 4。十二原则是**作者的归纳**，不是物理定律；手绘语境要克制转译。已出 9 条笔记（`notes/principle-of-animation.jsonl`），全部逐字命中：预备动作、直线补间、次要动作从属、根先动末端跟随、成对元素别镜像、看不懂的动效没有吸引力、避免同帧全静止、预备要可读、动行为而非动图形 |
| The Elements of Typographic Style（4e, 2012） | `extracts/the-elements-of-typographic-style` | 386 | `typography`：拉丁排版的度量与细节 | PDF = 书页。印刷体裁，绝对尺寸/小型大写不可直接搬。**实际是第 3 版**（元数据 `v3.0`、正文有 Afterword to the Third Edition），文本层是 **OCR**。已出 18 条笔记（`notes/typographic-elements.jsonl`），18/18 逐字命中 OCR 原文；章起点（读首行）：The Grand Design 17 · Rhythm & Proportion 25 · Harmony & Counterpoint 45 · Structural Forms & Devices 61 · Analphabetic Symbols 75 · Choosing & Combining Type 93 · Historical Interlude 119 · Shaping the Page 143 · The State of the Art 179 · Grooming the Font 198 · Prowling the Specimen Books 209 · 附录 B–E 301/321/333/346 · Afterword 365。纯字体样本与字形表页（50–51、255、273、287–300）OCR 有整段乱码，只引正文 |
| Information Architecture（4e, 2015） | `extracts/information-architecture` | 485 | `ux`：组织、标签、导航、检索 | PDF = 书页 + 22（前置页极多）。举例站点多已消失，只引结构性判断。已出 21 条笔记（`notes/ia-structure.jsonl`），其中 **19 条已成原子**（`IA4-01/02/03/04/05/06/08/10/11/12/13/14/15/16/17/19/20/21/22`，分布在 `layout` / `copy` / `component` 三个域） |
| Web Form Design（2008） | `extracts/web-form-design` | 374 | `component`：表单填写行为 | PDF = 书页 + 28。无移动端控件/自动填充/现代校验，只取「人的填写行为」那层。**这份 PDF 每页页脚有 `Download at Boykma.Com` 水印，来历存疑，见 INTAKE**。已出 18 条笔记（`notes/form-flow.jsonl`），18/18 逐字命中；章起点（读正文首行、跳过两行页眉量出）：Ch1 The Design of Forms 29 · Ch2 Form Organization 55 · Ch3 Path to Completion 87 · Ch4 Labels 114 · Ch5 Input Fields 134 · Ch6 Actions 166 · Ch7 Help Text 188 · Ch8 Errors and Success 214 · Ch9 Inline Validation 242 · Ch10 Unnecessary Inputs 259 · Ch11 Additional Inputs 277 · Ch12 Selection-Dependent Inputs 299 · Ch13 Gradual Engagement 330 · Ch14 What's Next 345 |
| The Visual Display of Quantitative Information（2e, 2001） | `extracts/the-visual-display-of-quantitative-information` | 191 | `dataviz`：第二证据 | **纯扫描，PDF 文字层 0 字**；已走 `render-pages.mjs`（200dpi）→ `ocr-pages.ps1` → `ocr-merge.mjs`，产出 `text/full-ocr.md` + `text/pages.jsonl`（191 页）。**OCR 只当检索索引**：zh-Hans 引擎读英文衬线体，实测每页错十几处（`graphics→graphlcs`、`calculations→calculatlons`、破折号读成「一」），引文必须回页面图目验。**PDF 页码与书页印刷页码的差不是常数**（目验：PDF 36 → p.39、60 → 63、120 → 125、188 → 196，从 +3 长到 +8），扫描本少了几个书页；按约定引文写 PDF 序号。已出 113 条笔记（`notes/ch01…ch10-*.jsonl`），其中 **25 条已成原子**（`VDQI-01`–`VDQI-25`，全部归 `dataviz`），挡下的候选见 `atlas/_inbox/REJECTED-VDQI.md`。data-ink 被过度套用，引用必须带「它服务于什么」 |
| Responsive Web Design（2e, 2014） | `extracts/responsive-web-design` | 157 | `layout`：流式网格与断点 | PDF = 书页 + 7。术语原出处；技术已过时（无 `srcset`/容器查询），只引原则不引代码。已出 21 条笔记（`notes/layout-fluidity.jsonl`），其中 **16 条已成原子**（`RWD-01/02/05/06/07/08/09/12/13/14/16/18/19/20/21` 归 `layout`，`RWD-03` 归 `typography`） |
| Animation at Work（2017, A Book Apart） | `extracts/animation-at-work` | 88 | `motion`：网页实践层（第二本书） | PDF = 书页 + 6。条目密度低，只引行为与判据，不引 API 名 |
| Better Data Visualizations（2021） | `extracts/better-data-visualizations` | 464 | `dataviz`：选型决策 | PDF = 书页 + 15。与 `storytelling-with-data` 重叠大，入库要主动找冲突否则是堆量。已出 22 条笔记，其中 **19 条已成原子**（`BDV-01/02/03/04/05/06/07/08/09/10/11/12/14/15/16/18/20/21/22`）；`BDV-14`（单位换算可双轴）与 `DATA-14`（避免次坐标轴）**真冲突**，已记 `conflicts` |
| Designing with the Mind in Mind（**2nd ed., 2013**） | `extracts/designing-with-the-mind-in-mind` | EPUB：23 章 / 284 段 / 45.9 万字符 | `ux`：认知机制与准则的由来 | **无印刷页码**，`loc` 用「章 + 章节标题」；`pages.jsonl` 的 `page` 只是抽取分段序号，**不可当页码引**。只引准则，不引实验数字。已出 18 条笔记（`notes/perception-guidelines.jsonl`），18/18 逐字命中；其中 8 条已成原子（`MIM-01/08` 归 `layout`、`MIM-05/07/11/17` 归 `component`、`MIM-09` 归 `typography`、`MIM-14` 归 `copy`）。**章节定位的编号是 `text/chapters/NNN.md` 的文件号**（006 = 第 1 条准则章 Our Perception is Biased），机器核验按斜杠后的**标题**找章，不靠这个数字 |
| Design Systems（Kholmatova, 2017） | `extracts/design-systems` | 289 | `system`：模式语言与治理 | PDF = 书页 + 1 |
| Form Design Patterns（Silver, 2018） | `extracts/form-design-patterns` | 386 | `component`：表单与流程模式（含无障碍） | PDF = 书页 + 2。已出 21 条笔记（`notes/form-patterns.jsonl`），其中 **14 条已成原子**（`FDP-02/03/04/05/06/08/09/10/12/13/14/16/17/20`，覆盖 `component` / `copy` / `a11y` 三个域；三条带 `conflicts:`，与本库既有条目结论相反） |
| Touch Design for Mobile Interfaces（Hoober） | `extracts/touch-design-for-mobile-interfaces` | 402 | `layout` / `component`：触摸目标、拇指区 | PDF = 书页 + 1。已出 18 条笔记（`notes/touch-targets.jsonl`），18/18 逐字命中；其中 9 条已成原子（`TDM-01/02/03/07/08/14/18` 归 `layout`，`TDM-11/12` 归 `component`）。**无 PDF 大纲**，章起点是读正文首行量出来的：Ch1 定义移动设备 22 · Ch2 触摸史 38 · Ch3 电容触控 62 · Ch4 标准与问题 74 · Ch5 人怎么拿怎么点 86 · Ch6 精度与中心偏好 116 · Ch7 手指怎么挡住内容 144 · Ch8 不精确与概率 178 · Ch9 手机不是平的 198 · Ch10 只点看得见的 222 · Ch11 按区设计 266 · Ch12 渐进披露 292 · Ch13 实用触屏设计 344 · 检查清单 378（每章前还有一页纯标题扉页与其后的空白页） |
| Image Optimization（Osmani） | `extracts/image-optimization` | 521 | `perf-security`：图片格式与加载策略 | PDF = 书页 + 1。已出 18 条笔记（`notes/image-delivery.jsonl`），18/18 逐字命中；其中 11 条已成原子（`IMO-03/05/06/07/08/10/11/12/13/17/18` 归 `perf`，`IMO-09/15` 归 `component`）。章图（读正文首行）：`<img>` 26 · 优化画质 44 · 比较格式 55 · 色彩管理 69 · 解码性能 81 · 测量性能 101 · JPEG 116 · PNG 145 · WebP 171 · SVG 201 · 响应式图片 224 · 渐进渲染 239 · 缓存与预加载 257 · 懒加载 291 · 动图替代 315 · 图片 CDN 337 · HEIF 383 · AVIF 399 · JPEG XL 417 · 新格式比较 434 · 省流 449 · Core Web Vitals 463 · 案例 482。**注意：`perf` 已加入 atlas 的合法域**，模块 `perf-security` 从 planned 改为 thin 并挂上 `perf-security` 导览技能 |
| Maturing Design Systems（Callahan, 2026） | `extracts/maturing-design-systems` | 309 | **不入库**（已读） | PDF = 书页（官方导出即按书页分页）。18 条笔记（`notes/system-maturity.jsonl`）全部逐字命中，但按「与前端开发无关的不收」（`atlas/_PILOT.md` §0）**整本不入库**：讲的是团队、预算、成熟度与采用，落不成界面/代码要求。逐条挡下原因见 `atlas/_inbox/REJECTED-frontend-scope.md` |

**版次修正**（据文件本身，不猜）：`sources/books/INTAKE-2026-11-16.md` 把 Designing with the Mind in Mind 记成 3rd ed.（2021，ISBN 978-0-12-818203-1），
但实际文件是 **2nd ed.（2013-12，Elsevier Science）**——EPUB 的 `dc:date` 是 2013-12-19。2nd 与 3rd 的**准则编号不同**，
引用时必须写版次，否则页码/编号都对不上。这条已回写进 INTAKE。

### 新入库十四本的章节定位（页码 = 书上印的页）

用 `.exp/toc-summary.mjs` 解析 PDF 自带大纲得到（`doc.getDestination` → 页序 − 偏移），不是手抄目录。
**Illusion of Life 与 Touch Design 的 PDF 没有大纲**。两本都改成先派侦察代理读「每页前 3 行」建章图，再按图派叶子读正文——比按页硬翻省得多，也顺带证明了「大纲缺失」不是「结构不可知」。

- **information-architecture**（PDF = 页 + 22）：Introducing IA 1 · Ch1 问题 3 · Ch2 定义 IA 23 · Ch3 Design for Finding 39 · Ch4 Design for Understanding 53 · 基本原理 77 · Ch5 信息架构解剖 79 · Ch6 组织系统 97 · Ch7 标签系统 133 · Ch8 导航系统 175 · Ch9 检索系统 211 · Ch10 词表与受控词 269 · Ch11 研究 313 · Ch12 策略 355 · Ch13 设计与文档 389 · Coda 441
- **web-form-design**（PDF = 页 + 28）：Ch1 表单的设计 1 · Ch2 表单组织 31 · Ch3 完成路径 59 · Ch4 标签 86 · Ch5 输入框 106 · Ch6 动作 138 · Ch7 帮助文本 160 · Ch8 错误与成功 186 · Ch9 行内校验 214 · Ch10 不必要的输入 231 · Ch11 附加输入 249 · Ch12 选项依赖 271 · Ch13 渐进投入 302
- **the-elements-of-typographic-style**（PDF = 页）：1 大设计 17 · 2 节奏与比例 25 · 3 和谐与对位 45 · 4 结构形式与装置 61 · 5 非字母符号 75 · 6 选字与配字 93 · 8 塑造页面 143 · 9 技艺现状 179 · 10 修整字体 198 · 11 字体样本 209 · 附录 A–E 288–346 · **Afterword to the Third Edition 365**
- **form-design-patterns**（PDF = 页 + 2）：无障碍原则 14 · 注册表单 18 · 结账表单 68 · 机票预订 123 · 登录表单 200 · 收件箱 220 · 搜索表单 262 · 筛选表单 278 · 上传表单 314 · 报销表单 350 · 超长表单 372
- **design-systems**（PDF = 页 + 1）：设计原则 46 · 功能模式 63 · 感知模式 82 · 共享语言 107 · 系统的参数 134 · 规划与实务 166 · 系统化功能模式 184 · 系统化感知模式 212 · 模式库 243
- **maturing-design-systems**（PDF = 页）：**大纲里只有导出文件名**（`MDS-Chapter01-P4-A.pdf` 等），且 `dest` 页码是一份 1309 页母版的坐标，不能直接用；章名与章起点是**读正文首行**量出来的：Foreword 7 · Preface 11 · Prologue 21 · Part One 33 · Ch1 Design System Culture 35 · Ch2 The Anatomy of a Design System 75 · Part Two 121 · Ch3 Maturity 123 · Ch4 Building Version One 153 · Ch5 Growing Adoption 189 · Ch6 Surviving the Teenage Years 225 · Ch7 Evolving a Healthy Program 267 · Epilogue 293。真正空白的版式页：5 / 20 / 52 / 94 / 120 / 152 / 188 / 208 / 244 / 266 / 306 / 308
- **responsive-web-design**（PDF = 页 + 7）：Ch1 我们的响应式 Web 1 · Ch2 弹性网格 13 · Ch3 弹性图片 42 · Ch4 媒体查询 64 · Ch5 成为响应式 106（**全书 5 章、157 页且元数据 CreationDate 2011-05-31 ⇒ 更像第 1 版**）
- **animation-at-work**（PDF = 页 + 6）：Ch1 人类感知与动画 5 · Ch2 模式与目的 17 · Ch3 网页动画的解剖 35 · Ch4 传达动画 44 · Ch5 最佳实践 55
- **better-data-visualizations**（PDF = 页 + 15）：Part I 数据可视化原则 11 · Part II 图表类型 65 · Part III 设计与重设计 347 · 结论 391 · 附录 A 工具 397 · 附录 B 延伸阅读 403
- **image-optimization**（PDF = 页 + 1）：**大纲只有 2 条导出文件名**，章名要读正文页



### 中文写作与文案（2026-11 新增，用户提供电子书）

| 书 | 本地 | 页数 | 负责的域 | 章节定位（书内页码） |
| --- | --- | --- | --- | --- |
| 语法修辞讲话（吕叔湘、朱德熙，商务印书馆 2013，ISBN 978-7-100-09238-8） | `sources/books/Yufa-Xiuci-Jianghua` | 429（扫描件，已 OCR） | 中文语病分类、搭配、生造词、结构混乱、堆砌重复 | 第二讲 词汇 31 · 第三讲 虚字（「的」81）· 第四讲 结构（结构混乱 202）· 第五讲 表达（堆砌 238 · 重复 243 · 烦冗 253 · 苟简 259）· 第六讲 标点 282 |
| 翻译乃大道（余光中，外研社「译家之言」2014） | `extracts/fanyi-nai-dadao` | EPUB，27 章 / 14.7 万字符 | 西化中文的病灶：名词化、被动、伪术语、「的的不休」 | 015 论中文之西化 · 016 早期作家笔下的西化中文 · 017 从西而不化到西而化之 · 019 白而不化的白话文 · 023 中文的常态与变态 · 025 论的的不休 |
| 文心（夏丏尊、叶圣陶，三联 2008） | `extracts/wenxin` | EPUB，38 章 / 14.3 万字符 | 写作的诚意、用词的情味、推敲、修辞的适用场合 | 九 文章病院 · 十七 语汇与语感 · 二十四 推敲 · 二十六 修辞一席话 · 三十一 风格的研究 · 十三 触发 |
| 文案的基本修养（东东枪） | `extracts/wenan-de-jiben-xiuyang` | 361（有文本层） | 文案说人话：套话、自嗨、形容词堆砌、金句、口号化 | 99 篇编号，按 `§003`…`§093` 定位 |
| 图书编辑校对实用手册（第五版，黎洪波、利来友主编） | `sources/books/Tushu-Bianji-Jiaodui-Shouce` | 605（扫描件） | 编校条款汇编：别字、异形词、语法、13 类标点误用、数字、量单位、版面 | 目录在 PDF 10–15；第三章 语法规范（书页 55–65 / PDF 70–80）；第四章 标点符号用法规范（书页 66–92 / PDF 81–107） |
| 咬文嚼字（2012 年合订本，郝铭鉴主编） | `sources/books/Yaowen-Jiaozi-2012` | 752（扫描件，12 期 × 60 页） | 病例式字词辨正：错别字、形近音近词、褒贬误用 | 每期第 1 页在 PDF 29 / 89 / 149 / … / 689（**PDF = 388 + 期页**）；每期次页是该期目录 |
| GB/T 15834—2011 标点符号用法（中国标准出版社，2012） | `extracts/gb-t-15834-2011` | 25（扫描件，已 OCR） | 中文标点符号的形式、用法与位置：点号、标号、行末禁则、附录 B 易混比较 | 正文 4.1–4.17（PDF 4–16）· 5 标点符号的位置（PDF 17）· 附录 A（PDF 17–21）· 附录 B 易混比较（PDF 22–24） |

**PDF 页偏移**（引用时换算）：**约定不变——atoms 和笔记里的 `p.N` 一律是 PDF 页序号，不是书上印的页码。**
复核的人按 `p.N` 翻 PDF 是对的；要按书上印的页码找，得先减去偏移。

下面这张表是 2026-11-26 用 `node tools/pdf-extract.mjs <pdf> --folio-only` 自动测出来的
（读书眉/书脚的印刷页码，取众数；`高` = ≥90% 采样页一致）。它和 §一 里手工记的
Refactoring UI 0 / Inclusive +1 / About Face +30 / Designing Interfaces +28 **完全对上**，
所以自动测量的结果可信；此后新增的书不必再手工核偏移。

| 来源 | PDF = 书页 + | 把握 | 备注 |
| --- | --- | --- | --- |
| refactoring-ui | 0 | 高 | 与手工记录一致 |
| inclusive-design-patterns | 1 | 高 | 与手工记录一致 |
| about-face-4 | 30 | 高 | 与手工记录一致；前置页多 |
| designing-interfaces | 28 | 高 | 与手工记录一致 |
| storytelling-with-data | 16 | 高 | 旧表漏记 |
| on-web-typography | 8 | 中 | 旧表漏记 |
| conversational-design | 5 | 高 | 旧表漏记 |
| designing-social-interfaces | 0 | 无证据 | 只采到 1 页页码，按 0 暂定 |
| designing-interface-animation | 0 | 无证据 | 固定版式，书眉无页码 |
| strategic-writing-for-ux | 0 | 无证据 | 同上 |
| writing-is-designing | 0 | 无证据 | 同上 |
| Design Systems（Smashing 2017） | 1 | 高 | 16/16 页一致 |
| Form Design Patterns（Smashing 2018） | 2 | 高 | 16/16 页一致 |
| Touch Design for Mobile Interfaces | 1 | 中 | 书脚把 ISBN 残片混进页码行，仍是众数（12/16） |
| Image Optimization | 1 | 高 | 部分页书眉在页脚 |
| Maturing Design Systems（2026） | 0 | 高 | 官方导出即按书页分页 |
| information-architecture（4e, 2015） | 22 | 高 | 前置页极多，14/16 页一致 |
| responsive-web-design（2e, 2014） | 7 | 高 | 15/16 页一致 |
| the-elements-of-typographic-style（4e, 2012） | 0 | 高 | 13/16 页一致 |
| the-illusion-of-life | 4 | 高 | 只采到 7 页页码，但 7/7 一致 |
| animation-at-work | 6 | 中 | 12/16 页一致 |
| better-data-visualizations | 15 | 中 | 页码被逐字排版成 `1 4 2`，见下条 |
| web-form-design | 28 | 高 | 16/16 页一致，但**只有宽搜能看见**，见下条 |

这一轮补了两个探测器的真洞（都会让页码静默错一整本）：

1. **逐字排版的页码**：Better Data Visualizations 的 `142` 抽出来是 `1 4 2`，正则只吃到 `1`，
   偏移票数散掉 → 判成「无证据」→ 按 0 处理（真值 +15）。现在开头被空格拆开的 2–3 位数会先合回去。
2. **页码不在首尾两行**：Web Form Design 每页都有单独一行的页码，但它在页脚水印
   （`Download at Boykma.Com`）之上，窄窗（只看首两行/末两行）永远看不见 → 判成「无证据」→ 按 0（真值 +28）。
   现在窄窗无结论时再做一次**宽搜**（整页所有独立数字行），门槛更硬（≥8 页、≥80%）。
   `meta.folio.window` 记的是哪一档给的结论（`edges` / `page` / `none`），复核时先看这个字段。

两张独立的量法互相对过：`--folio-only`（首尾行取样）与 `.exp/folio-hist.mjs`（整页数字行直方图）
在这 12 本上结论一致，众数单一。

**「无证据」不等于 0**：`designing-social-interfaces` / `designing-interface-animation` /
`strategic-writing-for-ux` / `writing-is-designing` 四本抽不到书眉页码，`meta.folio.confidence` 会写 `none`。
引用它们时要人工翻一页核对，别默认 `PDF = 书页`。**2026-11-26 之后新入库的 12 本全部有测出来的偏移，
没有一本落在「none」**——上一版把「没测到」当 0 的两个案例（Better Data Visualizations、Web Form Design）
都是探测器的洞，不是书没有页码。

扫描件（语法修辞讲话 +12、图书编辑校对 +15、咬文嚼字 `PDF = 388 + 期页`）走 OCR，页码早经人工核过，不在此表内。
**The Visual Display of Quantitative Information（Tufte）也已走完 OCR 链**（191 页、200dpi、zh-Hans 引擎）：
它没有文字层，`text/full-ocr.md` 与 `text/pages.jsonl` 里的字全是 OCR 认出来的，**只能检索、不能当引文**。
另一件事比文字层更隐蔽：这本是 JBIG2 扫描件，`render-pages.mjs` 不给 `wasmUrl` 时 pdf.js 6 **把整页渲染成白纸**而不报错
（2026-11-27 实测 191 页里 102 页是白纸）——现在 `render-pages.mjs` 已带上 `wasmUrl`，退回纯 JS 解码器，再渲染只剩 1 页真空白，
并且收尾时会报「n 页几乎是空白」，成批出现就说明解码又坏了。

抽取产物现在同时记两套编号：`pages.jsonl` 每条有 `page`（PDF 序号）和 `printed`（书上印的），
`text/full.md` 的页标记写成 `=== [page 78 · p.76] ===`。`tools/check-verbatim.mjs` 按 `page` 校页码。

**扫描件怎么引用**：语法修辞讲话、校对手册、咬文嚼字、Tufte 四本都**没有文字层**，走 `tools/render-pages.mjs`（200dpi）→ `tools/ocr-pages.ps1`（Windows 内置 OCR，zh-Hans，约 4.8 页/秒中文、1.6 页/秒英文）→ `tools/ocr-merge.mjs`。OCR 结果只当**检索索引**，不可当引文：中文实测一页会错 3–5 字、偶发漏行，咬文嚼字的全角引号还会被读成 `'`/`"` 混排（`“端倪”` 成了 `“端倪' '`）；Tufte 是英文配中文引擎，错得更密（每页十几处，`i`/`l`/`1` 互串）。引文必须回到渲染图**目验**，或用 `tools/check-verbatim.mjs` 对 OCR 文本做逐字核对后再目验一遍。四本共 1,977 页，全部走这条链。

## 二、官方规范（建议/约束，平台与无障碍）

| 来源 | 本地 | 状态 | 用途 |
| --- | --- | --- | --- |
| Apple HIG | `sources/platform-guidelines/Apple-HIG/docs` | `local`（173 页 Markdown） | 平台惯例、组件、无障碍 |
| Material Design 3 | 无 | `blocked`（JS 渲染） | token、色彩角色、组件规格 |
| Fluent 2 | 无 | `blocked`（按需渲染） | 企业后台、内容设计 |
| GOV.UK Design System | `vendor/alphagov__govuk-design-system` | `source`（791 文件，Nunjucks 待转换） | 表单、错误处理、研究依据 |
| WAI-ARIA APG | `vendor/w3c__aria-practices` | `source`（521 文件，HTML 待转换） | 键盘/ARIA 硬约束 |
| 中文排版需求 clreq | `vendor/w3c__clreq` | `source`（123 文件，10.6 MB，gh-pages 分支） | 中文标点、避头尾、中西混排；规范级，中文项目最该引的一条 |
| GDS 内容风格指南 | `vendor/alphagov__gds-vale-styles` | `text`（862 行正文 + 6 个 Vale 规则） | 平实语言、冗余词、含糊词；代码 MIT / 文档 OGL |
| MDN Accessibility | `sources/accessibility/MDN-WebAIM/mdn` | `partial`（2 页） | 原理与测试方法 |
| WebAIM | 无 | `gap` | 可访问性评估与清单 |

## 三、上游轮子（约束层与结构参考）

| 库 | 许可 | 用途 |
| --- | --- | --- |
| humanizer / stop-slop | MIT | 文本去 AI 味（英文） |
| avoid-ai-design / unslop | MIT / CC-BY-4.0 | 设计去 AI 味、P0/P1/P2、可检测性三态 |
| design.md | Apache-2.0 | DESIGN.md 契约格式与 lint |
| vercel web-interface-guidelines | MIT | MUST/SHOULD/NEVER 规则式 |
| anthropics skills | Apache-2.0 | 技能结构基准 |
| superdesign / oil-ui | MIT | 有状态工作流、多方向评审 |

## 四、缺口

1. **GOV.UK / APG**：源码已落仓，但仍是 Nunjucks/HTML，需要一步转换为 Markdown 才能引用。
2. **MDN / WebAIM**：MDN 仅取到 2 页（jsDelivr 403/404）；WebAIM 无仓库、无镜像。
   影响：表单错误处理、键盘交互、ARIA 的硬约束暂时只有 APG 源码可用。
3. **中文文案**：已启动（2026-11-15）。四本中文书入库、两本扫描件做了 OCR；60 条候选引文逐字核对全过，尚未定稿成原子。
4. **官方规范能否作为「建议」来源**：**已裁定可以**（2026-11），条件是必须可考证——`clause` 写到章节/条款，`url` 指向具体页面，见 `atlas/_PILOT.md` §4.5。审美类建议仍以书为主；规范强在「行为与语义」，不强在「好看」。
5. 网络尝试记录见 [research/network-access.md](research/network-access.md)。
6. **Inclusive Components / Every Layout 抓取失败**：两个站点首页可访问，但 Inclusive Components 只是落地页、正文指向付费书站；Every Layout 的章节导航没有可抓的静态链接，只取到首页。两者若要入库，需买书，或手工按已知 URL 逐页取。
