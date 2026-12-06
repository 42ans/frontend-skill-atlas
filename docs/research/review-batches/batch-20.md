# 复核批次 20/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## FDP-03 · 行内错误信息放在字段上方

`component` · constraint · P2 · `form-design-patterns`

**断言**：字段级（行内）错误信息要放在该字段的**上方**，紧贴字段，而不是塞在字段下方或甩到表单顶部。

> "We need to put the relevant error message just above the field." —— p.58

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-07 · 错误文案不要写 Please

`copy` · constraint · P2 · `form-design-patterns`

**断言**：错误信息不要在开头加「Please」这类客套话。它既拖慢阅读，又暗示这件事有得选。

> "Avoid pleasantries, like starting each error message with “Please.”" —— p.67

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-10 · 多控件成组必须用 fieldset

`a11y` · constraint · P2 · `form-design-patterns`

**断言**：多个控件构成一组（单选组、复选组、地址块）时，必须用 `fieldset` 包裹整组，并由 `legend` 说明这一组在问什么。

> "To group multiple controls, we must wrap them in a fieldset." —— p.87

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-12 · 最后一步按钮写清动作

`component` · constraint · P2 · `form-design-patterns`

**断言**：多步流程最后一步的按钮文案要写明具体动作（如「下单」「确认预订」），而不是泛泛的「提交」「下一步」。

> "As this is the final step in the flow, the button’s text should be set to “Place order” or similar." —— p.110

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-13 · 组级错误注入 legend

`a11y` · constraint · P2 · `form-design-patterns`

**断言**：单选组、复选组这类整组出错时，错误信息应注入该组的 `legend` 内（或用 `aria-describedby` 关联到 `fieldset`），让视力用户与读屏用户都能知道。

> "We can effectively use the same error pattern by injecting the error <span> inside the legend." —— p.189

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-14 · 整组无效时 aria-invalid 加在 fieldset

`a11y` · constraint · P2 · `form-design-patterns`

**断言**：整组控件无效时，`aria-invalid` 应加在 `fieldset` 上，而不是加在单个 radio 或 checkbox 上。

> "Putting it directly on the radio button would be incorrect here, because it’s not the individual input that’s invalid — it’s the group." —— p.191

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-15 · 登录标签写清接受哪些账号

`copy` · constraint · P2 · `form-design-patterns`

**断言**：登录表单的账号字段如果同时接受用户名和邮箱，标签就要写成「用户名或邮箱地址」这种明确形式，不要让用户猜该填哪个。

> "the label should be “Username or email address” — don’t make users guess." —— p.204

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-16 · 提交按钮是最后一个可交互项

`component` · constraint · P2 · `form-design-patterns`

**断言**：提交按钮应当是表单里最后一个可交互元素。次要链接（忘记密码、返回、条款）放到表单**之前**，不要放在按钮之后。

> "The submit button should be the last interactive element in the form because that’s what users expect." —— p.217

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-17 · 搜索框也要有（可隐藏的）标签

`a11y` · constraint · P2 · `form-design-patterns`

**断言**：搜索框即使视觉上不显示标签，也必须保留一个供读屏读取的标签；不能让用户先跳到按钮去猜这个框是搜什么的。

> "But you should still include a label for screen reader users: they shouldn’t have to skip ahead to the button in the hope that its label provides a clue." —— p.270

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-19 · 筛选别一选就自动提交

`a11y` · constraint · P2 · `form-design-patterns`

**断言**：筛选表单不要在选项变化时立刻自动提交（尤其是单选/复选组）：键盘用户将无法用方向键在组内移动而不触发提交。

> "As a result, keyboard users won’t be able to move from one radio button to another without the form being submitted." —— p.296

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FDP-20 · 上传控件的标签不要随文件名改

`a11y` · constraint · P2 · `form-design-patterns`

**断言**：文件上传控件的标签要始终描述这个控件本身（「上传发票」），不要随着已选文件名去改写标签文案。

> "Updating the label to reflect the input’s value is confusing because the label should describe the input and remain unchanged." —— p.321

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-01 · 分裂按钮的主操作不重复进菜单

`component` · constraint · P2 · `fluent2`

**断言**：分裂按钮的主操作就是按钮标签本身；菜单只放其余相关动作，不要再把主操作列一遍。

> "The dominant action should not be repeated in the menu." —— Button / Types / Split button

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-03 · Close、Cancel、Dismiss 按结果选词

`component` · constraint · P2 · `fluent2`

**断言**：Close 只收起表面、不改任务状态；Cancel 中止任务并丢弃未保存改动；Dismiss 关闭且以后不再提醒。三者按结果选词，不能混用。

> "Don’t confuse Close with Cancel." —— Button / Content / Buttons to end a task
> "closing a dialog, drawer, or window, with no effect on the state of the task in progress." —— Button / Content / Buttons to end a task

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-06 · 对话框里不要再开对话框

`component` · constraint · P2 · `fluent2`

**断言**：不要在对话框上再叠一个对话框；对话框里的动作应把人推向下一步，而不是再开一层。

> "Don’t nest dialogs. Selecting an action in a dialog should move people forward in their workflow." —— Dialog / Accessibility / Nesting dialogs

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-13 · 面包屑是层级，不是足迹

`component` · constraint · P2 · `fluent2`

**断言**：面包屑显示站点的层级结构，不显示本次会话的浏览历史；同一页面只呈现最明显、最常用的那条上级路径。

> "Show the hierarchical structure of a site, not the history of pages traversed in a particular session, which may vary." —— Breadcrumb / Content / Show hierarchy, not history

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-16 · 不确定进度条别在半途硬切

