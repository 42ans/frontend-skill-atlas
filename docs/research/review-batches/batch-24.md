# 复核批次 24/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## TOOL-29 · 开发依赖用 `pnpm add -D`

`tools` · constraint · P2 · `pnpm-docs`

**断言**：只用于开发与构建的包用 `pnpm add -D` 装，运行时需要的包用 `pnpm add` 装。

> "Install the specified packages as `devDependencies`." —— pnpm add > --save-dev, -D

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-30 · 一次性命令用 `pnpm dlx`

`tools` · constraint · P2 · `pnpm-docs`

**断言**：只在这次跑一下的 CLI 用 `pnpm dlx <包>`；要长期用的工具装进项目，别全局装。

> "Fetches a package from the registry without installing it as a dependency, hotloads it, and runs whatever default command binary it exposes." —— pnpm dlx

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-31 · CI 用 `--frozen-lockfile`

`tools` · constraint · P2 · `pnpm-docs`

**断言**：装依赖时用 `--frozen-lockfile`：lockfile 与 `package.json` 不一致就报错，而不是悄悄改掉 lockfile。

> "This setting is `true` by default in [CI environments]." —— pnpm install > --frozen-lockfile

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-32 · 用到的包必须写进依赖

`tools` · constraint · P2 · `pnpm-docs`

**断言**：源码里 import 的每个包都要写进这个包的 `package.json` 依赖里；不要靠「装的时候碰巧也装上了」来用。

> "A great bonus of this layout is that only packages that are really in the dependencies are accessible." —— Symlinked node_modules structure

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-39 · 截图基线要在生成它的环境里跑

`tools` · constraint · P2 · `playwright-docs`

**断言**：`toHaveScreenshot()` 的基线图和跑它的环境绑在一起：同一宿主 OS、同一浏览器版本、同样的无头模式与设置；不同浏览器、不同平台各有各的基线。页面有意变了，用 `--update-snapshots` 重新生成基线，并把 `*-snapshots/` 目录连同测试文件一起提交进版本库。

> "Browser rendering can vary based on the host OS, version, settings, hardware, power source (battery vs. power adapter), headless mode, and other factors. For consistent screenshots, run tests in the same environment where the baseline screenshots were generated." —— Playwright 文档 / Visual comparisons / Introduction
> "Screenshots differ between browsers and platforms due to different rendering, fonts and more, so you will need different snapshots for them." —— Playwright 文档 / Visual comparisons / Generating screenshots

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-45 · 工作区内部依赖用 `workspace:` 协议

`tools` · constraint · P2 · `pnpm-docs`

**断言**：工作区里互相依赖的包，依赖值写 `workspace:` 协议（`"@acme/ui": "workspace:*"`），而不是交给注册表解析的版本范围。

> "When this protocol is used, pnpm will refuse to resolve to anything other than a local workspace package." —— pnpm 文档 / Workspace protocol (workspace:)
> "This feature allows you to depend on your local workspace packages while still being able to publish the resulting packages to the remote registry without needing intermediary publish steps" —— pnpm 文档 / Workspace protocol (workspace:)

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-46 · 按包跑脚本用 `--filter` 选包

`tools` · constraint · P2 · `pnpm-docs`

**断言**：在工作区里只给一部分包跑脚本时，用 `pnpm --filter <选择器> <命令>` 把命令限定在选中的包上，而不是挨个 `cd` 进目录再跑。

> "Filtering allows you to restrict commands to specific subsets of packages." —— pnpm 文档 / Filtering
> "When packages are filtered, every package is taken that matches at least one of the selectors." —— pnpm 文档 / Filtering / Multiplicity
> "Use this flag if you want the CLI to fail if no packages have matched the filters." —— pnpm 文档 / Filtering / --fail-if-no-match

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-50 · 排除第三方区域，不要整条关规则

`tools` · constraint · P2 · `axe-playwright-docs`

**断言**：不由本页负责的区域（第三方嵌入、广告位、供应商注入的 widget），用 `exclude('.selector')` 缩范围；只有确认整条规则对本项目不适用时才 `disableRules('rule-id')`。两种调用旁边都要写清理由：哪一家、为什么不可控、谁能删。

> "Add a CSS selector to the list of elements to exclude from analysis" —— axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#exclude
> "Skips verification of the rules provided." —— axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#disableRules
> "Will override any other configured options." —— axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#options

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-53 · lighthouserc 的三段：collect / assert / upload

`tools` · constraint · P2 · `lighthouse-ci-docs`

