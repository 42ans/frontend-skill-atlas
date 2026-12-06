# 复核批次 22/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## MIM-05 · 表单要接受多种格式

`component` · constraint · P2 · `designing-with-the-mind-in-mind`

**断言**：电话、卡号、日期这类格式化输入要接受多种写法（含空格与分隔符），在提交时归一化解析；不要只接受连续无分隔的数字。

> "Forms presented in software and Web sites should accept credit card numbers, social security numbers, phone numbers, and so on in a variety of different formats and parse them into the internal format." —— Ch.8 / We Seek and Use Visual Structure

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MIM-07 · 闪烁提醒不超过半秒

`component` · constraint · P2 · `designing-with-the-mind-in-mind`

**断言**：用抖动或闪烁把注意力拉回某处时必须短促：约四分之一到半秒即止，绝不能让动效持续循环。

> "Therefore, if wiggling or blinking is used, it should be brief—it should last about a quarter- to a half-second, no longer." —— Ch.10 / Our Peripheral Vision is Poor

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MIM-08 · 菜单项位置不得变动

`layout` · constraint · P2 · `designing-with-the-mind-in-mind`

**断言**：菜单、列表与图标面板中的项目顺序必须固定。不要按使用频率动态重排、也不要因为「更常用」而移位。

> "That is why applications should never move items around in menus, lists, or pallets. Doing that prevents users from learning item positions, thereby dooming them to search linearly forever." —— Ch.10 / Our Peripheral Vision is Poor

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MIM-09 · 多行正文不许居中或右对齐

`typography` · constraint · P2 · `designing-with-the-mind-in-mind`

**断言**：多行正文不要居中或右对齐，应当左对齐，让每行起点保持同一水平位置。

> "If text is centered or right-aligned, each line of text starts in a different horizontal position. Automatic eye movements, therefore, take our eyes back to the wrong place, so we must consciously adjust our gaze to the actual start of each line." —— Ch.11 / Reading is Unnatural

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MIM-11 · 模式必须有显眼的持续反馈

`component` · constraint · P2 · `designing-with-the-mind-in-mind`

**断言**：尽量不要有模式；如果必须有（编辑/预览、多选、批量操作、危险操作确认），就要在界面上持续、醒目地显示当前处于哪个模式。

> "Because of the problem of mode errors, many user-interface design guidelines say to either avoid modes or provide strong feedback about which mode the system is in." —— Ch.12 / Our Attention is Limited; Our Memory is Imperfect

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-09 · 默认的 ease 要显式覆盖

`motion` · constraint · P2 · `designing-interface-animation`

**断言**：不给动画或过渡指定缓动，CSS 会替你套上默认的 ease；那不一定是你想给这条动效的曲线。

> "And this default is a variation of slow in and slow out." —— p.55
> "Of course, that may not be the slow in and slow out that you want for your animation" —— p.55

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-12 · 单纯讨喜不算目的

`motion` · constraint · P2 · `designing-interface-animation`

**断言**：唯一不被允许的目的，是「单纯为了讨喜」；只为提高好感而加的动效，通常适得其反。

> "An animation you add solely to increase delight usually does exactly the opposite from the user’s perspective." —— p.63

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-19 · 别要求同时追踪两处运动

`motion` · constraint · P2 · `animation-at-work`

**断言**：不能要求用户同时盯住屏幕两端各自独立运动的两样东西；也不要把关键信息只寄在周边视野的颜色变化上。这两件事在知觉上不成立，不是「不够醒目」的问题。

> "a person cannot focus on two independently moving objects on opposite sides of a screen at the same time" —— p.19

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-23 · 退场也要动效

`motion` · constraint · P2 · `animation-at-work`

**断言**：一个信息元素是动画着进场的，那么它离开时也必须动画着离开，不能直接消失。

> "When a piece of information animates onto the screen, it should also animate as it leaves the screen." —— p.63

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-24 · 加载顺序不能倒置

