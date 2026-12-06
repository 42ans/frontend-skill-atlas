# 复核批次 02/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## DS-05 · 被动句不藏起做事的人

`copy` · constraint · P2 · `humanizer` · **有冲突**

**断言**：界面文案用被动句或省略主语，把「谁做了什么」藏起来，在同一段里多处出现，即算毛病——用户读不到动作的主语，也读不到自己该做什么；单独出现不判。

> "The text hides who acts or drops the subject." —— humanizer / §B.11 Pattern 11
> "Every sentence needs a human subject doing something." —— stop-slop / structures.md Passive Voice

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-05 · 别把实时校验当默认

`component` · constraint · P2 · `form-design-patterns` · **有冲突**

**断言**：不要默认「边输入边校验、边报错」。实时行内校验打断用户的时机要么过早要么过晚，通常得到的是割裂的填写体验。

> "The problem with live feedback is that it interrupts users either too early or too late, which often results in a jarring experience." —— p.64

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-06 · 别用禁用提交按钮代替报错

`component` · constraint · P2 · `form-design-patterns` · **有冲突**

**断言**：不要用「提交按钮置灰」来阻止用户提交。既然能在用户预期的那一刻给出明确错误反馈，就没有理由禁用按钮、把控制权从他手里拿走。

> "As we’re providing users with clear feedback, when the user expects it, there’s no good reason to take control away from the user by disabling the button anyway." —— p.65

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-09 · 多数字段必填时改标可选

`component` · constraint · P2 · `form-design-patterns` · **有冲突**

**断言**：当多数字段本来就该必填时，改标**可选**字段（如「（可选）」），而不是给每个必填项加星号。

> "Thanks to the question protocol, most fields should be required, so we mark optional fields instead." —— p.81

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-07 · 对话框表单只放当前任务

`component` · constraint · P2 · `fluent2` · **有冲突**

**断言**：对话框里的表单只放与当前任务直接相关的字段；表单一长，人会忘记最初的任务情境。

> "Keep forms within dialogs focused and relevant to the main goal. If dialog forms are too long, people may forget the context of their initial task." —— Dialog / Forms in dialogs

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-11 · 多条 message bar 按严重度排

`component` · constraint · P2 · `fluent2` · **有冲突**

**断言**：同一页或同一容器堆叠多条 message bar 时，按严重度从高到低排：error、warning、success、informational，最严重的放在最上面。

> "There can be more than one message bar at the top of a page or content container. When stacking message bars, order them by type, from most critical to least, as follows:" —— Message bar / Layout / Stacking multiple message bars

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-13 · 空提示没换掉就别让提交

`component` · constraint · P2 · `designing-interfaces` · **有冲突**

**断言**：只要控件里还留着未被输入替换的提示文字，就应当禁用完成这一步的按钮。

> "As long as the prompt is still sitting untouched in the control, disable the button" —— p.398

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-05 · 选择和滚动别占撤销栈

`component` · constraint · P2 · `designing-interfaces` · **有冲突**

**断言**：选择、页面跳转、光标与滚动位置这类改变，一般不进撤销栈；按一次撤销应当退掉一次真正的改动。

> "The following kinds of changes are generally not undoable." —— p.301

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-07 · 月份用下拉，日与年用文本框

`component` · constraint · P2 · `uswds` · **有冲突**

**断言**：记得住的日期（生日、证件上的日期）拆成三段：月份用下拉列出月份名，日与年用文本框；不要把日或年也做成下拉。

> "Do provide text entry fields for day and year inputs, and the Select component for month." —— USWDS / Date of birth
> "Avoid the Select component for day or year." —— USWDS / Date of birth

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-14 · 404 页把错误码放小，别当主角

`layout` · constraint · P2 · `uswds` · **有冲突**

**断言**：404 页不要把错误码做成最显眼的内容；它属于辅助信息，正文要说清发生了什么、能去哪里。

