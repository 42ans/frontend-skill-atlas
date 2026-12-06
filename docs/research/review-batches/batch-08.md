# 复核批次 08/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## M3-02 · FAB 是「这个屏幕最重要动作」的位置

`component` · suggestion · `material3`

**断言**：FAB 代表屏幕上最重要的那个动作，作用是把关键动作放到伸手可及的位置。

> "represents the most important action on a screen. It puts key actions within reach." —— FAB / intro

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-03 · 图标按钮只做「打开」和「开关」两类事

`component` · suggestion · `material3`

**断言**：图标按钮用来在紧凑布局里显示动作，它主要承担两类事：打开某个东西（溢出菜单、搜索），以及可以开、关的二值切换（收藏、书签）。

> "represent opening actions such as opening an overflow menu or search, or represent binary actions that can be toggled on and off" —— Icon button / Usage

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-05 · 筛选 chip 是 checkbox 的紧凑替身

`component` · suggestion · `material3`

**断言**：filter chip 用标签或描述性的词来过滤内容，可以作为 toggle 按钮或 checkbox 的替代方案。

> "use tags or descriptive words to filter content. They can be a good alternative to toggle buttons or checkboxes." —— Chips / Filter chip

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-07 · 禁用的控件可以留着能聚焦

`component` · suggestion · `material3`

**断言**：默认情况下禁用的按钮不进入键盘焦点序列，而「soft-disabled」的仍可聚焦；工具栏这类场景会鼓励保留禁用项的可聚焦性，以提高它的可发现性。

> "Some use cases encourage focusability of disabled toolbar items to increase their discoverability." —— Buttons / Accessibility > Focusable and disabled

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-08 · 触摸目标是独立参数，不跟视觉一起缩

`space` · suggestion · `material3`

**断言**：视觉尺寸和触摸目标是两个分开的参数：组件可以做得更小，触摸区是否跟着缩小要单独决定，而缩小它是一次可选、显式的设置。

> "Small FABs can optionally further reduce their touch target." —— FAB / Usage > Sizes

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-10 · 静止态不占最高那两档

`depth` · suggestion · `material3`

**断言**：元素的静止状态可以落在 0 到 +3 这几个层级上，+4 与 +5 留给 hover、被拖动这类正在被交互的状态。

> "An element's resting state can be on levels 0 to +3, while levels +4 and +5 are reserved for user-interacted states" —— Elevation / hero 图注

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-11 · 档位故意少，才好逼出决策

`system` · suggestion · `material3`

**断言**：高度系统被故意限制在很少的几个档位上；这种刻意收窄意味着你得为界面的高度叙事做出明确取舍。

> "Material's elevation system is deliberately limited to just a handful of levels." —— Elevation / 首段

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-12 · 对话框就三段：标题、内容、动作

`component` · suggestion · `material3`

**断言**：对话框有三个可选部分：标题、主内容、动作按钮。

> "Dialogs have three optional sections: the headline title, the main content, and action buttons." —— Dialog / Usage

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## M3-14 · 字段下的帮助文本写「这会怎么用」

`copy` · suggestion · `material3`

**断言**：字段下面的 supporting text 用来补充这个输入框的信息，比如它会被怎么使用。

> "Supporting text conveys additional information about the input field, such as how it will be used." —— Text field / Usage > Supporting text

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-01 · 时长区间 200–500ms，不是某一个定值

`motion` · suggestion · `designing-interface-animation`

**断言**：界面动效不该共用一个固定时长；把时长控制在一个范围里，也就是 200ms 到 500ms。

> "keep them within the range of 200ms–500ms" —— p.74

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-02 · 小元素偏低段：200–350ms

`motion` · suggestion · `designing-interface-animation`

**断言**：涉及小元素或小幅变化的界面转场，时长偏向下限，大致在 200ms 到 350ms 之间。

> "Small UI transitions that involve smaller elements or small amounts of change tend to be on the lower end in the 200ms to 350ms range." —— p.74

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-03 · 大位移与复杂回弹偏高段：400–500ms

`motion` · suggestion · `designing-interface-animation`

**断言**：覆盖大段空间的位移，以及使用复杂回弹的动效，时长通常落在区间高端，约 400ms 到 500ms。

> "Larger motion that covers a lot of ground" —— p.74
> "motion that uses complex bounce transitions usually ends up on the higher end of this range, around 400ms to 500ms" —— p.74

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-06 · linear 读作机械，不传递物体信息

`motion` · suggestion · `designing-interface-animation`

**断言**：全程匀速的 linear 缓动看起来机械，几乎不传递关于物体本身的任何信息。

> "The bottom square, with its linear easing, looks more mechanical and offers little information about the object itself." —— p.39

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-07 · ease-in-out 是自然的默认

`motion` · suggestion · `designing-interface-animation`

**断言**：慢入慢出在数字工具里就对应各种 ease-in-out 变体，这也是界面动效最自然的默认形态。

> "With digital tools, slow in and slow out equates to variations of ease-in-out easing" —— p.54

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-08 · 入场用 ease-out

`motion` · suggestion · `designing-interface-animation`

**断言**：起步快、临近结束才减速的 ease-out 曲线，适合入场类动效。

> "the curve above indicates an animation that starts quickly and slows down as it reaches the end of the animation" —— p.41
> "That also means it’s a variation of ease-out style easing." —— p.41

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-11 · 没目的就删或重设计

`motion` · suggestion · `designing-interface-animation`