**断言**：`lighthouserc` 的 `ci` 下三段各管一件事：`collect` 跑 Lighthouse 并把报告落盘，`assert` 按阈值判定并用退出码表态，`upload` 把报告送到目标位置。阈值写在 `assert` 段，不写进 `collect`。

> "After this guide, your build system will be running Lighthouse on your project's URLs on every commit, automatically asserting that important Lighthouse audits pass, and uploading the reports for manual inspection." —— Lighthouse CI 文档 / Getting Started > Overview
> "Asserts the conditions in the Lighthouse CI config and exits with the appropriate status code if there were any failures." —— Lighthouse CI 文档 / configuration > assert
> "The target location to which Lighthouse CI should upload the reports." —— Lighthouse CI 文档 / configuration > upload > target
> "The path to the directory where the project's productionized static assets are kept. Lighthouse CI uses this to spin up a static server on your behalf that will be used to load your site." —— Lighthouse CI 文档 / configuration > collect > staticDistDir

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-61 · 任意值里引用 CSS 变量改用圆括号：`bg-(--brand)`

`tools` · constraint · P2 · `tailwind-docs`

**断言**：任意值里用 CSS 变量的简写改成圆括号：`bg-(--brand)`、`text-(--fg)`；v3 的方括号写法 `bg-[--brand]` 在 v4 里不再是变量简写。

> "In v3 you were able to use CSS variables as arbitrary values without `var()`, but recent updates to CSS mean that this can often be ambiguous, so we've changed the syntax for this in v4 to use parentheses instead of square brackets." —— Variables in arbitrary values
> "To update your project for this change, replace usage of the old variable shorthand syntax with the new variable shorthand syntax:" —— Variables in arbitrary values

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-14 · 字体里要有三套破折号与真弯引号

`typography` · constraint · P2 · `on-web-typography`

**断言**：字体要覆盖句末标点、三套破折号（hyphen、en dash、em dash）与真正的弯引号；缺哪一种，正文里的标点就会掉进回退字体，字形与正文不搭。

> "make sure your fonts contain the basic forms you’ll need for sentences (period, question mark, etc.), a set of dashes (hyphen, en dash, and em dash), and proper quotation marks" —— p.47

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-15 · 页面输出真弯引号，不用直引号

`typography` · constraint · P2 · `on-web-typography`

**断言**：页面里的引号与撇号要输出真正的弯引号字符（直接写 UTF-8 字符，或用 HTML 实体），不能靠键盘直出的直引号。

> "by either using the raw characters and specifying UTF-8 encoding or using HTML entities" —— p.48

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-16 · 表格里的数字要等宽对齐

`typography` · constraint · P2 · `on-web-typography`

**断言**：表格与数据列里的数字要用等宽（tabular）数字：比例数字的每个数字宽度不同，竖列就对不齐。

> "Tabular figures keep your numbers lined up nicely in vertical columns" —— p.47

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-11 · 撤销栈至少容得下十来步

`component` · constraint · P2 · `designing-interfaces`

**断言**：撤销栈至少能连续退回十到十二步，能更长更好。

> "The stack should be at least 10 to 12 items long to be the most useful, and longer if you can manage it." —— p.302

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-12 · 一次批量操作只记一条历史

`component` · constraint · P2 · `designing-interfaces`

**断言**：一次批量操作在历史与撤销栈里只记一条，不按对象数拆成多条。

> "if one action is done en masse to 17 objects, record it as one action, not 17" —— p.304

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-11 · 关闭按钮放最后，别让读屏先念它

`a11y` · constraint · P2 · `uswds`

**断言**：弹窗的「×」关闭按钮在 HTML 里要排在弹窗内容之后，视觉上仍可以放在右上角。

> "placing the close button at the bottom of the modal will prevent some screen readers from reading the close button first" —— USWDS / Modal

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VALE-01 · 英文的否定缩略式要展开

`copy` · constraint · P2 · `gds-vale-styles`

**断言**：英文可见文案里出现否定缩略式（can't、don't、isn't、won't 等）即算毛病，要展开成 cannot、do not、is not、will not。正向缩略（it is 写成 it's）不在此列。

> "Avoid negative contractions like can’t and don’t." —— gds-style-guide-technical.md:153

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VALE-02 · 技术规范里不用全大写情态词

`copy` · constraint · P2 · `gds-vale-styles`

**断言**：英文技术规范或表单说明的正文里，用全大写的 MUST、MUST NOT、SHALL、REQUIRED、RECOMMENDED、OPTIONAL、MAY 当强调即算毛病；写成小写，强调交给句式。