`motion` · constraint · P2 · `animation-at-work`

**断言**：用户只应该看到「加载中 → 已加载」这个顺序，未加载的空白状态一次都不能露出来。

> "We must ensure that users always see loaded states in the correct order—loading to loaded—and never see the unloaded state." —— p.66

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-26 · 位移走弧线，别用直线补间

`motion` · constraint · P2 · `the-illusion-of-life`

**断言**：两个位置之间的位移不要用直线插值补间走完，路径要带弧度。走直线的中间帧把动作的要害全部杀掉了。

> "Drawings made as straight inbetweens completely kill the essence of the action." —— p.67

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-27 · 次要动效必须从属主动作

`motion` · constraint · P2 · `the-illusion-of-life`

**断言**：同一屏里只能有一个主动作反馈，其余动效（hover、装饰、环境动效）一律从属。次要动效一旦更有趣、更抢眼，或与主反馈相互冲突，那它就是选错了，或者摆放位置错了。

> "When this extra business supports the main action, it is called a Secondary Action and is always kept subordinate to the primary action. If it conflicts or becomes more interesting or dominating in any way, it is either the wrong choice or is staged improperly." —— p.68

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## PUNCT-01 · 联结词前不用顿号

`typography` · constraint · P2 · `tushu-bianji-jiaodui-shouce`

**断言**：顿号隔的是并列词语。联结词（以及、并、并且、还有、尤其、特别是、甚至）不是并列项，它前面用顿号就错了，该用逗号。

> "该联结词前不用顿号，而用逗号。" —— p.83

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## PUNCT-02 · 省略号旁不再挂点号

`typography` · constraint · P2 · `tushu-bianji-jiaodui-shouce`

**断言**：省略号自己就表示停顿与未尽，前后再加点号是重复。句中的省略号前后点号都要删；「等」「等等」「之类」与省略号也只能留一个。

> "句中省略号前后的点号都应删去。" —— p.97

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## PUNCT-03 · 省略号写六个点

`typography` · constraint · P2 · `tushu-bianji-jiaodui-shouce`

**断言**：中文的省略号是两个三连点，占两个字位，写作「……」。一个点「…」和三个半角句点「...」都不是中文省略号。

> "在文句上表示意思未完，用两个三连点" —— p.104

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## PUNCT-04 · 数值范围用浪纹线或一字线

`typography` · constraint · P2 · `tushu-bianji-jiaodui-shouce`

**断言**：表示数值范围用一字线「—」或浪纹线「～」。写成两字线「——」就变成了破折号，写成半字线「-」就变成了连字符——两者都不表范围。

> "浪纹线：连接相关的阿拉伯数字或代表数量的字母，表示数值范围。" —— p.101

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## PUNCT-05 · 一句里不用两个冒号

`typography` · constraint · P2 · `tushu-bianji-jiaodui-shouce`

**断言**：一个句子里只能有一个冒号。第二个冒号说明这里其实有两层结构，第一层应该用句号断开。

> "在一个句子里不能出现两重冒号。" —— p.89

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## PUNCT-06 · 问号在前，叹号在后

`typography` · constraint · P2 · `tushu-bianji-jiaodui-shouce`

**断言**：问号与叹号并用时，问号在前：「？！」。写成「！？」是错的。

> "正确的用法应是问号在前，叹号在后，因为表示强烈疑问的句子首先应是疑问句。" —— p.88

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-LY-05 · 百分比只给确实要缩放的东西

`layout` · constraint · P2 · `refactoring-ui`

**断言**：不要用百分比给元素定尺寸，除非你确实希望它跟着一起缩放。

> "don’t use percentages to size something unless you actually want it to scale" —— p.87

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-SP-06 · 尺寸只从一张事先定好的值表里取

`space` · constraint · P2 · `refactoring-ui`

**断言**：应把尺寸限制在一组事先定义好的值里，而不是每次需要时去挑任意值。

