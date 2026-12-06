# 复核批次 12/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## VOICE-02 · 分界在能否回应情境

`copy` · suggestion · `conversational-design`

**断言**：文档与对话的分界线是「能否回应情境」：能对具体处境作出恰当回应，才像对话伙伴；对所有人说同一句话的系统不是。

> "The ability to respond to context is the fundamental difference between documents and conversation." —— p.39

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-03 · 先问聊天是否真的更省事

`copy` · suggestion · `conversational-design`

**断言**：做对话界面之前先问一句「它是否真的让生活更简单」。聊天会把预期抬高：人和机器在「交谈」，却未必在「合作」，很多场景比直接浏览更别扭。

> "Before rushing to chat, consider whether it really will make life easier." —— p.82

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-04 · 界面不是用户的同辈

`copy` · suggestion · `conversational-design`

**断言**：界面用用户的词，是为了让用户听懂，不是把自己写成用户的同辈。目标是「对用户有意义、唤起对的联想」，不是听起来像顾客。

> "The goal isn’t to sound like a customer; your interface isn’t a peer." —— p.90

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-06 · 只在第一次好笑的俏皮话

`copy` · suggestion · `conversational-design`

**断言**：俏皮话的分寸由重复次数决定：只出现一次的地方可以有趣；每次都要经过的交互里，同一个玩笑第二次就变成摩擦。原书把这类交互形容成「第一次讨喜，重复几次后越来越刺耳」。

> "an interaction that’s only delightful the first time, then increasingly grating through repetition" —— p.71

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-07 · 语气看三样：界面、用户、场景

`copy` · suggestion · `writing-is-designing`

**断言**：定语气要同时看三样：界面（想让人做什么、想传达什么情绪、它像个什么样的人）、用户（他此刻带着什么情绪）、场景（这条消息出现之前发生了什么）。

> "three main factors to consider: the interface, the user, and the scenario" —— p.161

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-08 · 找角色的真人对应物

`copy` · suggestion · `conversational-design`

**断言**：定语气不要从形容词或名人开始，而是找出「你在用户生活里扮演的那个角色」在现实中对应谁——房产经纪、领位员、修车师傅——再按那个人的说话方式收敛语言。

> "just figure out the actual human analog for the role you play in the lives of your audience" —— p.94

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-09 · 声音稳定，语气可变

`copy` · suggestion · `strategic-writing-for-ux`

**断言**：声音是整段体验里一致的、可辨认的用词选择；语气是这同一副声音在不同部位的波动。用户应该听得出这是同一个声音，只是此刻的情绪不同。

> "Tone is the variability in that voice from one part of the experience to another" —— p.33

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-10 · conversational 不是一种口音

`copy` · suggestion · `strategic-writing-for-ux`

**断言**：「UX 文案要对话式」指的是用户能认出自己正在和这段文字互动，并不指定某一种声音或语气——不是「随便聊」，也不是「folksy」。

> "when I write that UX text should be conversational, I am not specifying a voice or tone" —— p.51

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-11 · 说得顺，不等于读得顺

`copy` · suggestion · `strategic-writing-for-ux`

**断言**：有些话在口语里常见、也够「对话式」，写下来却不好读。从对话稿转成界面文字时要按阅读重排，而不是照抄。

> "Some spoken words, although common and conversational, aren’t easy to read" —— p.56

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## VOICE-13 · 清晰 > 简洁 > 人情味

`copy` · suggestion · `writing-is-designing`

**断言**：声音原则有优先级：先清晰，再简洁，最后才是人情味。三者冲突时，人情味让位——品牌声音的决定不该牺牲清晰。

> "in order of importance: be clear, concise, and human" —— p.138
> "Brand voice decisions should never sacrifice clarity." —— p.139

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WFD-10 · 只校验用户不确定的字段

`component` · suggestion · `web-form-design`

**断言**：行内校验只该给用户**无法确定答案**的字段（用户名是否被占用、密码强度够不够），不要给姓名、地址这类他必然知道的字段。全量实时确认只会变成干扰。

