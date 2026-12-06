# 复核批次 25/25

> 共 9 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## WCAG-07 · 五秒以内、不并行的动效不必给控件

`a11y` · constraint · P2 · `wcag`

**断言**：需要暂停 / 停止 / 隐藏控件的条件是三件事同时成立：自动开始、持续超过五秒、并且与别的内容并行呈现。不与其他内容并行的动效（整页加载动画、必须先看完的全屏广告）不必提供控件；自动更新的内容没有「五秒内无所谓」这一说。

> "Five seconds was chosen because it is long enough to get a user's attention" —— SC 2.2.2 Pause, Stop, Hide
> "Because the moving content is not presented in parallel with other content, no mechanism to pause, stop or hide it needs to be provided" —— SC 2.2.2 Pause, Stop, Hide

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WCAG-10 · 知道怎么改就给建议，不知道别编

`a11y` · constraint · P2 · `wcag`

**断言**：检出输入错误后，如果存在已知的修正方式，就要给出修正建议——正确格式、允许值清单，或最接近的候选；没有可靠建议时不做要求，别用一句「请检查输入」冒充建议。

> "The intent of this success criterion is to ensure that users receive appropriate suggestions for correction of an input error if it is possible." —— SC 3.3.3 Error Suggestion
> "users may abandon the form because they may be unsure of how to correct the error even though they are aware that it has occurred" —— SC 3.3.3 Error Suggestion

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WCAG-11 · 重复出现的导航，相对顺序要一致

`a11y` · constraint · P2 · `wcag`

**断言**：在一组页面里重复出现的导航机制（主导航、页脚链接组、搜索、跳过链接），每次出现时的**相对顺序**必须相同；某项可以隐藏或按需展开，但插入、删除不能把其余部分的先后打乱。

> "The intent of this success criterion is to encourage the use of consistent visual layout and source order for users who interact with repeated content within a set of web pages" —— SC 3.2.3 Consistent Navigation
> "benefit from having navigational mechanisms occur in a consistent order relative to the overall source order and structure of the page" —— SC 3.2.3 Consistent Navigation

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WCAG-12 · 同一功能在各页用同一个名字

`a11y` · constraint · P2 · `wcag`

**断言**：在一组页面里重复出现、且功能相同的组件，标识必须一致：可见标签、可访问名称、图标，都算标识的一部分。功能不同但长得像的组件不受这条约束。

> "The intent of this success criterion is to help users recognize components that perform the same functionality whenever they appear within a set of web pages." —— SC 3.2.4 Consistent Identification
> "When components that perform the same functionality are identified differently, users may incorrectly assume that they perform different functions" —— SC 3.2.4 Consistent Identification

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WEB-01 · 深色主题要在 html 上声明 color-scheme

`color` · constraint · P2 · `web-interface-guidelines`

**断言**：站点提供深色主题时，要在 `<html>` 上声明 `color-scheme: dark`。

> "Style the `<html>` tag with `color-scheme: dark` in dark themes so that scrollbars and other device UI have proper contrast." —— README.md / Set the appropriate color-scheme
> "Explicitly set `background-color` & `color` on native `<select>` to avoid dark-mode contrast bugs on Windows." —— README.md / Windows `<select>` background

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WEB-02 · 有粘性页头时，锚点目标要留出滚动偏移

`layout` · constraint · P2 · `web-interface-guidelines`

**断言**：页面用锚点（`#section`）跳到某一节时，如果顶部有固定或粘性页头，要给目标标题设 `scroll-margin-top`。不设，跳过去标题就在页头底下——用户看到的是一节正文的中段，不知道自己在哪。

> "Set `scroll-margin-top` for headers when linking to sections." —— README.md / Anchored headings

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WEB-03 · 图片要带显式宽高，别等它到了才占位

`layout` · constraint · P2 · `web-interface-guidelines`

**断言**：每个 `<img>` 都要写显式 `width` 与 `height`；原文给的理由是防 CLS 布局偏移。

> "`<img>` needs explicit `width` and `height` (prevents CLS)" —— command.md / Images

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WFD-05 · 用撤销替代重置按钮

`component` · constraint · P2 · `web-form-design`

**断言**：不要保留「一键清空」的 Reset，也不要靠确认弹窗兜底。做法是：点击后把 Reset 按钮就地换成 Undo，让用户能撤回——前提是输入过程中持续保存了数据。

> "Rather than asking people to confirm that they’d like to reset a form when they click Reset, simply replace the Reset button with an Undo button after they select it." —— p.175

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WFD-14 · 红色只留给错误

`copy` · constraint · P2 · `web-form-design`

**断言**：红色文字只用于错误信息。不要用它强调提示、帮助或任何非错误内容。

> "Trying to draw attention to help text in this way is not advised, as red text for anything but errors should be avoided." —— p.266

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
