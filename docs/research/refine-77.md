# 候选笔记甄别（77 条）

> 来源：`extracts/*/notes/*.jsonl` 中 domain 标为 color/space/depth、尚未被任何原子引用的笔记。
> 只判定归属，不写原子。复算命令见 `docs/research/debt-register.md` §2。
> 下表的「#」是复算命令输出的行序（在 `console.log` 前加行号即得），便于回查；页码为 PDF 页。

## 1. 结论

| 判定 | 条数 |
| --- | --- |
| 写 | 38 |
| 并入 | 29 |
| 弃 | 10 |
| 合计 | 77 |

**先说三个发现**（各一句）：

- 笔记的 `domain` 字段不可靠：38 条「写」里 23 条要改域（color→dataviz 9、space→typography 6、color→icon/component/a11y/layout/depth 8）；标成 color 的 54 条里只有 12 条最终写成 color 原子，标成 space 的 23 条里只有 8 条真是留白。
- 重复集中在六条老原子：RU-CL-06 吸 4 条，RU-CL-05 / RU-LY-02 / CLR-01 / DATA-17 / RU-SP-06 各吸 2 条——「颜色不单独承载」「用间距分组」「尺度」这些通用原则已经饱和，新料几乎全是具体做法。
- 另有 4 对是候选之间自相重复（#38/#48、#50/#51、#54/#55、#69/#70），只写一条、另一条进同一条的第二证据；还有 3 条不是错而是撑不起通用结论（#1 口径冲突、#67 个人偏好、#42 实现细节）。

## 2. 写（38 条）