> "Use inline validation to help people with answers they aren’t guaranteed to know. I know my name, so there’s no need to validate it for me!" —— p.251

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WFD-13 · 能推断就别问

`component` · suggestion · `web-form-design`

**断言**：逐题盘查表单：删掉并非必要的字段，或挪到更合适的时机再问，或改成自动推断。每多问一题，用户都要先解析问题、组织答案、再在给定控件里输入。

> "Being vigilant about every question you ask allows you to remove questions that are not absolutely necessary, or can be asked at a better time or place, or can be inferred automatically." —— p.260

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## YW-01 · 褒贬词别用反

`copy` · suggestion · `yaowen-jiaozi-2012`

**断言**：词自带褒贬。「典范」是拿来夸的，「典型」才是中性的归类。把褒义词用在本该批评的事上，读者先愣一下，然后怀疑你是不是在反讽。

> "其中“典范”一词使用不当，应为“典型”" —— 2012-07 p.404

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## CLREQ-04 · 点号不进首、开引号不结尾

`typography` · constraint · P0 · `clreq`

**断言**：点号（逗号、句号、顿号、分号、冒号、问号、叹号）、结束引号、结束括号、结束书名号、连接号、间隔号、分隔号不应出现在行首；开始引号、开始括号、开始书名号不应出现在行尾。

> "should not appear at the line start. Opening quotation marks, opening parentheses, and opening angle brackets should not appear at the line end." —— 6.1.1 Prohibition rules for line start and line end（p.74）

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## DATA-01 · 条形图要有零基线

`dataviz` · constraint · P0 · `storytelling-with-data`

**断言**：条形图的数值轴要从零开始。眼睛比较的是条形的端点，轴不从零起就会得到虚假的视觉对比。

> "it is important that bar charts always have a zero baseline" —— p.66
> "The rule we’ve illustrated here is that bar charts must have a zero baseline." —— p.68

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-01 · 焦点样式可以换，不能删

`a11y` · constraint · P0 · `inclusive-design-patterns`

**断言**：浏览器默认的焦点样式可以被替换，但绝不能只删掉而不提供替代。

> "You can replace these default styles, but you should never just remove them." —— p.62

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-03 · 只给读屏看的文字怎么藏

`a11y` · constraint · P0 · `inclusive-design-patterns`

**断言**：只想隐藏视觉呈现、仍要读屏播报的文字，不能用 display:none、visibility:hidden、height:0 或 width:0 来藏——那会把它在视觉和听觉上一起抹掉。

> "Using display: none;, visibility: hidden;, height: 0; or width: 0; wouldn’t work — it would make the span unavailable both visually and aurally." —— p.84

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-05 · 每个交互元素都要有名字

`a11y` · constraint · P0 · `inclusive-design-patterns`

**断言**：所有交互元素都应带有可访问名称，否则辅助技术无法解释并播报它是什么。

> "All interactive elements should have an accessible name so they can be interpreted and communicated in assistive technologies." —— p.166

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-14 · 按钮就用 button 元素

`a11y` · constraint · P0 · `inclusive-design-patterns`

**断言**：页面上的按钮应当用 `<button>` 元素实现；用 div 或 span 加点击事件拼出来的按钮不可聚焦，也不能用键盘操作。

> "The <div> element, unlike the purpose-built <button> element, is not (in its current form) focusable or operable by keyboard." —— p.18

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-16 · 输入控件要有绑定的标签

`a11y` · constraint · P0 · `inclusive-design-patterns`

**断言**：每个输入控件都要有关联的 `<label>`：用 `for` 指向控件的 `id`，或把控件包在 `label` 里；`for` 与 `id` 的字符串要一致，id 应当唯一。

> "The standard way to achieve this is by using a <label> element, which takes a for attribute." —— p.268

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-17 · placeholder 不能当标签

`component` · constraint · P0 · `inclusive-design-patterns`

**断言**：placeholder 不能独自承担字段标签的职责，只能用来提供补充信息。