`motion` · constraint · P2 · `fluent2`

**断言**：不确定进度条不要在半途硬切成确定状态；如果剩余时间很短，先走完当前动画周期再切换。

> "If there’s very little time left, complete an animation cycle before transitioning from the loading state. Don’t interrupt an indeterminate progress bar in the middle of an animation." —— Progress bar / Behavior / Determinate and indeterminate

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-17 · 提示条只放补充信息，不放必需内容

`component` · constraint · P2 · `fluent2`

**断言**：提示条用于「有用但非必需」的纯文本说明；必需信息该放在常驻可见处（我们的推断：原文只限定用途，没有说不许）。

> "Tooltips should be used to provide helpful but non-essential, plaintext information." —— Fluent 2 — Tooltip

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-18 · 短暂提示不承载必须看到的信息

`component` · constraint · P2 · `fluent2`

**断言**：短暂提示会自动消失，只用于有用但非关键的反馈；用户必须看到才能完成任务的信息，不要放进去。

> "Toasts are temporary surfaces. Use them for information that's useful and relevant, but not critical." —— Fluent 2 — Toast

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-25 · 主题与对比度该由令牌层负责

`system` · constraint · P2 · `fluent2`

**断言**：令牌要支持操作系统的浅色、深色、高对比与品牌主题，并保证足够的颜色对比度。

> "our tokens support OS theming for light, dark, high-contrast, and branded elements, as well as ensure sufficient color contrast" —— Design tokens / Theming
> "without hardcoding pixels and hex codes" —— Design tokens / Overview

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-30 · 澄清问题一次只问一个

`copy` · constraint · P2 · `fluent2`

**断言**：需要向用户澄清时，一次只问一个问题。

> "Ask one clarifying question at a time." —— Content engineering / Design interaction behavior

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-32 · 换区用淡变，别让整屏滑移

`motion` · constraint · P2 · `fluent2`

**断言**：界面元素进出屏幕时，用快速的淡变过渡，而不是让它们滑动着移出和移入。

> "use a quick fade transition instead of moving or sliding UI elements around on and off the screen" —— Motion / Top level

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-33 · 亚克力用在会自己消失的表面上

`depth` · constraint · P2 · `fluent2`

**断言**：半透明材质（亚克力）用于临时的、轻关闭（light-dismiss）的表面，例如弹出层和菜单。

> "Use it for transient, light-dismiss surfaces such as popovers and menus." —— Material / Acrylic

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-36 · 字段禁用只灰控件，别连标签一起灰

`component` · constraint · P2 · `fluent2`

**断言**：字段被禁用时，只有表单控件本身显示为禁用，标签不跟着变成禁用外观。

> "If a field is disabled, only the form component will appear disabled." —— Field / Disabled

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-37 · 纯图标徽章也要有可访问名

`a11y` · constraint · P2 · `fluent2`

**断言**：徽章如果只有一个图标，它承载的信息必须通过 aria label 传达。

> "If a badge is only an icon, its information needs to be communicated with an aria label." —— Badge / Accessibility

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-38 · 可取消的进度，关闭钮放右上

`component` · constraint · P2 · `fluent2`

**断言**：任务可以取消时，在进度条区域的右上角放一个 Close 按钮，并让它与进度条标签的基线对齐。

> "If the task can be canceled, place a Close button in the upper right, aligned with the baseline of the progress bar label." —— ProgressBar / Cancel

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-39 · 开关标签不要写成问句

`component` · constraint · P2 · `fluent2`

**断言**：开关的标签不要写成问句。

> "Never make a switch label a question." —— Switch / Labels

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-40 · 可聚焦的骨架占位要有名字

`a11y` · constraint · P2 · `fluent2`

**断言**：加载组件可以聚焦、又在显示骨架内容时，要给它一个可访问名称或标签。

> "If a loading component is focusable and showing skeleton content, make sure to include an accessible name or label" —— Skeleton / Loading name

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FLUENT-41 · 焦点态加粗描边，不换控件颜色

`color` · constraint · P2 · `fluent2`

**断言**：焦点态下，控件的颜色不变，变化的是容器上被加粗的描边。

> "For focus states, the color of the control does not change, but the container gets a thicker stroke" —— Color / Focus states

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-01 · 句末点号只落在句末

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：句号、问号、叹号只出现在句子末尾，用来收句；句子里面的停顿交给逗号、分号、冒号。界面文案在句中落一个句号，等于把还没说完的一句强行收掉，后半截就变成了残句。

> "用于句末的点号，表示句末停顿和句子的语气。包括句号、问号、叹号。" —— p.4
> "用于句内的点号，表示句内各种不同性质的停顿。包括逗号、顿号、分号、冒号。" —— p.4

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-02 · 列举按停顿长短挑点号

`copy` · constraint · P2 · `gb-t-15834-2011`

**断言**：界面里的列举按停顿长短挑点号：并列**词语**之间用顿号，并列**分句**之间用分号，复句内各分句之间一般用逗号，整句收尾才落句末点号。层级写错，句子结构就跟着错——读者判断不出谁和谁并列。

> "通常情况下，各种点号表示的停顿由长到短为：句号＝问号＝叹号＞冒号（指涵盖范围为一句话的冒号）＞分号＞逗号＞顿号。" —— p.23
> "复句内各分句之间的停顿，除了有时用分号（见4.6.3.1），一般都用逗号。" —— p.7
> "表示复句内部并列关系的分句（尤其当分句内部还有逗号时）之间的停顿。" —— p.8

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