| # | 来源 p. | 断言（一句话） | domain | stance | type | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| 4 | about-face-4 p.510 | 被选中的对象必须清晰、醒目地被标示出来 | component | constraint | rule | 全库无「选择态」原子，宜与 a11y 联动 |
| 6 | about-face-4 p.594 | 目标够不够大，用 1:1 打印＋指纹走查来判 | space | suggestion | check | 与 WCAG-01 同题，这条是走查法 |
| 7 | about-face-4 p.647 | 输入框可用颜色或图标回显内容是否有效 | component | suggestion | technique | 原文是 could，断言须留「可以」 |
| 11 | accessibility-for-everyone p.20 | 红绿色盲分不清红绿棕橙，也易混淆蓝紫 | color | suggestion | principle | 选状态色时用 |
| 12 | accessibility-for-everyone p.25 | 部分阅读障碍者需要自选文字/背景配色 | a11y | suggestion | pattern | 站点级偏好，成本高，限长文场景 |
| 14 | clreq p.101 | 中西间距不在中文标点前后调整 | typography | constraint | rule | 原笔记标成 space |
| 15 | clreq p.90 | 中西间距挤压下限是 1/8 汉字宽 | typography | constraint | rule | CLREQ-10 只有上限，缺下限 |
| 16 | clreq p.91 | 拉伸从中西间距默认值起，同行等量 | typography | constraint | rule | 与 15 成对 |
| 20 | clreq p.95 | 疏排（加字距）用于标题、图说、儿童读物 | typography | suggestion | rule | 补 RU-TY-06 只有全大写一种情形 |
| 21 | clreq p.94 | 汉字排成行时字框紧贴，不加额外字距 | typography | constraint | rule | 防「给中文加 letter-spacing」 |
| 23 | clreq p.22 | 不用全角 ASCII 存拉丁字母与数字 | typography | constraint | rule | scanner 可查 |
| 28 | designing-interfaces p.312 | 单调文字逼人逐个读值，颜色先于意识 | color | suggestion | principle | 颜色编码的「为什么」 |
| 30 | designing-interfaces p.325 | 总览视口框靠与底图对比，不必用红色 | dataviz | suggestion | rule | 属「总览＋细节」模式 |
| 32 | designing-interfaces p.341 | 被刷选的数据在所有视图用同一视觉特征 | dataviz | suggestion | rule | 跨视图一致性 |
| 33 | designing-interfaces p.366 | 有序数值用两端点色，中间取色阶 | dataviz | suggestion | rule | 与 DATA-04 有张力，须记 conflicts |
| 34 | designing-interfaces p.493 | 目标周围那圈空白也可以点 | space | suggestion | technique | 与 WCAG-02 互补：一个加空白，一个加净距 |
| 36 | designing-interfaces p.517 | 强对比给张力，弱对比给舒缓 | color | suggestion | principle | 归「氛围」子类 |
| 39 | designing-interfaces p.526 | 全屏/长时应用要降饱和、降对比、降纹理 | color | suggestion | principle | 与 CLR-02 成对：一个按面积，一个按时长 |
| 41 | inclusive-design-patterns p.59 | 行内链接不能只靠颜色区分 | a11y | constraint | rule | scanner 可判；下划线是最小修复 |
| 43 | inclusive-design-patterns p.210 | 链接与按钮共用一色，让该色即「可点」 | color | suggestion | rule | 也可归 system：颜色语义统一 |
| 45 | inclusive-design-patterns p.179 | 移动视口导航排成单列 | layout | suggestion | rule | layout 域缺移动端布局 |
| 46 | refactoring-ui p.176 | 亮色要手挑，不要用半透明白叠 | color | suggestion | technique | token 生成时的常见错法 |
| 47 | refactoring-ui p.191 | 同色系里浅色显近、深色显远 | depth | suggestion | principle | depth 域最薄；原标 color |
| 48 | refactoring-ui p.230 | 背景与图案的对比要保持很低 | color | suggestion | rule | 与 #38 同一主张，只写这条 |
| 50 | refactoring-ui p.43 | 彩色底上靠让文字接近底色做层级 | color | suggestion | technique | 第二证据取 p.44 |
| 54 | refactoring-ui p.12 | 高保真阶段也先别引入颜色 | color | suggestion | principle | 第二证据取 p.13 |
| 58 | refactoring-ui p.155 | 改明暗的另一条路是转色相 | color | suggestion | technique | 与 RU-CL-01 的 HSL 配套 |
| 59 | storytelling-with-data p.169 | 图标题用深灰，纯黑留给强调 | dataviz | suggestion | rule | 与 #65 同一条「黑要省着用」 |
| 60 | storytelling-with-data p.171 | 预测与实际不能画成同一条线 | dataviz | constraint | rule | 否则读者把预测当既成事实 |
| 61 | storytelling-with-data p.175 | 表达「缺口」用空心描边块 | dataviz | suggestion | technique | 空的感觉本身在说缺多少 |
| 63 | storytelling-with-data p.58 | 表格里用单色饱和度编码大小 | dataviz | suggestion | technique | 须配图例（DATA-13）；与 DATA-04 有张力 |
| 64 | storytelling-with-data p.128 | 强调一个点会压掉其他点，探索期不强调 | dataviz | suggestion | principle | 区分「探索」与「解释」两种场合 |
| 65 | storytelling-with-data p.133 | 底色用灰不用黑，黑留给最该跳出的 | dataviz | suggestion | rule | 与 DATA-23 成对 |
| 69 | storytelling-with-data p.102 | 留白把注意力推到非留白处 | space | suggestion | principle | space 域缺「留白做强调」 |
| 72 | the-icon-handbook p.45 | 图标边框用 20% 黑而不是浅灰 | color | suggestion | technique | 随底深浅自适应的边框 |
| 75 | the-icon-handbook p.87 | 图标内侧加很淡的白描边让边缘清楚 | icon | suggestion | technique | 与 ICON-09 线宽一致性不冲突 |
| 76 | the-icon-handbook p.88 | 渐变只到「几乎看不出」 | color | suggestion | rule | 与 RU-CL-08 成对：一个管幅度，一个管色距 |
| 77 | the-icon-handbook p.35 | 页面像圣诞树就先改单色图标 | icon | suggestion | tell | 体征清楚，可先 scanner 后人工 |