> "the placeholder is not a labeling method by itself and should only be used to provide supplemental information." —— p.269

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IDP-21 · 链接文字要能脱离上下文读

`copy` · constraint · P0 · `inclusive-design-patterns`

**断言**：每个链接的文字应当在脱离上下文后仍然说明它指向哪里——读屏会把链接单独聚成列表，只说「了解更多」「Buy Now」等于没有标签。

> "each link has an entirely meaningless label when taken out of context" —— p.94
> "we should remedy this with some visually hidden text, placed within the link" —— p.212

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IMO-18 · LCP 预算 2.5 秒

`perf` · constraint · P0 · `image-optimization`

**断言**：把 LCP 当硬预算：首屏最大内容必须在页面开始加载后的 2.5 秒内绘制。首屏图片的加载与渲染不能靠「晚点再加载」来赌。

> "To provide a good user experience, lcp should occur within 2.5 seconds of when the page first starts loading." —— p.465

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-14 · 屏幕闪烁不超过每秒三次

`motion` · constraint · P0 · `designing-interface-animation`

**断言**：屏幕闪烁不超过每秒三次；超过这个阈值，有可能诱发癫痫。

> "Don’t flash the screen more than three times a second." —— p.239

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-CL-05 · 正文对比度 4.5:1，大字 3:1

`color` · constraint · P0 · `refactoring-ui`

**断言**：正文（约 18px 以下）与其背景的对比度至少 4.5:1，较大文字的对比度至少 3:1。

> "normal text (under ~18px) has a contrast ratio of at least 4.5:1, and that larger text has a contrast ratio of at least 3:1" —— p.162
> "all readers struggle with low-contrast text, especially if they’re using old displays or sitting in bright sunlight." —— p.68
> "This frees you up to use slightly lower-contrast colors" —— p.69

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-02 · 表单顺序由 DOM 决定

`a11y` · constraint · P0 · `uswds`

**断言**：表单控件在 HTML 里的顺序要与屏幕上一致；不要用 CSS 把它们挪到别的位置。

> "Don't control element order with CSS. Display form controls in the same order in the HTML as they appear on screen." —— USWDS / Form

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## WCAG-08 · 一秒闪三次是硬上限

`a11y` · constraint · P0 · `wcag`

**断言**：页面内容不得包含每秒超过三次的闪烁，除非它同时低于通用闪光阈值（够暗，或闪烁面积够小）；饱和红色闪烁另有更严的判定，必须单独复核。

> "The intent of this success criterion is to allow users to access the full content of a site without inducing seizures due to photosensitivity." —— SC 2.3.1 Three Flashes or Below Threshold
> "People are even more sensitive to red flashing than to other colors, so a special test is provided for saturated red flashing." —— SC 2.3.1 Three Flashes or Below Threshold

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-01 · 减少动效的选项要先于动画出现

`a11y` · constraint · P1 · `accessibility-for-everyone`

**断言**：减少动效的选项必须在任何动画发生之前就呈现给用户；动画开始之后才出现、或者藏在设置深处的选项，起不到它的作用。

> "In order to be effective, the option to reduce motion should be presented to users before any animation happens." —— p.27

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-02 · 轮播的推进由访客决定

`a11y` · constraint · P1 · `accessibility-for-everyone`

**断言**：自动推进内容的轮播必须让访客自己决定何时翻到下一张；不想被推着走的访客，要能停住这个自动推进。

> "If you really must use a carousel, give visitors control over when the next slide advances." —— p.64
> "Auto-advancing doesn’t allow someone to finish reading content if they have difficulties, or if they’re distracted." —— p.64

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## A11Y-05 · 表单页不能无预警超时

`a11y` · constraint · P1 · `accessibility-for-everyone`

**断言**：要求访客输入内容时，页面不应在没有预警的情况下超时；如果超时是出于安全考虑，时长应当允许用户按自己的需要调整。

> "we shouldn’t allow the page to time-out without warning." —— p.65
> "If this is a security concern, give people the option to customize the timing to suit their needs." —— p.65

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