**断言**：盘点现有动效时，找不到可定义目的的那一条，应当考虑删掉，或者重新设计到有明确目的。

> "If there’s no definable purpose for an animation to be there, consider eliminating or redesigning it" —— p.179

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-17 · 变幅要能被察觉又不致迷失

`motion` · suggestion · `animation-at-work`

**断言**：变化幅度有两个失败端：整屏瞬时替换会让人失去方位感，幅度太小的变化则完全不会被察觉。设计要做的是把变化放进「能被看见、又不至于让人找不到自己」的那一段。

> "The web remains largely cut-driven, much to our users’ detriment. User interfaces lack faces, hands, and other cues. Sweeping screen changes can be disorienting, while smaller changes might go unnoticed entirely." —— p.14

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-18 · 消除突变的目的是不切上下文

`motion` · suggestion · `animation-at-work`

**断言**：动画的真正用途是让用户继续想着任务本身，而不必把注意力切换到界面这一层。判据很具体：屏幕上还有没有「突然」的视觉跳变。

> "By eliminating sudden visual changes, animation lessens the chance that the user is surprised." —— p.17

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-20 · 过渡要一次交代三个方位

`motion` · suggestion · `animation-at-work`

**断言**：在任务流步骤之间、或信息架构层级之间切换时，过渡动画应当一次给出三个方位：用户从哪来、要去哪、此刻在哪。

> "Using a transition between changes in task flow or locations in information architecture ideally reinforces where the user has been, where they are going, and where they are now in one fell swoop." —— p.25

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-21 · 补充内容先看用户视线在哪

`motion` · suggestion · `animation-at-work`

**断言**：提示、下拉、浮层这类补充内容出现时，先判断用户此刻的视线是否落在出现的位置。落在，动画只需顺滑；不在，动画再加也看不见，必须另想办法把注意力引过去。

> "Remember that these animations need to respect the user’s Cone of Vision" —— p.26

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-22 · 先有动画规则再有单条动效

`motion` · suggestion · `animation-at-work`

**断言**：界面动效只有在服从一套事先定好的规则时才最好——先有「动画语言」（缓动、时长、可动属性），再有具体某一条动效。顺序反了，做出来的是一堆各自合理的片段。

> "UI animation works best when it conforms to predetermined sets of rules." —— p.51

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-25 · 状态改变前先给预备

`motion` · suggestion · `the-illusion-of-life`

**断言**：元素要改变状态之前，先给一个方向相反的短暂预备：按下前先微抬、弹出前先压缩、向右飞入前先向左带一点。用户在变化发生之前就先预期到了它。

> "Before a man runs, he crouches low, gathering himself like a spring, or, the reverse, he draws back in the opposite direction, raising his shoulders and one leg, as he aims himself at the place of the next activity." —— p.56

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-CL-01 · Web 色值优先用 HSL

`color` · suggestion · `refactoring-ui`

**断言**：做 Web 时优先用 HSL 来表达颜色：设计软件里更常见的是 HSB，但浏览器只支持 HSL。

> "HSB is more common than HSL in design software, but browsers only understand HSL" —— p.141
> "if you’re designing for the web, HSL should be your weapon of choice" —— p.141

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-CL-02 · 灰色备 8–10 级

`color` · suggestion · `refactoring-ui`

**断言**：灰色的档位在实践中需要 8 到 10 个，而不是三四个——三四档听起来足够，很快就会想要「比第 2 档深一点、又比第 3 档浅一点」的那一档。

> "In practice, you want 8-10 shades to choose from" —— p.144

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-CL-03 · 色阶预先固定，不临时算

`color` · suggestion · `refactoring-ui`

**断言**：需要某个颜色的深浅变体时，不要用 `lighten` / `darken` 这类预处理器函数临时算，而是预先定义一组固定色阶，工作时直接从里面挑。

> "define a fixed set of shades up front that you can choose from as you work" —— p.148
> "choose from a set of 8-10 shades picked out ahead of time" —— p.29

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-CL-04 · 明度越偏 50%，饱和度越要加

`color` · suggestion · `refactoring-ui`

**断言**：在 HSL 里，亮度离 50% 越远，越需要提高饱和度；不这么做，同一色的最浅档与最深档就会看起来被冲淡了。

> "you need to increase the saturation as the lightness gets further away from 50%" —— p.152

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-CL-07 · 灰的冷暖靠掺一点饱和

`color` · suggestion · `refactoring-ui`

**断言**：想让灰偏冷，就往里掺一点蓝；想偏暖，掺一点黄或橙——明度不动，只加少量饱和。

> "If you want your greys to feel cool, saturate them with a bit of blue" —— p.159

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-CL-08 · 渐变的两个色相别隔太远

`color` · suggestion · `refactoring-ui`

**断言**：做背景渐变时，两个端点色的色相相差控制在约 30 度以内；跨度越大，中段越容易混出不想要的色。

> "use two hues that are no more than about 30° apart" —— p.229

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-CL-09 · 亮色要手挑，别用半透明白叠

`color` · suggestion · `refactoring-ui`

**断言**：需要一个更亮的版本时，亮色要手动挑选，不要用半透明白叠出来。

> "Choose the lighter color by hand instead of using a semi-transparent white for best results" —— p.176

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-CL-10 · 背景图案与底的对比要很低

`color` · suggestion · `refactoring-ui`

**断言**：背景与图案之间的对比要保持很低，以保证可读性。

> "Keep the contrast between the background and the pattern pretty low to ensure readability" —— p.230

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