## 3. 并入（29 条）

| # | 来源 p. | 断言 | 并入 | 为什么 |
| --- | --- | --- | --- | --- |
| 2 | about-face-4 p.443 | 压暗次要项而非强化主要项 | RU-LY-02 | 同一主张，原句不同 |
| 3 | about-face-4 p.444 | 分组靠间距，不必到处画方框 | RU-DP-04 | 「边框是最后手段」；前一版 triage 已这样对（af4-di-triage §1） |
| 5 | about-face-4 p.539 | 触屏目标要大到手指能轻松激活 | WCAG-01 | 同一主张，WCAG 给了 24×24 的数值 |
| 8 | accessibility-for-everyone p.68 | 低对比之苦不限于低视力读者 | RU-CL-05 | 是这条门槛的「为什么」；旧屏与强光写进边界 |
| 9 | accessibility-for-everyone p.69 | 大字加粗后可改用略低对比 | RU-CL-05 | 该规则本来就留了「大字 3:1」这个例外 |
| 18 | clreq p.89 | 夹注括号的挤压只在外侧 | CLREQ-03 | 挤压位置是「先挤压」的边界说明 |
| 19 | clreq p.88 | 西文词距挤压下限 1/4 em | CLREQ-03 | 同上：挤压的下限，不另立一条 |
| 22 | clreq p.115 | 行高 = 字号 + 行距 | CLREQ-12 | 正是 CLREQ-12 那个百分比的算法定义 |
| 24 | clreq p.16 | 直排时中西间距同样 ≤1/4 | CLREQ-10 | 横排规则加一句「直排同理」 |
| 25 | designing-interfaces p.248 | 两种相近浅色交替铺表格行 | CLR-01 | 同一条隔行底色 |
| 26 | designing-interfaces p.249 | 隔行收益只在行多列宽的大表 | CLR-01 | 正是这条的适用范围，写进边界 |
| 27 | designing-interfaces p.278 | 悬停条目换底色或加描边 | M3-06 | 同一问题（悬停反馈怎么画），做法不同，记 conflicts |
| 29 | designing-interfaces p.314 | 颜色＋形状做冗余编码 | RU-CL-06 | 「颜色不能独自承载」的正例 |
| 31 | designing-interfaces p.331 | 悬停提亮该切片、压暗其余 | DATA-15 | 同一手法：一次只让一处突出 |
| 35 | designing-interfaces p.516 | 深底配浅字、浅底配深字，灰度检验 | A11Y-09 | 同一条灰度自检 |
| 37 | designing-interfaces p.520 | 充足留白给人开阔、平静 | SPC-03 | 疏密与情绪同一条 |
| 40 | inclusive-design-patterns p.281 | 红色不能是判错的唯一视觉特征 | RU-CL-06 | 同一原则的错误态实例 |
| 44 | inclusive-design-patterns p.134 | 当前页区分要加下划线等 | RU-CL-06 | 同一原则的导航态实例 |
| 49 | refactoring-ui p.39 | 次要文本用柔和色，不用极小字号 | RU-LY-02 | 「削弱竞争者」的具体做法 |
| 52 | refactoring-ui p.70 | 预先限定一组尺寸值 | RU-SP-06 | 同一句话的另一种译法 |
| 53 | refactoring-ui p.71 | 尺度要考虑相邻值的相对差异 | RU-SP-04 | 25% 那条的「为什么」 |
| 56 | refactoring-ui p.29 | 从预先挑好的 8–10 个色阶里选 | RU-CL-03 | 色阶预先固定，同一条 |
| 57 | refactoring-ui p.30 | 挑尺寸时对比候选值两侧 | RU-SP-06 | 用这张值表的操作法 |
| 62 | storytelling-with-data p.84 | 不用颜色把左右轴与数据绑起来 | DATA-14 | 双轴本就不建议，颜色只是它的补丁 |
| 66 | storytelling-with-data p.134 | 每个排名一个彩虹色 = 什么都不突出 | DATA-17 | 「颜色少用才有效」的反例 |
| 68 | storytelling-with-data p.225 | 暗底要重新选强调色，不能照搬 | DATA-23 | 同一条换底重算 |
| 71 | storytelling-with-data p.163 | 先定强调什么，只在该处上色 | DATA-17 | 同一主张：颜色铺满等于没强调 |
| 73 | the-icon-handbook p.65 | 颜色只强化图标含义，不单独传信息 | RU-CL-06 | 同一原则的图标实例 |
| 74 | the-icon-handbook p.43 | 16px favicon 加内边距后要按剩余空间重画 | ICON-07 | 「小尺寸是重画不是缩小」的一个算例 |