> "DO NOT USE BLOCK CAPITALS FOR LARGE AMOUNTS OF TEXT AS IT’S QUITE HARD TO READ." —— gds-style-guide-technical.md:95

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VALE-03 · 冗长短语换成短说法

`copy` · constraint · P2 · `gds-vale-styles`

**断言**：英文文案里出现 in order to、prior to、due to the fact that 这类多词冗语即算毛病；换成一个短词，意思不变。

> "in order to (superfluous - do not use it)" —— gds-style-guide-technical.md:326
> "With all of these words you can generally replace them by breaking the term into what you’re actually doing." —— gds-style-guide-technical.md:329

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VALE-04 · 英文别连着重复同一个词

`copy` · constraint · P2 · `gds-vale-styles`

**断言**：同一个英文词紧挨着出现两次（"the the"）按机械重复算毛病；vale 的 repetition 规则只覆盖字母数字 token 的紧邻重复，所以「有意强调」与跨标签的重复一律不判。

> "Limits all matches to alphanumeric tokens." —— types-of-rules.md:143

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-06 · 换个长宽比，增长看着就变快

`dataviz` · constraint · P2 · `the-visual-display-of-quantitative-information`

**断言**：把图做成又高又窄的形状，会让同一组增长看起来更急剧。

> "The tall shape here serves to emphasize the picture of rapid growth." —— p.62

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-07 · 图不许脱离上下文引数据

`dataviz` · constraint · P2 · `the-visual-display-of-quantitative-information`

**断言**：图形不得把数据从上下文里摘出来。

> "Graphics must not quote data out of context." —— p.71

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-09 · 每一笔墨都要有理由

`dataviz` · constraint · P2 · `the-visual-display-of-quantitative-information`

**断言**：图上每一处墨水都需要一个存在的理由；说不出理由的笔触，就可以删掉。

> "Every bit of ink on a graphic requires a reason." —— p.91

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-16 · 纵轴刻度不该多于数据点

`dataviz` · constraint · P2 · `the-visual-display-of-quantitative-information`

**断言**：纵轴上的刻度与标签数量超过实际数据点，就是过密的纵向缩放。

> "The overly busy vertical scaling shows more percentage markers and labels than there are actual data points." —— p.115

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-18 · 数据越多，标记越细

`dataviz` · constraint · P2 · `the-visual-display-of-quantitative-information`

**断言**：数据量增大时，数据标记必须缩小：散点用更小的点，繁忙的时间序列用更细的线。

> "As the volume of data increases, data measures must shrink (smaller dots for scatters, thinner lines for busy time-series)." —— p.161

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VDQI-19 · 小多图各帧用同一套设计

`dataviz` · constraint · P2 · `the-visual-display-of-quantitative-information`

**断言**：小多图的每一帧都沿用同一套设计，注意力才会完全落在数据的变化上，而不是设计的变化上。

> "The design remains constant through all the frames, so that attention is devoted entirely to the shifts in the data:" —— p.163

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-12 · 交互文案里没有分号这种东西

`copy` · constraint · P2 · `conversational-design`

**断言**：界面文案按说话的结构写：一个句子靠分号把两个分句缝起来，就是把书面语的结构搬进了对话。原书说口语里没有分号这种东西，那种写法「对精确极好，对交互一点也不好」。

> "There’s no such thing as an oral semicolon." —— p.19

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-18 · 按钮一到两个词

`copy` · constraint · P2 · `strategic-writing-for-ux`

**断言**：英文按钮文字压到一到两个词：该书测过的体验里，一到两个词的按钮比更长的按钮被使用得更多；用用户真会说出口的词，又优于泛化词。

> "buttons that are one or two words long were more frequently used than any buttons longer than two words" —— p.68

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-19 · 一句话 15–20 个词

`copy` · constraint · P2 · `content-design`

**断言**：英文句子以 15–20 个词为目标区间：该书在「把句子写短」一节里，引用《牛津平实英语指南》的建议作为这条线。

> "The Oxford Guide to Plain English recommends 15–20 words per sentence." —— p.55

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WCAG-02 · 欠尺寸目标靠圆形间距隔开

`a11y` · constraint · P2 · `wcag`

**断言**：目标小于 24×24 时，以它外接盒的中心画一个直径 24 CSS 像素的圆，这个圆不能与相邻目标、也不能与相邻欠尺寸目标的圆相交；正文中的行内链接不参与这条判定。

> "we check that the 24 CSS pixel diameter circle of the target does not intersect another target or the circle of any other adjacent undersized targets" —— SC 2.5.8 Target Size (Minimum)
> "The success criterion does not apply to inline targets in sentences" —— SC 2.5.8 Target Size (Minimum)

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