> "Don't make the error code a prominent part of the page or get into too many details about what went wrong." —— USWDS / 404 page

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-14 · 公司的东西叫「我们」，用户的东西叫「你」

`copy` · constraint · P2 · `conversational-design` · **有冲突**

**断言**：代词跟着所属权走：属于公司创造的东西（某项功能、隐私政策）说「我们」，属于用户的东西（资料、购物车）说「你的」，只是体验的一部分则不必加所有格。

> "Things belonging to the company that created the system, such as a feature or privacy policy, are “ours.”" —— p.109

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-16 · 描述文字按 40 字符宽、三行以内写

`copy` · constraint · P2 · `strategic-writing-for-ux` · **有冲突**

**断言**：英文描述文字按「约 40 字符宽、三行以内」写：人扫读时一行只覆盖约 40 字符（三到六个词），段落超过三行，眼睛就不再逐词停留。

> "people using an interface will rapidly scan lines up to about 40 characters wide" —— p.72

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-17 · 评分卡按 50 字符、少于四行扣分

`copy` · constraint · P2 · `strategic-writing-for-ux` · **有冲突**

**断言**：按该书的评分卡，英文的简洁合格线是：文字不超过 50 字符宽、少于四行（即三行以内）；同一项里按钮不超过三个词。

> "three or fewer lines long and no more than 50 characters wide" —— p.136
> "Buttons have three or fewer words; text is less than 50 characters wide, less than four lines long" —— p.136

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WFD-11 · 填完再给反馈

`a11y` · constraint · P2 · `web-form-design` · **有冲突**

**断言**：行内反馈必须等到用户明确填完（例如离开该字段）才触发。不要在输入第一个字符时就报错——那等于把正在正常输入的人判成出错。

> "A much better approach is to only provide feedback when it’s clear someone is done providing an answer." —— p.251

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-03 · 同类页面布局一致，就能当记忆用

`a11y` · suggestion · `accessibility-for-everyone`

**断言**：同类页面之间保持布局一致，用户就能记住信息固定在页面的哪个区域，不必先把其他内容读完再去找。

> "Similarities in layout from one page to another help him remember the area of the page where he’ll find the information he wants" —— p.60

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-04 · 视觉杂乱与选项过多本身就是负担

`a11y` · suggestion · `accessibility-for-everyone`

**断言**：有学习障碍的人可能对视觉杂乱或过多选项特别敏感；减少无关元素与并列选项的数量，能直接降低这道门槛。

> "People with learning disabilities can be sensitive to visual clutter or too many options." —— p.25

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-07 · 图文叠压处要单独算对比

`a11y` · suggestion · `accessibility-for-everyone`

**断言**：对比不足不只发生在纯色背景上：文字压在纹理或图片上时同样会出现对比问题，而且往往比压在同色纯色块上更差。

> "contrast issues can also occur when text is on a textured background or on top of an image" —— p.68

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-08 · 对比不是越高越好

`a11y` · suggestion · `accessibility-for-everyone`

**断言**：对比既不能太低也不能太高：文字与背景的对比过高时，文字会显得在屏幕上跳动，对 scotopic sensitivity syndrome 的人尤其成问题。

> "if the contrast between text and background is too high, the text can appear to dance on screen" —— p.69
> "Avoiding contrast that is either too low or too high can feel like a difficult balancing act." —— p.69

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-09 · 把设计转成灰度再检查一遍

`a11y` · suggestion · `accessibility-for-everyone`

**断言**：把设计放到灰度里看，能很快判断文字与背景是否还分得开；这是原书引用的、在对比工具之前的快速检查法。

> "In grayscale, you can quickly see whether the text is readable against the background" —— p.69
> "Always put dark foregrounds against light backgrounds, and vice versa" —— p.516

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-10 · 术语深浅由受众决定

`a11y` · suggestion · `accessibility-for-everyone`