## 4. 弃（10 条）

| # | 来源 p. | 断言 | 理由 |
| --- | --- | --- | --- |
| 1 | about-face-4 p.440 | 对比以 80% 为目标，不用互补色 | 引文只撑「80% 对比」；该度量与 WCAG 比值不可换算，与 RU-CL-05 是口径冲突（af4-di-triage §1 已判） |
| 10 | accessibility-for-everyone p.70 | 时尚色名帮不上理解颜色 | 命名趣闻，落不到界面判断 |
| 13 | accessibility-for-everyone p.68 | 色盲者尤受低对比影响 | 与 #8 同页同一论据，一条原子不必两条同源证据 |
| 17 | clreq p.89 | 间隔号挤压两侧等量，最小到 0 | 单字符规则，网页排版引擎不暴露这一层；原则已被 CLREQ-03 覆盖 |
| 38 | designing-interfaces p.521 | 界面纹理要细腻不要刺眼 | 与 #48 同一主张，#48 的「对比要低」更可判定 |
| 42 | inclusive-design-patterns p.106 | 用防御性样式移走空元素 | 属 WYSIWYG 兼容的实现细节，不是设计判断 |
| 51 | refactoring-ui p.44 | 彩色底上手工选同色相颜色 | 与 #50 同一主张，写作同一条的第二证据 |
| 55 | refactoring-ui p.13 | 灰度设计逼你靠间距/对比/大小 | 与 #54 同一主张，写作同一条的第二证据 |
| 67 | storytelling-with-data p.224 | 除白底外的背景都不推荐 | 与 DATA-23（暗底重算强调色）冲突，且是作者个人偏好，撑不到通用规则 |
| 70 | storytelling-with-data p.102 | 缺乏对比即 clutter；让它成为唯一不同 | 与 #69 同页同一「隔离即强调」主张；「clutter」也落不成体征 |

TOTAL 38 + 29 + 10 = 77，与复算命令的 `TOTAL 77` 一致。

## 5. 裁决记录（2026-11-13）

- **#12「站点级配色偏好开关」：收**，作为 `stance: suggestion`（`A11Y-16`，`domain: a11y`，`scope: [web, reading]`，`confidence: low`）。理由：站点级偏好也是前端设计的一部分，不该因为「不是单页」就被排除；标 low + 限 scope，读者能看见它的适用边界。
- **#33 / #63 vs `DATA-04`「颜色不编码数值」：不冲突。** `DATA-04` 的「证据与边界」已写明「同一色相的饱和度/明度被原书列为可承载相对值的通道（p.121、p.58），所以热图不违反本条」。写 `DI-06` / `DATA-28` 时引用这段边界即可，不写 `conflicts`。
- **#67「只用白底」：弃**（作者个人偏好，且与 `DATA-23` 冲突，撑不到通用规则）。
- **#1「80% 对比度」：弃**（与 WCAG 比值不可换算，`af4-di-triage.md` §1 已判口径冲突）。
- **#6 指纹走查：单独写 `type: check`**（`AF4-03`），不并进 `WCAG-01`——后者给的是 24×24 数值，前者给的是走查法。