> "limit yourself to a constrained set of values, defined in advance" —— p.70
> "Then try the values on either side (12px and 24px) for comparison." —— p.30

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-02 · 不按设备拆分内容

`layout` · constraint · P2 · `responsive-web-design`

**断言**：不要把内容按设备拆成多套「专为某设备优化」的体验。为每类设备另做一套界面，是不可持续的——不是贵，是走不通。

> "But I do think fragmenting our content across different “device-optimized” experiences is a losing proposition, or at least an unsustainable one." —— p.13

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-06 · 百分比内边距的除数是元素自身宽度

`layout` · constraint · P2 · `responsive-web-design`

**断言**：用百分比设置元素内边距时，比例的分母（context）是**元素自身的宽度**，不是它容器的宽度。百分比外边距的分母才是容器宽度。

> "When setting flexible padding on an element, your context is the width of the element itself." —— p.42

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-07 · 别把设计稿像素直接搬进 CSS

`layout` · constraint · P2 · `responsive-web-design`

**断言**：做流式布局时不要把手里的设计稿像素值直接译成 CSS；要看的是元素与容器之间的比例关系。

> "we need to break our habit of translating pixels from Photoshop directly into our CSS, and focus our attention on the proportions behind our designs." —— p.48

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-08 · width 100% 与 max-width 100% 不是一回事

`layout` · constraint · P2 · `responsive-web-design`

**断言**：`max-width: 100%` 让图片永远不超过容器宽度；`width: 100%` 强制图片始终撑满容器。二者不可混用——后者会把小图放大到糊。

> "Whereas max-width: 100% instructs our images to never exceed the width of their containers, width: 100% forces our images to always match the width of their containing elements." —— p.56

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-12 · 先查特性支持再写查询

`layout` · constraint · P2 · `responsive-web-design`

**断言**：使用某个媒体查询特性（`pointer`、`hover`、`resolution`、`prefers-*` 等）之前，先查清目标设备与浏览器到底支持到什么程度，并据此实测。

> "The moral of this story? Research your target devices and browsers thoroughly for the query features they do support, and test accordingly." —— p.86

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-16 · 媒体查询本身不等于响应式

`layout` · constraint · P2 · `responsive-web-design`

**断言**：只叠加媒体查询并不等于响应式设计。查询必须架在可伸缩的布局（流式网格、弹性媒体）之上；否则它只是给固定宽度换了几个断点。

> "However, media queries alone do not a responsive design make." —— p.108

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-21 · 屏幕尺寸不等于带宽

`layout` · constraint · P2 · `responsive-web-design`

**断言**：不要把屏幕尺寸直接当成可用带宽的依据；按尺寸裁剪资源（给大屏发大图、给小屏发小图）是有风险的做法。

> "I mention these enhancements not because they’re necessarily the right approach; in the age of portable 3G hotspots and wifi-enabled phones, it can be dangerous to automatically equate a screen’s dimensions with the bandwidth available to it." —— p.145

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-12 · 举报入口逐条可用，但不铺满

`component` · constraint · P2 · `designing-social-interfaces`

**断言**：颗粒度很细的内容流里，举报入口必须逐条可用，但不能让屏幕上铺满一行行「举报」链接或小旗子。

> "the Report Abuse affordance must be made available individually for each item, without overwhelming the screen" —— p.525

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-15 · 举报入口的措辞全站统一

`copy` · constraint · P2 · `designing-social-interfaces`

**断言**：举报链接的用词要全站一致，不要一处写「举报」、一处写「Flag」、一处写「反馈」。

> "Use consistent terminology for labeling the report link" —— p.525

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-18 · 关注与取关的提醒要留体面

`copy` · constraint · P2 · `designing-social-interfaces`

**断言**：系统提醒关注与取关时，对双方都要留余地，不能制造尴尬或社交失误。

> "it must be graceful in how the system alerts both the user and the recipient of the follow or unfollow" —— p.452

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