**断言**：语言的术语深浅由受众决定：面向懂行的专业读者，站点可以使用专业词；面向大众时，则以避开术语与缩写为宜。

> "different audiences dictate different levels of technicality in language." —— p.33

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-11 · 写得简单，机翻也更准

`a11y` · suggestion · `accessibility-for-everyone`

**断言**：把语言写简单不仅扩大受众，也很可能让自动翻译的结果更好。

> "Writing simply will broaden your audience—and chances are, it’ll make automatic translations better, too!" —— p.33

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-15 · 红绿色盲分不清红绿棕橙

`color` · suggestion · `accessibility-for-everyone`

**断言**：红绿色盲难以区分红、绿、棕、橙，也可能混淆蓝与紫。

> "They have difficulty distinguishing between reds, greens, browns, and oranges, and may confuse blue and purple hues." —— p.20

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## AF4-02 · 用颜色或图标回显输入是否有效

`component` · suggestion · `about-face-4`

**断言**：校验输入时，输入框可以用改变颜色或显示图标的方式，回显它对当前内容是否有效的估计。

> "the entry field could change colors or reveal an icon to reflect its estimate of the validity of the entered data" —— p.647

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## AF4-03 · 用 1:1 打印加指纹走查目标大小

`space` · suggestion · `about-face-4`

**断言**：判断点击目标够不够大，可以把界面按 1:1 打印出来，手指沾印泥逐一点过去；指纹越出目标边界，就该把目标放大。

> "If your fingerprints overlap the edges of your click targets, you probably should increase their size." —— p.594
> "print the screens at actual size, ink your fingertip with an ink pad, and run through your scenarios at a realistic speed." —— p.594

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ATOM-13 · 结构与数据分离

`system` · suggestion · `atomic-design`

**断言**：把模式的结构和喂给它的数据分开：改内容不动结构，改结构不必逐个实例改。

> "Decoupling pattern structure and data allows us to keep things DRY" —— p.67

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ATOM-14 · 变体要显式做出来

`system` · suggestion · `atomic-design`

**断言**：真实内容的极端变体要在系统里显式做出来——购物车一件与十件、标题很短与极长、管理员多几个按钮——系统才扛得住。

> "creating pages that account for these variations helps us create more resilient design systems" —— p.42
> "we need to concurrently account for the best situations and the worst" —— p.63

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## ATOM-16 · 单模式过载就拆

`system` · suggestion · `atomic-design`

**断言**：一个模式承担的职责太多就把它拆开；简单的组件更好测、更可复用，整个界面也更一致。

> "Burdening a single pattern with too much complexity makes software unwieldy." —— p.37
> "creating simple UI molecules makes testing easier, encourages reusability, and promotes consistency throughout the interface" —— p.37

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-01 · 类别排序服从论证目标

`dataviz` · suggestion · `better-data-visualizations`

**断言**：条形图的类别顺序不必按数值排。当你要就某一个国家或某一组国家做论证时，可以把它们排到图的一端。

> "I might sort the data so that the country or countries of interest are at one end of the graph." —— p.84

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-04 · 标签太长就转整张图

`dataviz` · suggestion · `better-data-visualizations`

**断言**：横轴标签太长时，最干净的做法是把**整张图**转九十度（条形改为横向），而不是把标签斜着排或缩写。

> "The most elegant solution is to simply rotate the entire graph. This still uses the same preattentive attribute—the length of the bars—but the axis labels are now aligned horizontally; they are easy to read with no effect on data comprehension." —— p.94

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## BDV-05 · 点少或时间离散就用条形

`dataviz` · suggestion · `better-data-visualizations`

**断言**：时间序列不一定用折线。两种情况优先用条形：数据点很少（比如只有五年），或时间间隔本身是离散的（比如「第一季度」）。

> "First, when there are few data points—for example, only five years—the extra ink in the five bars gives the graph more visual weight." —— p.102

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
