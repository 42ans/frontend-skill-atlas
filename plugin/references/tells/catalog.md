<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# 反模式目录

按严重度排序。⚙ = 可脚本检测，👁 = 需看像素，🧠 = 需读意图。

## 🧠 焦点样式可以换，不能删  
`IDP-01` · P0 · inclusive-design-patterns p.62 / A Paragraph

样式表里有 `a:focus { outline: none }` 或 `*:focus { outline: 0 }`，却找不到任何替代的焦点规则。用 Tab 走一遍：焦点落在链接或按钮上时外观毫无变化，只能靠猜自己在哪。

**修**：把删除改成替换。书里的做法是给 `a:focus` 换背景色（并用 text-shadow 撑出填充范围，p.63），效果比许多浏览器默认的细虚线清楚；用原生 outline 也可以，只要它在背景上看得见，并且不要设 `outline: none`。不确定时用 `:focus-visible` 而不是干掉所有 `:focus`。

## 🧠 只给读屏看的文字怎么藏  
`IDP-03` · P0 · inclusive-design-patterns p.84 / A Blog Post

代码里用 `display:none` 包住「当前页」「（外部链接）」「商品全名」这类补充文字；读屏读链接时这些词消失，链接列表变成一串一模一样的「Buy Now」「了解更多」；视觉上完全正常，所以肉眼看不出问题。

**修**：引入书里的 `.visually-hidden` 工具类：`position: absolute`、`width: 1px`、`height: 1px`、`overflow: hidden`、`clip: rect(1px, 1px, 1px, 1px)`（p.84），并把这个类放进全局样式表；需要隐藏的文字用这个类包裹，而不是 `display:none`。

## ⚙ 每个交互元素都要有名字  
`IDP-05` · P0 · inclusive-design-patterns p.166 / A Menu Button

`<button><svg>…</svg></button>` 里外都没有文字，也没有 aria-label；读屏念「按钮」或者只念一个图形符号的名称（例如「黑色右指三角形」）；纯图标的关闭、搜索、菜单控件都是这样。

**修**：优先给可见文字：书里的菜单按钮就带一个 "menu" 文本节点，作者说可见且可解析的标签最简单（p.166）。只能用图标时，补一个可访问名称——用 `.visually-hidden` 文字包在按钮里，或写 `aria-label="菜单"`；图标本身加 `aria-hidden="true"`，避免它自带的符号名被一起念出。

## ⚙ 按钮就用 button 元素  
`IDP-14` · P0 · inclusive-design-patterns p.18 / Introduction

`<div class="btn" onclick="…">开始</div>`：Tab 直接跳过它，Enter 和空格都没反应，读屏只念出里面的「开始」两个字，不说是按钮。鼠标用户一切正常，所以问题在鼠标测试里看不见。

**修**：换成 `<button type="button">开始</button>`，表单内提交用 `type="submit"`，把点击逻辑挂到 button 上，原有 CSS 类照旧可用。如果行为是跳转到另一个页面或锚点，用 `<a href="…">`，也不要用 div。

## ⚙ 输入控件要有绑定的标签  
`IDP-16` · P0 · inclusive-design-patterns p.268 / A Registration Form

`<label>邮箱</label><input type="email">` 没有 for/id，也没有包裹；或 `for="email"` 而输入框是 `id="userEmail"`，两边对不上；读屏聚焦时只念「编辑框」，标签文字被跳过；用鼠标点标签文字，输入框也不会获得焦点。

**修**：显式绑定：`<label for="email">邮箱</label><input id="email" type="email">`，for 与 id 的字符串完全一致，一个 id 只出现一次。包裹式：`<label>邮箱<input type="email" name="email"></label>`，让 label 直接包住控件，同样能建立关联。标签文字放在 label 里，不要只用 placeholder（见 `IDP-17`）。

## ⚙ 表单顺序由 DOM 决定  
`USWDS-02` · P0 · uswds Form > Accessibility guidance

两栏表单里，视觉上先右栏后左栏，HTML 里却右栏在前；或提交按钮用 `order` 挪到视觉右下角，而 DOM 里排在中间；移动端用 `flex-direction: row-reverse` 把地址两行倒过来。

**修**：按视觉顺序重写 HTML；布局只用 `display: flex/grid` 的对齐与间距，不用 `order`、`row-reverse`、`grid-area` 交换顺序，也不用绝对定位把控件挪位；必须做多栏时，保证源码顺序等于阅读顺序。

## 👁 一秒闪三次是硬上限  
`WCAG-08` · P0 · wcag Understanding / Three Flashes or Below Threshold > Intent of Three Flashes or Below Threshold

促销 banner 每秒闪四五次来抢注意力；视频里有频闪的爆炸、警灯、故障灯；整屏饱和红闪；自动循环播放的 GIF 强闪；闪的时候「鼠标悬停就会停」——来不及，规范说这类反应比人的操作快。

**修**：把闪烁压到每秒三次以内；或把会闪的区域缩到阈值面积以内、亮度压到阈值以下；红色闪烁单独用工具复核。能删就删——闪烁通常可以被别的强调方式替代；不能删就默认不自动播放，让用户主动触发。测这类风险要用专门工具（如 PEAT），肉眼看不可靠。

## ⚙ 正文对比度 4.5:1，大字 3:1  
`RU-CL-05` · P0 · refactoring-ui p.162 / Accessible doesn’t have to mean ugly

浅灰说明文字压在浅灰底上（如 #9ca3af on #f9fafb，约 2.43:1）；或者白字压在品牌蓝按钮上（#fff on #3b82f6，约 3.68:1），正文尺寸下都不达标。

**修**：逐个测「文字色 / 实际底色」的对比度，不到 4.5:1 就把文字往同一色系更深一档挪；彩色底上的浅色文字改成深色文字压在浅色底上（原书的翻转做法，p.164）。

## ⚙ placeholder 不能当标签  
`IDP-17` · P0 · inclusive-design-patterns p.269 / A Registration Form

`<input placeholder="邮箱">` 外面没有 label：没输入时看着像有标签，一敲字提示就没了，用户回看时对不上字段；读屏念「编辑框」；提交出错时提示与字段对不上号。

**修**：加一个真正的 `<label for="…">`（见 `IDP-16`），placeholder 只留格式示例，例如 `placeholder="name@example.com"`；必填、格式要求这类信息写在标签或关联的说明里，不要只放在 placeholder。

## 🧠 链接文字要能脱离上下文读  
`IDP-21` · P0 · inclusive-design-patterns p.94 / A Blog Post

商品列表每张卡片都是 `<a>Buy Now</a>`；读屏的链接列表里躺着五个一模一样的「Buy Now」；正文里「点击这里」「了解更多」满天飞，脱离句子后不知道会去哪。

**修**：让链接文字本身说明目的地：写成「查看《…》」，或把作品名、功能名放进链接。必须保持短文案的地方（卡片按钮），在链接内加 `.visually-hidden` 的限定词（p.212），例如把商品名藏进「Buy Now」中间。

## ⚙ 条形图要有零基线  
`DATA-01` · P0 · storytelling-with-data p.66 / Ch.2 Choosing an Effective Visual

纵轴从 90 起、最高值 100 的柱状图里，只差 2% 的两个类目看起来差一倍，最短的那根柱子几乎只剩标签。截断轴配「增长」类汇报最常见。

**修**：把数值轴下限设回 0：ECharts 的 `yAxis.min: 0`、Chart.js 的 `beginAtZero: true`、Vega-Lite 的 `scale.zero: true`。差异太小、从零看又太平的时候，改用折线或直接标数值，而不是截断条形轴。

## 🧠 屏幕闪烁不超过每秒三次  
`MOTION-14` · P0 · designing-interface-animation p.239 / The WCAG on Animation

背景色在几百毫秒内硬切两三种颜色；频闪式的霓虹或「脉冲」强调每秒来回三四次；或一段接一段的快速切换画面。

**修**：把闪烁频率降到每秒三次以下；降不下来的，改用交叉淡入代替硬切（p.237 的建议），并在动画出现前给出闪烁警告。

## 👁 LCP 预算 2.5 秒  
`IMO-18` · P0 · image-optimization p.465 / Optimize Images for Core Web Vitals

移动端 4G 下 LCP 4.5 秒；hero 图在布局后才发起请求；LCP 元素被懒加载或被 CSS 背景图承载。

**修**：识别 LCP 元素后单独优化：预加载、`fetchpriority="high"`、现代格式、按渲染尺寸出图；非图片的 LCP 则优化字体与关键 CSS。

## 👁 点号不进首、开引号不结尾  
`CLREQ-04` · P0 · clreq 6.1.1 Prohibition rules for line start and line end（p.74）

某行以「，」或「。）」开头；某行以「《」或「“」结尾，正文到下一行才开始；窄栏里连续几行都在同一侧错位。

**修**：正文容器加 line-break: strict（CSS 没有原文的分级开关，strict 是基本级的超集；只想做到基本级时最接近的是 normal）；确认中文字体已加载，字体缺失时 UA 会退回更松的规则；不要用 word-break: break-all，它会把禁则一起废掉。

## 🧠 减少动效的选项要先于动画出现  
`A11Y-01` · P1 · accessibility-for-everyone p.27 / 前庭障碍与光敏性癫痫

首屏 hero 一进页面就自动播放整屏位移或视差，动效开关在页脚、在设置页第二层，或者要等页面加载完才渲染出来；用户想读正文，得先等这段动画自己走完。

**修**：把动效开关从设置页提到首屏可见位置，并让它在动画启动之前生效：先取到用户在这页上的选择，再决定是否播放。做不到预读时，就不要把大面积位移动画放在首屏自动播放——改成点击后才播。

## 👁 轮播的推进由访客决定  
`A11Y-02` · P1 · accessibility-for-everyone p.64 / Interaction Design

首页 banner 每隔一会儿自己淡入下一张，没有暂停键，鼠标悬停不停、键盘焦点进去也照翻；两个小圆点只表示张数，不表示控制。用户刚读到一半，内容被换掉。

**修**：默认不自动推进。要自动推进就配三样：暂停/播放控件、上一张/下一张按钮、悬停或聚焦时自动暂停；控件要能 Tab 到、有可访问名称、读屏能听到「暂停」而不是「圆点 2」。翻页后把焦点留在控件上，别跳走。

## 🧠 表单页不能无预警超时  
`A11Y-05` · P1 · accessibility-for-everyone p.65 / Interaction Design

填到一半页面跳回登录页，或者提交时报「会话已过期」并清空表单；全程没有任何倒计时或提示；时长固定写死，设置里改不了。

**修**：超时前弹出提示，说明还剩多久并提供「继续」按钮，点击即续期；时长在设置里可调，默认给足。超时后不要清空已填内容，把用户带回原来的表单位置。

## 🧠 多步流程要能回看已填内容  
`A11Y-06` · P1 · accessibility-for-everyone p.65 / Interaction Design

三步结账流程没有「上一步」；或者退回去后地址、选项全空；最后一步不显示已填的关键信息，用户点「提交」前无法核对。

**修**：每一步给「上一步」，返回时把已填值回填到控件里；在步骤指示器或末尾的确认区把关键输入列成可读的摘要，让用户扫一眼就能核对。改完的值要同步到后续步骤，别让两处不一致。

## 🧠 模态对话框关掉后焦点要回到原处  
`APG-01` · P1 · wai-aria-apg Dialog (Modal) Pattern / Keyboard Interaction

- 打开对话框后按 Tab，焦点仍在背后的页面上跑，读屏不报对话框标题。
- 按 Esc 或点关闭后，焦点跳到 `<body>` 开头，要重新 Tab 很多次才回到原按钮。
- 关闭后读屏没有说明焦点去了哪里，用户不知道自己被送回了哪。

**修**：打开前记录 `document.activeElement` 作为触发元素，打开后把焦点放到对话框内第一个可聚焦元素（或标题）；关闭时对该元素调用 `focus()`。若对话框内容异步加载，等内容挂载后再设焦点，不要聚焦到即将被替换的节点。

## ⚙ 模态对话框按 Esc 必须能关  
`APG-02` · P1 · wai-aria-apg Dialog (Modal) Pattern / Keyboard Interaction / Escape

- 按 Esc 毫无反应，用户只能去画面角落找那个小 ×。
- 焦点在对话框内的输入框时 Esc 被组件吞掉，对话框关不掉。
- 关闭按钮没有可访问名称，用户连替代出口都找不到。

**修**：在对话框容器上监听 `keydown`，`event.key === "Escape"` 时执行关闭逻辑；若对话框内还有临时浮层（下拉、日期选择），先关浮层，再按一次才关对话框。监听器随对话框卸载而移除，避免关闭后仍拦截 Esc。

## 🧠 标签页用方向键切换，不用 Tab 逐个走  
`APG-03` · P1 · wai-aria-apg Tabs Pattern / Keyboard Interaction

- 按 Tab 要穿过每一个标签才到面板，标签一多就像掉进焦点陷阱。
- 按左右方向键没反应，焦点卡在当前标签上。
- 面板里没有可聚焦内容时，Tab 直接跳到页尾，用户以为内容为空。

**修**：给 `role="tablist"` 实现 roving tabindex：当前标签为 `tabindex="0"`，其余为 `-1`；左右键移动焦点（可选同时激活），Home/End 到首尾；每个 `role="tabpanel"` 设 `tabindex="0"`，并用 `aria-labelledby` 指回对应标签。

## ⚙ 下拉展开状态要写进 aria-expanded  
`APG-04` · P1 · wai-aria-apg Combobox Pattern / WAI-ARIA Roles, States, Properties

- 展开下拉后读屏仍报「已折叠」，用户不知道列表已经出现。
- 收起后 `aria-expanded` 还是 `true`，读屏提示与画面不一致。
- 用户按方向键想进列表，却不知道焦点该往哪走。

**修**：在 combobox 元素上维护 `aria-expanded`：展开设 `true`、收起设 `false`，在展开/收起的同一个状态入口统一更新，不要只切 CSS class；同时保证 `aria-controls` 指向列表、`aria-haspopup="listbox"`。

## 🧠 菜单按钮打开后焦点要进第一项  
`APG-05` · P1 · wai-aria-apg Menu Button Pattern / Keyboard Interaction（Enter/Space）; Menu and Menubar Pattern / Escape

- 按 Enter 后菜单出现了，但焦点还在按钮上，按方向键没反应。
- 按 Esc 菜单不关，焦点困在菜单里，只能 Tab 逃出去。
- 读屏不播报菜单已展开，用户不知道可以继续操作。

**修**：按钮上处理 Enter/Space（原生 `<button>` 的 `click` 也会被这两个键触发），打开后对第一个 `role="menuitem"` 调用 `focus()`；用 `aria-haspopup="menu"` 与 `aria-expanded` 同步状态；Escape 关闭并把焦点还给按钮。

## ⚙ 单选组整组只占一个 Tab 停靠点  
`APG-07` · P1 · wai-aria-apg Radio Group Pattern / Keyboard Interaction

- 组里八个选项，从上一个控件按 Tab 要按八次才出得去，中间每一句都得听完。
- 焦点进组后落在第一项，实际选中的是第五项，用户以为选中态丢了。
- 读屏连报八次「单选按钮，未选中」，没有一句说明这是同一组。

**修**：用原生 `<input type="radio" name="…">`，一组一个 tab stop 与「焦点落在选中项」都由浏览器自带。自建 `role="radio"` 时自己做 roving tabindex：只给 `aria-checked="true"` 的那项 `tabindex="0"`，其余 `-1`，选中变化时同步挪。扫描器判法：数同一个 `radiogroup` 里 `tabindex="0"` 的 `role="radio"` 个数，多于 1 即判失败。

## ⚙ 手风琴标题里只能有一个按钮  
`APG-08` · P1 · wai-aria-apg Accordion Pattern / WAI-ARIA Roles, States, and Properties

- 标题是带 `onclick` 的 `<div>`，读屏只念文字，不报它可操作、也不报展开没展开。
- `<h3>` 里除了按钮还挂着「推荐」徽标和帮助链接，标题读到一半拐去念别的东西。
- 点击区铺满整个 `<h3>`，键盘却 Tab 不到，鼠标能开、键盘开不了。

**修**：`<h3><button aria-expanded="false" aria-controls="panel-1">标题</button></h3>`；徽标、帮助链接挪到按钮外、heading 外，或放进按钮内部作为按钮文本的一部分。扫描器判法：每个 accordion 标题检查两件事——heading 内是否存在 `[role="button"]` 或原生 `<button>`；该 button 是否 heading 的唯一元素子节点。

## 🧠 空格键要能切换列表项的选中状态  
`APG-09` · P1 · wai-aria-apg Listbox Pattern / Keyboard Interaction

- 按空格，页面往下滚了一屏，选中状态纹丝不动。
- 多选列表里只能选出第一项，再按空格还是那一项。
- 已经选中的项按空格取消不掉，用户只能刷新页面重来。

**修**：在 `role="listbox"` 上监听 `keydown`，`event.key === " "` 时先 `preventDefault()` 拦住滚动，再翻转当前焦点项的 `aria-selected`。焦点项要有稳定记录：roving tabindex 或 `aria-activedescendant` 二者选一，切换选中时不要顺手搬走焦点。

## 🧠 焦点和选中是两个状态，不能合并  
`APG-10` · P1 · wai-aria-apg Listbox Pattern / Note

- 方向键移过哪一项，哪一项就变成选中态，用户只是路过也被算作选了。
- 焦点停在 A，画面高亮的是 B，读屏念 A、视觉指 B。
- 用同一套 `.active` class 表示焦点与选中，键盘用户和鼠标用户看到的状态对不上。

**修**：两套状态分开存：焦点用 `tabindex` / `aria-activedescendant` 表示，选中用 `aria-selected` 表示。移动焦点只改前者；`Space` 或点击才改后者。样式也分开写，焦点环和选中底色用不同视觉，别共用一条规则。

## ⚙ 微调框的 aria-valuenow 要跟着值走  
`APG-12` · P1 · wai-aria-apg Spinbutton Pattern / WAI-ARIA Roles, States, and Properties

- 点加号后屏幕上数字变了，读屏重复念的还是改之前的值。
- 输入框里是 `12 kg`、`12%` 这类带单位的文本，`aria-valuenow` 干脆没写。
- `aria-valuenow` 是字符串 `"12"` 而不是数字，降级或增量都报不准。

**修**：把值收敛成单一来源：`value` 变了就在同一个 setter 里写 `aria-valuenow={Number(value)}`，不要只在初始化时写一次。带单位或自定义格式时，`aria-valuenow` 仍放纯数字，另用 `aria-valuetext` 给人读的完整说法。扫描器判法：把输入框可见值解析成数字，与 `aria-valuenow` 比对，不等即判失败。

## 🧠 微调框上方向键要能加值  
`APG-13` · P1 · wai-aria-apg Spinbutton Pattern / Keyboard Interaction

- 按 Up Arrow 光标跳到文本开头，值不变。
- 加减按钮是两个独立 `tabindex="0"` 的方块，键盘要按 Tab 两次才能到其中一个。
- 键盘能调值，但调完焦点跑出输入框，用户得重新点回去继续打字。

**修**：在 `role="spinbutton"` 的元素上监听 `keydown`：`ArrowUp` 时 `preventDefault()`（否则光标会跳行首）再按步长加值，`ArrowDown` 同理减。步长和上下限自己定，越界时夹住并把当前值写回可见文本。按钮保留给鼠标，但不要放进 Tab 序列（`tabindex="-1"`），键盘路径走方向键。

## ⚙ 网格的每个单元格都要能接住焦点  
`APG-16` · P1 · wai-aria-apg Grid Pattern / Data Grids For Presenting Tabular Information

- 只读的表头列没有 `tabindex`，方向键经过时焦点直接跳到再下一格。
- 同一行里有的格子能聚焦、有的不能，按右键时焦点跳跃。
- 空格子把焦点吞掉，按方向键没反应，用户以为表格坏了。

**修**：给每个单元格加 `tabindex="-1"`，只让当前活动格是 `"0"`（roving tabindex）。格子里有按钮、输入框时，控件保留自己的可聚焦性，格子本身也仍要可聚焦。扫描器判法：遍历 `role="grid"` 内的 `[role="gridcell"]` / `[role="columnheader"]` / `[role="rowheader"]`，若某格既没有 `tabindex` 属性、内部也没有可聚焦后代，判失败。

## ⚙ 网格在 Tab 序列里只占一个停靠点  
`APG-17` · P1 · wai-aria-apg Grid Pattern / About This Pattern

- 按 Tab 逐个进入单元格，按几十次才离开这张表。
- 表内某格有焦点时按 Tab，焦点进的是本表下一格，而不是页面下一个控件。
- Shift+Tab 回退同样逐格走，退出去要再按一遍。

**修**：roving tabindex：当前活动格 `tabindex="0"`，其余 `-1`；方向键移动时同步改 `tabindex` 并 `focus()`。扫描器判法：`role="grid"` 内 `tabindex="0"` 的可聚焦元素计数多于 1，判失败；一个可聚焦元素都没有（网格整体进不了 Tab 序列），同样判失败。

## ⚙ 收起的手风琴面板不能留下可聚焦内容  
`APG-18` · P1 · wai-aria-apg Accordion Pattern / Keyboard Interaction

- 收起面板里的链接仍能被 Tab 到，焦点跑到画面上没有的地方。
- Tab 在手风琴内部绕圈，走到最后一个标题又回到第一个，出不去。
- 展开第二个面板后，第一个面板的内容还在 Tab 序列里。

**修**：收起时用 `hidden` 属性或 `display:none`，让整棵子树离开 Tab 序列；`height:0` + `overflow:hidden`、`visibility:hidden`、`opacity:0` 都不足以移出序列（`aria-hidden="true"` 也不移出）。扫描器判法：对每个 `aria-expanded="false"` 的面板，取其计算样式为可见的可聚焦后代，数量大于 0 即判失败。

## 🧠 同角色元素不能同名  
`APG-23` · P1 · wai-aria-apg Composing Effective and User-friendly Accessible Names

- 联系人列表每行都是 `<button>编辑</button>`，无障碍树里是十条同名按钮。
- 用读屏的按钮列表按名字跳转，十次都落在第一行的「编辑」上。
- 表格每行的删除按钮都叫「删除」，读屏念完「删除 按钮」下一句还是「删除 按钮」。

**修**：把该行的对象名写进名字：`aria-label="编辑 张三"`，可见文字仍可以只写「编辑」。

## 🧠 用名字盖住，子内容就没了  
`APG-24` · P1 · wai-aria-apg Naming with Child Content

- `<div role="button" aria-label="提交">提交并关闭工单</div>`：读屏只念「提交」，「并关闭工单」永远听不到。
- 卡片容器写了 `aria-label="订单 1024"`，卡片里的金额和状态不再被念。
- 列表项的 `aria-label` 覆盖整段文字后，无障碍树里这一项成了空节点。

**修**：要保留内容就别覆盖名字：让子内容自己当名字（删掉 `aria-label`）；确实需要自定义名字时，把要保留的文字用 `aria-labelledby` 引用进去，而不是另写字符串。

## ⚙ 图标与控件对相邻色至少 3:1  
`FLUENT-23` · P1 · fluent2 Accessibility / Color

浅灰描边的输入框压在白底上，不凑近看不出边界；浅色图标放在品牌浅蓝底上直接融掉；开关轨道与所在卡片同色，只靠位置关系辨认；把截图转成灰度，按钮轮廓消失。

**修**：分别量图标、描边、轨道与相邻底色的这一对颜色，把对比提到 3:1 以上；加深前景或改底色都行，别只改一边。正文文字的门槛是另一道（见 RU-CL-05），不能拿图标的达标去抵。

## ⚙ 工具提示要挂到目标元素上  
`FLUENT-35` · P1 · fluent2 Tooltip / Accessibility

提示是页面底部一个独立 div，DOM 里离目标很远；目标按钮只有 aria-label，读屏念完名字就结束，从不念提示里的补充说明；Tab 到按钮时提示不出现，也就无法被念；提示 id 写了，但目标元素上没有 aria-describedby。

**修**：给提示容器一个 id，在目标元素上加 aria-describedby 指向它；关联关系不依赖提示此刻是否可见。提示里只放补充说明，别把按钮名称塞进去。

## 👁 错误不能只靠红色  
`FORM-17` · P1 · designing-interfaces p.417 / Ch.8 Getting Input from Users

出错的字段只是边框变红，别的什么都没变；错误汇总是一行红字，没有图标、没有「错误」二字、没有加粗。

**修**：字段旁加图标（`aria-hidden`）加文字「错误：…」；label 或提示文字加粗；顶部汇总用 `role="alert"` 并写明有几处错误。颜色只做辅助，去掉颜色后信息仍然完整。

## ⚙ 焦点顺序跟着源码顺序走  
`IDP-02` · P1 · inclusive-design-patterns p.124 / Evaluation By Pattern

DOM 里按钮的顺序是 A、B、C，Tab 却先跳到 C 再回到 A；代码里出现 `tabindex="1"` 或 `tabindex="3"`；给页面加一个新组件后，整页的 Tab 路径变了，而源码顺序没变。

**修**：删掉所有正整数 tabindex，把 DOM 顺序调成你希望的阅读与操作顺序；需要让非交互元素（例如被脚本聚焦的标题）可聚焦时用 `tabindex="-1"`，需要让它进入 Tab 序列时才用 `tabindex="0"`（后一种做法见 p.124）。

## ⚙ 语言要声明在 html 上  
`IDP-04` · P1 · inclusive-design-patterns p.24 / The Document

`<html>` 上根本没有 lang；或从模板复制来的 `lang="en"` 一直没改，正文却是中文。读屏一开口就是错的语音，念出来的每个字都不对，但屏幕上看不出任何异常。

**修**：在 `<html>` 上写与实际内容一致的语言标记，例如 `lang="zh-Hans"` 或 `lang="en"`；页面里引用外语原文时，在那段子元素上单独声明 lang（p.25），而不是把整页的语言改掉。

## 🧠 收起的元素不能还能 Tab 到  
`IDP-06` · P1 · inclusive-design-patterns p.171 / A Menu Button

折叠菜单用 `transform` 移出屏幕、或用 `opacity: 0`、`height: 0` 收起，DOM 仍在且没有 hidden/display:none；按 Tab 时焦点消失在空白处，再按一次就触发了一个看不见的链接；读屏用户念出一串视口外的导航项，以为菜单是开着的。

**修**：收起时用 `hidden` 属性（书里的做法，p.171）或 `display: none`，不要只靠视觉位移把元素挪出视野；展开时移除 `hidden`。视觉过渡需要保留布局时，至少用 `inert` 把子树移出 Tab 序列与可访问树（应用做法，原书未涉及）。

## 🧠 开合状态要写进标记  
`IDP-07` · P1 · inclusive-design-patterns p.173 / A Menu Button

点开菜单后按钮只多了一个 `.open` 类，`aria-expanded` 不存在、或永远是 false；读屏用户按下去听不到任何状态变化，不知道菜单已经展开，也不知道再按一次是收起。视觉上一切正常，所以审稿时最容易被漏掉。

**修**：在切换按钮上写 `aria-expanded`：初始 `aria-expanded="false"`，展开时改成 `"true"`，与菜单的实际可见状态同步更新（书里 p.173 的菜单按钮示例）。选中/展开的视觉样式可以继续用属性选择器挂上去，但不要拿 CSS 类替代状态属性。

## 🧠 异步更新要说一声  
`IDP-08` · P1 · inclusive-design-patterns p.234 / A Filter Widget

点「排序」或「加载更多」后页面局部刷新，屏幕上出现 spinner，但 DOM 里没有 aria-live 区域、也没有状态文字；读屏用户按完按钮听不到任何反馈，会反复按同一个按钮。

**修**：放一个 live region（书里用带 `aria-live="assertive"` 和 `role="alert"` 的容器，p.235），在请求开始与结束时改它的文字内容；文案要说清发生了什么，例如「正在加载产品」到「加载完成，共 23 件」。视觉上的 spinner 可以保留，但它不能是唯一的信号。

## ⚙ 标签页只让当前项进 Tab 序列  
`IDP-10` · P1 · inclusive-design-patterns p.298 / Test-Driven Markup

四个 tab 每个都默认可聚焦或都写了 `tabindex="0"`；从页面顶部按 Tab 要连按四次才越过头部的标签组；选中项没有 `aria-selected`，读屏不知道哪个是当前标签；方向键在标签上不起作用。

**修**：给当前标签写 `aria-selected="true"`，其余写 `aria-selected="false"` 并加 `tabindex="-1"`；脚本在方向键切换时同步移动 tabindex 与焦点（p.298）。标签列表与面板的角色（tablist/tab/tabpanel）也要一起补齐。

## 🧠 边打字边校验会打断读屏  
`IDP-11` · P1 · inclusive-design-patterns p.287 / A Registration Form

输入密码时每敲一个字符，错误提示区就被重写一次；读屏把一句「密码长度不足」念到一半就被新的播报打断，用户永远听不完；视力用户则看到提示文字频繁闪烁。

**修**：把校验包成防抖函数，只在用户停笔后执行（书里把 wait 设成略短于平均按键间隔，leading 为 false、trailing 为 true，p.287）；输入过程中可以先清掉旧的错误内容，等空闲下来再写入新结果。

## 🧠 字段说明要和标签一起被念  
`IDP-12` · P1 · inclusive-design-patterns p.285 / A Registration Form

提示写成 `<p>密码长度要求…</p>` 放在输入框下面，但这段没有 id，input 上也没有 `aria-describedby`；读屏聚焦密码框时只念「选择密码，安全输入」，提示完全听不到。视觉上提示就在输入框旁边，所以审稿时看着完全正常。

**修**：给说明元素一个 id（例如 `password-hint`），在输入框上写 `aria-describedby="password-hint"`；错误原因走同一条路径，并在有错时加 `aria-invalid="true"`（p.285）。提示文字本身不要塞进 placeholder 顶替标签（见 `IDP-17`）。

## ⚙ 会跳转的链接别标成按钮  
`IDP-15` · P1 · inclusive-design-patterns p.208 / A List of Products

`<a href="/product/x" class="button" role="button">立即购买</a>`：读屏念「立即购买，按钮」，用户按回车以为执行了一个动作，结果整页跳走；在链接列表里它也不按链接的格式被列出。

**修**：去掉 `role="button"`，保留 `<a href>` 的隐式链接角色。**不要把它画成按钮**——原书在 p.209 建议给链接单独做一种 call-to-action 样式：比普通链接醒目，但**不像按钮**。真正执行动作的控件（打开弹窗、提交表单、切换状态）才用 `<button>`。

## 🧠 链接里的图片，alt 写去向  
`IDP-22` · P1 · inclusive-design-patterns p.143 / Navigation Regions

`<a href="/"><img src="logo.svg" alt="公司标志"></a>`：读屏念「公司标志，链接」，用户不知道会去哪；或者 alt 为空，链接在可访问树里完全没有名字，只能念「链接」。

**修**：把 alt 改写成目的地：首页 logo 写 `alt="首页"` 或「某某 首页」；商品图链接写商品名；指向外部页面的图标链接写目标站点名。纯图标按钮同理，见 `IDP-05`。

## 🧠 界面文字不要烙进图片  
`IDP-23` · P1 · inclusive-design-patterns p.18 / Introduction

按钮是一张画着「Start」的图，或背景图里带标题：读屏念不出这几个字，只念「按钮」；切到其他语言时图片里的字原样不动；用户放大字体，图里的字不跟着变大，只变模糊。

**修**：把文字写成 HTML 文本节点，图片和背景只承担图形；需要的渐变、纹理用 CSS 实现，或把真实文字叠在背景图之上，而不是画进图里。图形字标这类确实无法替代的，按图片处理并给 alt。

## 🧠 标题级别按结构定，不按视觉重要性  
`IDP-24` · P1 · inclusive-design-patterns p.79 / A Blog Post

文章里 h1 之后直接出现 h3；某个区块因为「看起来次要」被标成 h4，而它在结构上属于二级；读屏按标题跳读时层级忽深忽浅，视觉上看到的字号顺序也与大纲对不上。

**修**：先把大纲写出来（h1 → h2 → h3），再给每一级配字号；想让某级看起来小，就改 CSS，不要改标签。作者另说，多数情况下 h2 就该在视觉上像 h2（p.80），把视觉层级和结构层级拆成两套会割裂两类读者。

## ⚙ 行内链接不能只靠颜色区分  
`IDP-29` · P1 · inclusive-design-patterns p.59

一段正文中链接是蓝色、其余是黑色，链接既无下划线也无字重差异；把截图转成灰度，链接和正文完全分不出来。

**修**：把行内链接从「只有 color 不同」改到「color + text-decoration: underline」；下划线是最小修复，也可用加粗或底色替代。

## 👁 出错时把错误写进页面标题  
`USWDS-08` · P1 · uswds Form > Identifying required fields > Let users know if there is an error

提交后 URL 没变、页内多了红色错误框，浏览器标签写的还是「护照申请 | 某局」；读屏重载后第一句仍是这个标题，用户以为页面没反应。

**修**：错误态下把 `title` 改成「错误：护照申请」这类前缀式标题，并随错误数更新；成功或正常状态恢复原标题。页内错误汇总与标题在同一处状态里一起改，不要分两处写。

## ⚙ 别替用户把焦点挪到下一格  
`USWDS-09` · P1 · uswds Memorable date > Accessibility guidance > Don't auto-advance focus

日期填完两位「日」光标立刻跳到「年」；用户按 Shift+Tab 回到「月」改选项，改完又自动被送出；手机上软键盘随焦点乱跳。

**修**：删掉输入事件里对下一个字段的 `focus()` 调用，字段之间让用户自己按 Tab；需要提示格式就在标签或说明文字里写清楚，不要用跳格当引导。

## ⚙ 不能改的值用只读，不用禁用  
`USWDS-10` · P1 · uswds Form > Disabled states for components in forms

「账户类型」一栏灰着，Tab 直接跳过；读屏完全不提这一栏，用户不知道页面上有这个信息；想复制账号却选不中灰字。

**修**：把 `disabled` 改成 `readonly`（可聚焦、可复制、值仍提交），旁边加一行「此值由系统带出，如需修改请联系…」；确实要挡点击的（如防重复提交）用 `aria-disabled="true"` 加 JS 拦截，并写明原因。注意只加 `aria-disabled` 不会真的阻止编辑。

## 👁 可点目标至少容得下 24×24  
`WCAG-01` · P1 · wcag Understanding / Target Size (Minimum) > Intent of Target Size (Minimum)

一排 16px 高的图标按钮紧挨着，中间没有间隙；移动端表头的「编辑 / 删除」两个 14px 小字按钮相距 2px；点删除却打开了编辑；放大显示或隔着手套操作时几乎必然点错；关闭叉压在卡片右上角的收藏星标上，两者命中区重叠。

**修**：把**命中区**（不是图标本身）撑到至少 24×24 CSS 像素：给按钮加内边距、把图标按钮的盒撑开，或用一个更大的透明可点盒包住小图标，视觉尺寸保持不变。撑不开就走间距例外（WCAG-02），不要靠「用户会放大页面」——CSS 像素不随缩放变。

## 👁 文字放大到 200% 不能丢内容  
`WCAG-03` · P1 · wcag Understanding / Resize Text > Intent of Resize Text

放大到 150% 时按钮文字只剩半个「提」字；固定高的卡片把第三行标题吃掉；说明文字溢出容器压到下一个表单字段上；只在 200% 看起来正常、125% 与 150% 错位；文字溢出后靠 `overflow: hidden` 悄悄裁掉，没有任何「展开全文」入口。

**修**：把会截断文字的固定高度换成四边都放得开的最小高度，文字容器用相对单位、允许换行；把图片文字换成真文字；在 100%、125%、150%、175%、200% 五档逐档复查一遍（这是自查步骤，不是规范值）。字被容器限宽时，按 Resize Text 的例外给「聚焦或激活后可看全文」的机制。

## 👁 窄到 320 像素时只朝一个方向滚  
`WCAG-04` · P1 · wcag Understanding / Reflow > Intent of This Success Criterion

视口窄到 320 时整页出现横向滚动条，正文段落跑到屏幕外；容器写死 960 或 1024 宽，小屏下只能横着看；本该横滚的只有表格，结果连前面的标题、搜索框和后面的分页也跟着被撑出视口；hero 图不设最大宽度，把整页顶宽。

**修**：让容器宽随视口（最大宽度 100%、宽度自适应），去掉固定像素宽的骨架；多列在窄视口下叠成一列；把必须二维的内容（数据表、地图、代码双栏对比、图表）单独包进自己的横向滚动容器里，让它横滚、页面不横滚；图片与视频给最大宽度约束。

## 👁 用户改行距字距后内容不能被切  
`WCAG-05` · P1 · wcag SC 1.4.12 Text Spacing（normative text）

应用字距覆盖后，按钮里第二个字被裁掉一半；两行标题叠到下面那段正文上；导航项高度写死，行高调大后各行的字互相压住；卡片标题只显示到省略号且没有展开途径；同一页面里有的区块重排正常、有的区块文字溢出后被隐藏溢出悄悄吃掉。

**修**：把单行写死的固定高度、固定行高换成无单位行高与最小高度；容器不要靠裁剪来兜溢出；截断处必须给「聚焦或点击后可看全文」的通路；用一份用户样式表把四个下限覆盖一遍再做回归（行高至少 1.5 倍字号，其余三个下限同理），覆盖时只改这四个属性，不要顺手改别的。

## 🧠 悬停才停住的动效不算暂停  
`WCAG-06` · P1 · wcag Understanding / Pause, Stop, Hide > Intent of Pause, Stop, Hide

自动滚动的公告条只在 hover 时停，鼠标一移开又接着滚；下拉菜单的动画只在焦点停在按钮上时冻结；键盘用户根本触发不了这种「暂停」；整页找不到 pause / stop / 能收起该区块的控件；暂停按钮有，但按下只是加速或重新开始。

**修**：放一个真的开关：按钮或可聚焦控件，带可访问名称，点一次进入暂停、再点恢复；暂停状态不由 hover 或 focus 维持，移动指针、Tab 走开都继续停着。自动更新的内容除了停，还要能调更新频率。轮播类另见 A11Y-02。

## 🧠 错误要用文字点名字段  
`WCAG-09` · P1 · wcag Understanding / Error Identification > Intent of Error Identification

提交后整页刷新回原样，页面上没有任何红字或提示；字段被描了红边，但没有任何文字说明；顶部只写「有错误」却不说是哪个字段；值被自动纠正成合法值，用户不知道自己的输入被改了；错误文案出现在屏幕外，没有滚动或聚焦过去。

**修**：在字段旁或顶部汇总里给一条具体文字：「邮编需为 6 位数字」「邮箱格式不对」「起拍价不能低于当前最低出价」。说清是「没填」还是「格式 / 范围不对」；自动纠正过的值要显式说明。给一个可聚焦的错误汇总，并让每条错误能跳回对应字段。

## ⚙ 状态消息不抢焦点也要被念出来  
`WCAG-13` · P1 · wcag Understanding / Status Messages > Intent of This Success Criterion

加入购物车后角标从 2 变 3，而只有那个数字被标记成 live region，读屏只听到「三」；搜到 18 条结果只在视觉上插进一句话，DOM 里没有任何状态角色；表单提交成功的绿条淡入又淡出，读屏全程沉默；等待态结束后「正在处理」被删掉，没有「已完成」的播报；每次按键都写一次 live region，把界面变成话痨。

**修**：用状态角色（polite）或警告角色（紧急）包住**整句**，并让它一次播报完整句（例如把「已加入购物车，共 3 件」作为一个原子更新），而不是只更新数字；消息出现时不抢焦点；不要把搜索结果列表本身当状态消息播报；更新频繁的场景先做防抖，别每次按键都播。

## 🧠 颜色不能是唯一编码  
`RU-CL-06` · P1 · refactoring-ui p.168 / Don’t rely on color alone

涨跌、状态、图表系列只靠红/绿或只靠色相区分，图标与文案都不变；把截图转成灰度后，信息全部丢失。

**修**：给每处靠颜色区分的信息加第二重编码：涨跌加 ↑ / ↓ 或正负号，状态加图标加文字标签，多系列图表改用明度差而不是纯色相差。

## 👁 在场状态别用交通灯三色  
`SOC-04` · P1 · designing-social-interfaces p.197 / Ch.5 Here We Are Now

绿点在线、黄点离开、红点离线，于是「忙」和「离开」分不出来，成员把黄点读成警告；色觉障碍或灰度显示下，三个圆点长得一模一样。

**修**：改成一小组一致的图标配文字（在线 / 忙 / 离开 / 离线），颜色只作辅助；同一状态在全站用同一个图标。

## 👁 选中态必须一眼可辨  
`AF4-01` · P1 · about-face-4 p.510

多选列表里勾过的行和没勾的行看起来一样，只有前面那个小方框差一点点；用户得靠鼠标位置猜选了哪几条。

**修**：把选中行从「只改文字颜色」改成「整行换底色，或在左侧加一条实色标记条」，并把未选行压暗一档。

## 👁 一个版面只留一个主按钮  
`FLUENT-02` · P1 · fluent2 Button / Layout

表单底部并排两个品牌色实心按钮；或工具栏里每个按钮都是 primary，分不出下一步该点哪个。

**修**：只给最重要的动作 primary；其余改 secondary、subtle 或 transparent。若多个动作同等重要，全部改成中性背景。

## 🧠 Alert 只留给可能丢东西的决定  
`FLUENT-05` · P1 · fluent2 Dialog / Types / Alert

每次进入设置页都弹 alert 要求确认；或只是切换筛选也弹强制框，把普通操作说成危险操作。

**修**：没有损失风险的确认降级为普通 dialog 或内联确认；只有会丢数据、不可逆或影响他人时才用 alert。

## 🧠 Toast 不承载必须完成的动作  
`FLUENT-08` · P1 · fluent2 Toast / Behavior / Conditional dismissal

「会话即将过期，请重新登录」只弹一个几秒后消失、没有按钮的 toast；或「请确认邮箱」只出现一次就没了。

**修**：把必须处理的事项移到常驻 message bar 或阻断式 dialog，并给出动作；toast 只留「已保存」这类可错过的回执。

## 🧠 先汇总错误，再逐字段标错  
`FLUENT-10` · P1 · fluent2 Message bar / Layout / Within a form

提交后只有字段红框，页面没滚动，用户不知道有几处错；或只有顶部汇总，字段旁没有标记。

**修**：提交失败后把焦点送到顶部汇总，汇总项链接到对应字段；每个出错字段同时显示同一措辞的内联错误。

## ⚙ 有界输入用有界控件  
`FORM-04` · P1 · about-face-4 p.640 / Ch.21 Design Details: Controls and Dialogs

「数量」是 `<input type="text">`，能打出 `abc`、`-5`、`99999`；提交后前端才标红说超出范围。控件本身没有任何范围痕迹，用户要试错才知道界限。

**修**：数值→`<input type="number" min max step>`；离散少量值→`<select>`；连续区间且拖动比输入自然→`<input type="range">`。把上下限同时写成字段旁的提示文字，让界限在输入前可见，而不只存在于校验函数里。

## 👁 界限要事先看得见  
`FORM-05` · P1 · about-face-4 p.640 / Ch.21 Design Details: Controls and Dialogs

日期框允许你打完 `2024-13-45`，离开字段时才在下方冒出一行红字；输入框旁边没有任何范围或格式提示，唯一的反馈是提交后的错误。

**修**：在控件本身或紧邻位置给出范围和格式：`min`/`max`/`step` 属性、`pattern`、下拉的可选项、字段下方一行提示文字。拒绝时把原因写在字段旁，而不是只把边框标红。

## 🧠 有限取值不要文本框  
`FORM-06` · P1 · about-face-4 p.646 / Ch.21 Design Details: Controls and Dialogs

「部门」「国家」「套餐」是空白文本框，用户得自己敲；敲错拼写后校验报「无效值」，而合法取值其实只有十几项。

**修**：少量固定值→`<select>`（选项超过一屏时用可搜索的 combobox）；是/否→单选或开关；数值且连续→number/range。只有列表长到不实用时才退回文本框，并用 `pattern`、`maxlength` 兜住格式。

## ⚙ 占位提示不能当标签  
`FORM-07` · P1 · designing-interfaces p.397 / Ch.8 Getting Input from Users

输入框里灰字「请输入邮箱」，旁边没有 `<label>`；输入后灰字消失，屏幕上只剩一个空白框，再回来看不出这栏要填什么。读屏也可能只听到一个没有名字的编辑框。

**修**：每个输入配一个 `<label for="…">`（或 `aria-labelledby`），placeholder 只放格式示例（如 `name@example.com`）；「必填/可选」写进 label 或紧邻文字，不要只靠 placeholder 的颜色。

## ⚙ 必填项要标出来  
`FORM-08` · P1 · designing-interfaces p.41 / Ch.1 What Users Do

十个字段全无标记，提交后才知道第 3、7 栏必填；或者用了红色星号但页面没有图例，用户不知道星号是必填还是注释。

**修**：必填字段的 label 里加可见标记（`<span aria-hidden="true">*</span>`），同时给控件加 `required` 或 `aria-required="true"`；表单顶部放一句「标 * 的为必填」。如果所有字段都必填，就在顶部说明「本页全部必填」，不要每栏都加星。

## 👁 错误就留在表单页上  
`FORM-16` · P1 · designing-interfaces p.416 / Ch.8 Getting Input from Users

提交失败后跳到 `/error`，页面上只有一句「提交失败」；或者弹出模态框列出三条错误，关掉后表单里没有任何标记，用户不记得是哪三项。

**修**：在表单页顶部放错误汇总（`role="alert"`），并在每个出错字段旁放具体说明；提交用 `fetch` 就地渲染，或服务端渲染回同一 URL 并带上错误态，不要 302 到错误页。

## ⚙ 错误提示放在提交按钮上方  
`IDP-18` · P1 · inclusive-design-patterns p.280 / A Registration Form

提交失败后错误框出现在表单最上方，用户还停在底部的提交按钮处，屏幕上没有任何变化，只会反复点提交；或者错误只写在第一个字段旁边，用户不知道是整个表单失败了。

**修**：把错误容器放在 submit 按钮之前（书里的 `#error` 就在按钮上方，p.281）；有错时填入文字，无错时用 `#error:empty { display: none }` 让它不占位（p.281）。错误区同时要能被播报（加 live region 与 role="alert"，p.281）。

## ⚙ 菜单要紧跟在按钮后面  
`IDP-20` · P1 · inclusive-design-patterns p.171 / A Menu Button

按钮在页眉，菜单在页面末尾的 `<div>` 里；点开后按 Tab，焦点跑到页眉后面的其他链接而不是菜单第一项；读屏用户不知道菜单已经打开，也不知道它在哪儿。

**修**：把菜单的 DOM 放在按钮之后（同一父级或紧邻兄弟），用 `hidden` 控制开合（p.171）。不要用 aria-controls 把相隔很远的两个元素硬连起来；确实需要把用户送到远处的菜单时，书里建议用链接（p.171）。

## 👁 0.1 秒内必须看到响应  
`MIM-17` · P1 · designing-with-the-mind-in-mind Ch.19 / We Have Time Requirements

提交后按钮毫无变化直到结果返回；点击后一秒才出现 loading；慢接口期间界面像死了。

**修**：动作一发生就先给本地反馈（按钮进入按下/加载态、锁定重复提交），真实结果回来再更新；网络慢时把「已收到」与「已完成」分成两个状态。

## 🧠 注册墙推到最后一刻  
`SOC-01` · P1 · designing-social-interfaces p.89 / Ch.3 You're Invited!

游客点开帖子先被整页注册墙挡住，标题和回复都看不到；或者读完整帖、点「回复」才弹注册，填完却被送到首页，刚写的草稿没了。

**修**：把注册触发点挂到需要保存或署名的动作上（回复、收藏、发新帖）；拦截时说清「注册后这条回复会以你的名字发布」；注册完成回跳原帖，并把草稿放回输入框。

## 🧠 资料逐字段设可见范围  
`SOC-02` · P1 · designing-social-interfaces p.143 / Ch.4 Where's the Rest of Me?

资料页只有一个「公开我的资料」总开关，生日、城市、真实姓名同进同出；用户为了不暴露其中一项，只好把整页清空，社区里全是没有资料的空白头像。

**修**：给每个字段配一个可见范围选择器，默认取最窄一档；页面上提供「他人看到的样子」预览；不得不强制公开的字段要写明「所有人可见」，不要默默公开。

## ⚙ 署名回显只给名字和头像  
`SOC-03` · P1 · designing-social-interfaces p.169 / Ch.4 Where's the Rest of Me?

回帖框旁写着「张三 · 28 岁 · 上海」，而帖子实际只带名字和头像；或者用户以为这些会随帖一起公开，于是不敢发帖。

**修**：把回显块收成头像加展示名两项，旁边给「查看公开资料」链接；需要换身份发文时，在同一处给身份切换入口。

## ⚙ 每条内容身边都有举报入口  
`SOC-05` · P1 · designing-social-interfaces p.390 / Ch.11 Watson, Come Quick! / Forum

只有主帖底部有「举报」，回复没有；或者全站唯一的举报入口是页脚一个邮箱，让成员自己写信说是哪一条。

**修**：在每条帖子、每条回复的溢出菜单里放「举报」；点开就地展开类别选择，提交后回到原帖；菜单里同时给「不感兴趣」，把「举报违规」和「不想看」分开。

## 🧠 显示出来的数字都会变成绩分  
`SOC-06` · P1 · designing-social-interfaces p.241 / Ch.6 Would You Buy a Used Car from This Person?

头像下面挂着「声望 4820」和在榜名次；于是出现互赞小圈子、为冲榜发的灌水帖，以及反复小改旧帖把自己顶回首页。

**修**：只显示能解释后果的数字——回复数、被收藏数，它们指向内容本身；把「贡献分」「名次」这类人与人可比的数值从公开界面撤掉，或改成不可比的标签。真要保留某个人气数字，就别同时提供任何基于它的排序。

## 🧠 开站只开三个话题  
`SOC-07` · P1 · designing-social-interfaces p.514 / Ch.15 Good Cop, Bad Cop

首页列着一排板块，多数零帖或只有一帖；新用户第一屏全是「暂无主题」；同一批人散在几个相近板块里各说各的。

**修**：上线时只留一个主话题加一个置顶欢迎帖；新板块只在收到连续请求时从主话题里分出去，分的时候把相关旧帖一起搬过去，别让新板块开局就是空的。

## ⚙ 帖子默认倒序  
`SOC-08` · P1 · designing-social-interfaces p.323 / Ch.9 The Global Soapbox

列表按「最后回复」或热度混排，新帖被压到很后面；时间戳就在旁边，但顺序和时间对不上，列表头也不说当前是按什么排的。

**修**：默认排序键设为发布时间降序；需要「最后回复」排序时，作为可切换的第二选项，并在列表头写明当前用的是哪一档。

## 🧠 改稿不顶帖  
`SOC-09` · P1 · designing-social-interfaces p.324 / Ch.9 The Global Soapbox

改一个错别字，帖子就跳到列表第一位；有人靠反复小改把自己钉在首页；读者按时间读下来，发现顺序被编辑动作打乱。

**修**：保存编辑只写 updated_at 并渲染「已更新」徽标，排序继续用发布时间；确有重大更新时，由作者另发一条新帖并在旧帖里链过去。

## 👁 低分评论默认折叠  
`SOC-10` · P1 · designing-social-interfaces p.523 / Ch.15 Good Cop, Bad Cop

争议串里最刺眼的回复永远排在最上面、占满整屏；或者反过来，一被踩就直接删掉，读者只看到「该评论已删除」的空洞，还要追问「楼上说了什么」。

**修**：每条回复给一个可折叠容器，低于阈值时收成一行「这条回复被折叠 · 展开」；阈值放进阅读设置，允许读者关掉折叠；排序仍按分数，但别把折叠线藏成不可见。

## 🧠 过滤他，但别让他知道  
`SOC-19` · P1 · designing-social-interfaces p.489 / One of Us, One of Us

被过滤者的帖子在自己页面上正常显示，退出登录或用别的账号看就消失；或者相反，他自己看到「你的内容已对部分成员隐藏」，于是换个号回来。

**修**：过滤在读取侧生效：过滤者看不到，被过滤者照常看到自己的帖子，且收不到任何「被过滤」提示；给过滤者一条「查看被过滤内容」的路径，方便他自己回看与调整。

## 🧠 公开群要留一块给非成员看  
`SOC-20` · P1 · designing-social-interfaces p.493 / One of Us, One of Us

搜到群名，点进去只有「加入后可查看内容」；或者公开群根本不进搜索索引，只能靠别人发链接。

**修**：公开群详情页给成员数、最近几条公开帖、置顶规则；其余内容加入后解锁，列表里用锁标把两部分分开。

## 🧠 会变成永久结果的动作要能撤销  
`UNDO-03` · P1 · designing-interfaces p.300 / Ch.6 Doing Things: Actions and Commands

点删除，那行直接从列表消失：没有提示、没有回收站、没有撤销入口；归档、发布、批量改状态同理——要么立刻生效且无法回退，要么只回一句「操作成功」。

**修**：给每个写操作配一条回退：软删除（`deleted_at` 置位，列表默认过滤）+ 列表底部「已删除 1 项 · 撤销」，或写一条反向操作进撤销栈（改名可逆名、状态改回）。软删除保留 30 天再清（应用值，非原书），原书只要求「能被撤销」。

## ⚙ 必填符号要配一句图例  
`USWDS-01` · P1 · uswds Form > Identifying required fields

每个标签后面都挂一个红色星号，但页面顶部、表单标题周围没有任何解释；或者相反：只标了必填，可选字段毫无标记，用户看不出还能跳过。

**修**：表单顶部加一行图例，例如「标有红色星号（*）的为必填项」；每个控件补 `required` 属性；可选字段的标签末尾加「（可选）」，不要靠留空表示。

## ⚙ 带分段的号码别拆成多个框  
`USWDS-03` · P1 · uswds Text input > Accessibility guidance > Avoid splitting numbers

电话三个框「区号」「中间三位」「最后四位」，读屏一次只念一个框；卡号四框各四位，粘贴时只落进第一格；用户从通讯录复制整串号码，得手动切三段。

**修**：合成一个 `tel` 或 `text` 框，用 input mask 显示分隔符（如 `___-___-____`）；解析时去掉空格与连字符再存储，不要要求用户自己敲连字符。

## ⚙ 下拉的标签不能被默认项顶替  
`USWDS-04` · P1 · uswds Create a user profile > Date of birth > Accessibility > Always use a label on the Select component

月份下拉前面没有「月」字，唯一的提示是展开后第一项「- 请选择 -」；读屏只念「组合框」；选好月份后，页面上再也找不到这一栏问的是什么。

**修**：给下拉配 `<label for="…">`（如「月」），默认项保持「- 请选择 -」；不要把标签用 `display:none` 或 `.sr-only` 藏掉——它必须可见。如果视觉上需要更紧凑，把标签放在下拉正上方而不是删掉。

## ⚙ 选择不该顺手提交表单  
`USWDS-05` · P1 · uswds Date picker > Accessibility guidance > Avoid auto-submission

国家下拉里按方向键往下浏览，每过一项整页就刷新；日期选择器点完月份表单立即提交；筛选项一改就跳到结果页，回退后选项已被重置。

**修**：删掉 `change` 事件里的 `submit()` 或 `location.href`；改为下拉 +「继续」按钮；如果确实需要即时反馈，就地更新结果区（fetch 后替换局部内容），不要提交整页。

## ⚙ 别替用户改姓名的大小写  
`USWDS-06` · P1 · uswds Create a user profile > Name > What not to do

输入 `mcnamara`，离开字段后变成 `Mcnamara`；导出的名单里所有姓氏都是全大写；中文、荷兰语姓名里的词间小写被吃掉。

**修**：去掉姓名输入框上的 `text-transform: capitalize/uppercase`；后端不做 `.title()`、不做首字母大写，只 `trim()` 首尾空格；展示时也用原样值，不要另存一份「格式化后的姓名」。

## ⚙ 不写「不是 X，而是 Y」的对偶  
`DS-01` · P1 · humanizer SKILL.md §A.1 / Pattern 1

「这不是一次升级，而是一次重新出发。」「我们提供的不是工具，而是伙伴。」

**修**：删掉否定半句，只留 Y，再补一个具体事实：改为「这次只改了搜索框和结算页」。否定半句确实在纠正读者已有误解时才保留。

## ⚙ 开场先报幕，算毛病  
`DS-06` · P1 · humanizer SKILL.md §A.4 / Pattern 4

「接下来，让我们一起看看这次更新带来了什么。」「话不多说，直接上重点。」

**修**：删掉报幕句，第一句就写事实：改成「这次更新加了批量导出」。删掉的是整个开场铺垫，不是把它改得更短。

## ⚙ 英文文案不拿破折号当万能连接符  
`DS-08` · P1 · humanizer SKILL.md §B.8 / Pattern 8

"The new dashboard — rebuilt last month — loads faster."

**修**：把每处破折号换成标点并重写句子：改成 "The new dashboard, rebuilt last month, loads faster." 删掉的是两个破折号，换上的是逗号。

## ⚙ 英文文案不靠 -ly 副词加强语气  
`DS-09` · P1 · stop-slop references/phrases.md § Adverbs

"This update is significantly faster and truly simpler."

**修**：逐条删掉副词，让事实自己承担语气：改成 "This update is faster and simpler." 删掉的是 significantly 和 truly，动词和形容词都没动。

## ⚙ 别夸用户的问题好  
`FLUENT-28` · P1 · fluent2 Content engineering / Evaluative language

每次回答前先夸一句问题提得好；用户只是点了个按钮，回复里也出现 Awesome job；一连串对话的开头都是同一种夸奖，句子被复制粘贴；把夸奖删掉后信息一条不少。

**修**：删掉开场那句评价，直接给答案；需要过渡就用一句事实性说明（正在查什么、用了哪份数据）。把 Great question、Awesome job 这类短语加进文案检查的词表。

## 🧠 用描述可观察行为的机器动词  
`FLUENT-29` · P1 · fluent2 Content engineering / Non-anthropomorphic

「我理解你的感受」「我帮你想想」「我觉得这样更好」——每句都在暗示系统有内心活动；同一段里既说系统「想要」帮忙，又给不出它实际做了什么；出错时写「我搞砸了」，用户不知道哪一步失败。

**修**：把心理动词换成可观察动作：「已读取」「正在检索」「将按 X 处理」「没有找到」。每句都能回答「系统实际做了什么」；说不出来的句子删掉。

## 👁 拒绝了就要说，还要说为什么  
`FORM-15` · P1 · about-face-4 p.647 / Ch.21 Design Details: Controls and Dialogs

在只收数字的字段里按字母，屏幕毫无反应，光标不动、没有任何文字；用户反复按几次，最后换了个键盘。

**修**：拒绝时在字段旁给一行即时说明（「此处只能输入数字」），把被拒的字符说清楚；配合 `aria-live="polite"` 让读屏也能听到。不要只把边框闪一下红色。

## 🧠 用日常词替机构名目  
`GDS-01` · P1 · gds-style-guide A–Z / F / fine

正文出现「financial penalty」「罚款决定书」「行政处罚事项」；同一句里再补一个括号（即罚款），说明作者也知道读者不懂。用户读完罚则页，仍要回头查「financial penalty 到底是不是罚款」。

**修**：把机构名目替换成读者会说的词：financial penalty 改 fine；「行政处罚决定」改「罚款」；「追缴通知」改「补交」。找不到日常词时，改写成「它是什么、拿它做什么」（见 GDS-05），不要新造一个更长的名目。

## 🧠 法律行话必留，就配平实摘要  
`GDS-04` · P1 · gds-style-guide A–Z / L / Legal content

页面只有一段粘来的法条或合同全文，没有摘要、没有「这对你意味着什么」；用户滚到底仍不知道自己的义务。或者摘要在页面最底部，长度和原文差不多。

**修**：在原文之上加一小段摘要，按顺序回答：这件事是什么、对谁有影响、什么时候要做、不做会怎样；摘要用日常词，原文折叠或放到次级区域并标「法律原文」。摘要句数按内容定，不要写成第二份法条（本处 3–5 句为应用值，非原书）。

## 🧠 名目词换成「是什么、拿它做什么」  
`GDS-05` · P1 · gds-style-guide A–Z / P / Proforma

表单说明写「请提交 proforma」「下载相关材料」；用户不知道要下什么、填完交给谁。或者页面列出「手续」「材料」若干，每一项都要点开才知道是不是自己要的那份。

**修**：把名目词换成「名词＋用途」：proforma 改成「一份模板，用来填写你的联系方式」；「相关材料」改成具体文件名，并在旁边写交到哪里、什么格式。一个名目词对应一个具体物件，不要用「材料」「手续」打包。

## 🧠 摘要不重复标题和正文  
`GDS-08` · P1 · gds-style-guide A–Z / S / Summaries

标题「申请学生贷款」，摘要「如何申请学生贷款」；或摘要把正文第一句原样抄一遍；列表页每条摘要都像标题的复读。反过来，摘要写成「点击了解详情」，同样没有新信息。

**修**：摘要写「谁、能得到什么、有什么条件」里标题没覆盖的那一项；删掉与标题重复的词；一条摘要只补一个新信息。写完后遮住标题读一遍，如果能独立回答一个问题，才算合格。

## 🧠 缩写首次出现要展开  
`GDS-10` · P1 · gds-style-guide A–Z / C / COTS

正文第一段就写「按 CIS 申报」，全篇没有出现过 Construction Industry Scheme；或全称藏在页面最底部的小字、折叠区块里。同一个缩写在同一页反复出现，每次都不解释。

**修**：在缩写首次出现处写成「全称（缩写）」或「缩写（全称）」，后文统一用缩写、不必每次重复展开。页面只有一个缩写时也要展开；全称太长时，展开后允许后文只用缩写。

## 🧠 同一个对象只留一个说法  
`GDS-11` · P1 · gds-style-guide A–Z / L / local authority

导航写「地方政府」，正文写「本地议会」，帮助页又写「地方当局」；同一份表单里三个词轮换。或者正文用简称、表格标题用全称，读者要停下来确认是不是同一个对象。

**修**：列一张术语表，一个对象只登记一个词；选定后全局替换同义叫法。确需保留旧词（法律名、专名）时，在首次出现处写「X（即 Y）」，之后仍用选定的那个词。

## 🧠 别拿流程名当字段名  
`GDS-12` · P1 · gds-style-guide A–Z / S / sign in or log in

表单里一栏标签写「登录」，输入框却只收手机号；或按钮写「登录」，字段写「账号信息」。同一屏里按钮和字段共用同一个词，用户分不清哪句是说动作、哪句是说内容。

**修**：把字段标签换成用户要输入的对象：「用户名」「密码」「国家保险号」；按钮写动作（「登录」），字段写内容，两者不共用同一个词。多段式登录把每一步的输入对象写进标签，而不是重复「登录」。

## 🧠 错误信息要平实、正面、直给  
`GOVUK-06` · P1 · govuk-design-system Error message / Be clear and concise

「抱歉，您的输入有误，请重新填写。」——没说错在哪、没说怎么改，还加了两层客套。

**修**：删掉「抱歉」「请」，直接说对象与动作：「手机号需要 11 位，请重新输入」→ 再去掉「请」：「手机号需要 11 位数字」。

## ⚙ 错误文案的禁词  
`GOVUK-07` · P1 · govuk-design-system Error message / Do not use

「Oops！出错了，请检查您的输入是否 valid。」——一句里踩了幽默、客套、术语三个坑。

**修**：按「对象 + 需要什么」重写：说清哪个字段、需要什么、怎么改；删掉所有客套与评价性形容词。

## ⚙ 「通过…，使…」没有主语  
`GRAM-01` · P1 · tushu-bianji-jiaodui-shouce PDF p.73 / 书页 58 / 语法规范·成分残缺

- 「通过勾选此项，使通知静音」
- 「经过优化，使加载时间缩短」
- 「由于版本升级，使旧配置失效」
- 句首是「通过 / 经过 / 由于 / 听了 / 看了」＋逗号，逗号后紧跟「使 / 让」

**修**：二选一：删掉「使 / 让」，让后面的名词直接当主语；或者把介词短语改成主语（「勾选此项，通知就会静音」）。

## ⚙ 减少用分数，不用倍数  
`GRAM-06` · P1 · tushu-bianji-jiaodui-shouce PDF p.80 / 书页 65 / 语法规范·数量表达

- 「加载时间降低了三倍」
- 「错误率下降了两倍」
- 「文件体积缩小了三倍」
- 「省了三倍的流量」

**修**：换成减少的比例：「降到原来的三分之一」「降低 40%」「省下约 30% 流量」。表示**增加**时才用倍数（「提高到两倍」「是去年的三倍」）。

## 🧠 一个概念只用一个名称  
`MIM-14` · P1 · designing-with-the-mind-in-mind Ch.16 / Many Factors Affect Learning

「账号 / 账户 / 用户 ID」混用；「项目」既指整个工作区又指其中一页；同一个动作在按钮上叫「保存」、在提示里叫「提交」。

**修**：维护一份词表（概念 → 唯一首选词 + 禁用同义词），文案、导航、错误提示都从表里取；代码里的变量名可以不同，界面文字必须一致。

## 🧠 建群说清是「被邀请」还是「已被加入」  
`SOC-13` · P1 · designing-social-interfaces p.493 / One of Us, One of Us

通知写「张三邀请你加入〈装修交流〉」，点开却已经在群里、已经开始收消息；或者反过来写着「你已加入」，实际还要点同意。

**修**：通知按实际状态二选一：「张三邀请你加入 X」配接受与拒绝；或「你已被张三加入 X」配退出链接。两种状态不共用一套文案，也不共用同一个按钮。

## 🧠 删帖要给理由  
`SOC-14` · P1 · designing-social-interfaces p.370 / Ch.10 Comments

帖子无声消失，作者只看到内容不见；或者通知只写「违反社区规定」，不说是哪一条，也不给申诉去处。

**修**：删除时给作者一条通知：引被违反的规则条目，加一句具体说明，加申诉入口；公开侧保留「该内容已被移除」的位置，不要留空洞。

## 🧠 举报回执不许诺具体动作  
`SOC-16` · P1 · designing-social-interfaces p.526 / Ch.15 Good Cop, Bad Cop

回执写「我们会尽快删除该内容」或「违规者已被处理」；实际只是转人工，用户第二天回来看内容还在，于是不再举报。

**修**：回执只说三件事：已收到、会交给谁看、会不会再联系；同时把被举报内容从举报者视野里隐藏（待处理期间）。处理结果另发一条通知。

## 🧠 规则页要好找、写得死清  
`SOC-17` · P1 · designing-social-interfaces p.513 / Ch.15 Good Cop, Bad Cop

规则只在注册页的条款勾选框里出现过一次；或者三十条混在一页长文里，没有一条能对上具体行为，版主说「违规」时没人知道指的是哪句。

**修**：页脚固定「社区规则」入口；内容按「可以做什么 / 不可以做什么 / 违规怎么处理」三分；每条给短标题和一个具体例子，删帖通知直接引标题。

## ⚙ 提示的第一句要说明它是什么  
`USWDS-12` · P1 · uswds Alert > Accessibility guidance > Start the alert's text with a word describing the alert type

红色横幅正文只写「邮箱格式不正确」，没有「错误」二字；绿色横幅写「完成」，用户分不清是保存成功还是提交成功；图标是装饰，读屏念不出来。

**修**：首个词写类型：「错误：邮箱格式不正确」「已保存」「警告：会话即将过期」；图标加 `aria-hidden="true"`，让文字承担全部信息；颜色只做辅助。

## ⚙ 问「曾用名」，不问「婚前姓」  
`USWDS-13` · P1 · uswds Create a user profile > Name > What not to do

婚姻登记、改名申请里写「Maiden name」，男性申请人只能留空或乱填；变性或通过法院改名的人，看到这个词会不知道自己的旧名该不该写。

**修**：标签改成「曾用名（previous name）」或「曾用姓氏」；说明写「如你改过姓名，请填写此前使用的姓名」；设为非必填，或者明确写「没有则跳过」。

## 🧠 出事涉及钱和数据时不许轻佻  
`VOICE-05` · P1 · conversational-design p.79 / Ch.3 The Principles in Practice

支付失败页写「哎呀，钱包君有点小情绪」；数据丢失提示配一张哭脸插画；错误页上的玩笑比补救入口更显眼。

**修**：涉及扣款、丢数据、不可撤销操作的失败页，换成三件东西：发生了什么、你的数据现在怎样、下一步点哪里。把玩笑和拟人化自称从这一页删掉。

## ⚙ 别把用户的东西叫「我的」  
`VOICE-15` · P1 · conversational-design p.109 / Ch.4 The Power of Personality

导航写「我的账户 / 我的订单 / 我的收藏」；同一屏里「我的 X」和「为你推荐」并排；标题里「我的」出现三次以上。

**修**：去掉所有格：把「我的订单」改成「订单」，用页面标题和位置说明这是谁的；必须区分时才写「你的订单」。一次清理成一套，不要页与页之间不统一。

## 🧠 不要用波浪断口截断条形  
`BDV-03` · P1 · better-data-visualizations p.86 / Part II Chart Types

条形中段出现两道波浪线，线上下的条长被压缩；同一张图里有的条被截、有的没被截；图的标题强调「差距很大」。读者只能看到一个长度，无法还原真实比例。

**修**：要放大同类差异，换图型而不是截条：改画点图（dot plot）或斜率图，差异靠点的位置表达；或者保留完整条形，把要强调的差值直接标在图上（数字标签、差值线）。纵向轴截断与条形断口是两件事，后者不能用「轴可以截断」来辩护。

## 🧠 非零基线要讲明  
`DATA-03` · P1 · storytelling-with-data p.68 / Ch.2 Choosing an Effective Visual

纵轴截在 3.9%–4.1% 的趋势图，没有任何缩放提示：两条几乎重合的线看起来一条在暴涨；图上没有起点标注、没有断轴标记、标题里也没写区间。

**修**：三选一：保留纵轴但把起点值标在刻度上；加断轴标记；在标题或副标题里写明区间（例如「纵轴 3%–4%」）。不要用截断轴讲「暴涨」，除非在原始量级上涨幅也成立。

## 👁 颜色不编码数值  
`DATA-04` · P1 · storytelling-with-data p.121 / Ch.4 Focus Your Audience's Attention

用红→蓝的色相渐变表示金额高低，而不是同一色的深浅；或图例写「越红越差」，读者还是得猜深红和紫红哪个更差。灰度打印或色盲模拟后，大小关系整个消失。

**修**：把承载数值的维度从色相换成长度（条形）、位置（折线/散点）或同一色的饱和度/明度（热图）。色相只用来区分类别，并且配图形、文字做第二重编码。

## 🧠 按 8% 与 0.5% 自查色盲  
`DATA-06` · P1 · storytelling-with-data p.137 / Ch.4 Focus Your Audience's Attention

用红/绿一对颜色区分正负值或达标/未达标，且没有正负号、箭头、明度差；红绿色盲用户看到的是两块几乎一样的色块，灰度打印后同样失效。

**修**：把红绿换成蓝橙（作者常用蓝表示正、橙表示负，p.137），或改成同一色相的深浅加正负号、箭头等第二重编码。上色后用色盲模拟器（Vischeck、Color Oracle，p.138）看一眼再交付。

## ⚙ 折线只连连续数据  
`DATA-11` · P1 · storytelling-with-data p.61 / Ch.2 Choosing an Effective Visual

横轴是「华北 / 华东 / 华南 / 西南」这类无序类目，却画成折线，读者会以为中间存在某种过渡；或者把不同渠道的快照用折线连起来，暗示逐月变化。

**修**：横轴是类目（无序或只有名义顺序）时换成条形图，横向条形最容易读（p.73）。只有横轴是时间或其他连续量时才用折线，时间点还要等距（p.62）。

## 👁 热图必须配图例  
`DATA-13` · P1 · storytelling-with-data p.59 / Ch.2 Choosing an Effective Visual

一张按销售额上色的表格没有任何色标；读者不知道深色是高还是低，也不知道是绝对阈值还是相对排名。或者色标只有「低—高」两个词，没有方向。

**修**：在表格旁或上方放一个连续色标，标出两端各代表什么（例如「低 ← → 高」并给出最小值和最大值），颜色与单元格用的是同一套。颜色之外保留数字：热图是在数字之上加线索，不是替代数字。

## ⚙ 避免次坐标轴  
`DATA-14` · P1 · storytelling-with-data p.84 / Ch.2 Choosing an Effective Visual

左边「收入（百万）」、右边「员工数」，两条曲线被调成互相贴合的形状；或者轴的量程被凑成让两条线在某个季度交叉。读者会读出「相关」的结论。

**修**：先问这两组数是否真的需要同图比较。需要就改成：把数值直接标在点上（去掉一根轴），或上下拆成两张共享横轴的图。确实要保留双轴时，至少别把两条线的量程调成互相迎合。

## 👁 预测与实际不能画成同一条线  
`DATA-26` · P1 · storytelling-with-data p.171

预测段和实际段同色、同线宽、同实线，只在前者末端接上后者；一条线从头连到尾，看不出从哪里开始是预测。

**修**：让两段在视觉上分开：线型、线宽或颜色至少改一项，并在交界处标注「预测开始」；不要只靠终点的小圆点暗示。

## 👁 画出来的尺寸要跟数值成正比  
`VDQI-01` · P1 · the-visual-display-of-quantitative-information p.53 / Ch.2 Graphical Integrity

相邻两根柱子的数值是 1 比 1.1，柱高却是 1 比 2；两个圆的数值 2 倍，半径却做了 4 倍（面积变成 16 倍）。轴上的刻度本身等距，但柱子、圆、图标的尺寸不是按同一比例放大。

**修**：挑编码用的那个量（长度、面积、半径），按数值直接换算：条形图只用长度，面积图把面积做成数值的比例（半径取平方根——应用值，非原书）。改完在屏幕上量一对柱子的高度比，应当等于它们的数值比。

## 🧠 编码维度不超过数据的维度  
`VDQI-02` · P1 · the-visual-display-of-quantitative-information p.68 / Ch.2 Graphical Integrity

一维的销量用「宽×高」两个方向一起编码；三维柱体给每根柱子加了纵深；饼图加了厚度，做成 3D。数据只有一列，图上却有长、宽、体积三个量在变。

**修**：回到一维：每个数值只占一个视觉维度（长度最稳），其余维度留给分类、标签、分组。要表达第二列数据，就换一种图（散点、小多图），不要在同一根柱子/同一个饼上加第三个维度。

## 👁 面积编码不能同时改宽高  
`VDQI-03` · P1 · the-visual-display-of-quantitative-information p.67 / Ch.2 Graphical Integrity

气泡图里数值 2 倍、半径 2 倍（面积 4 倍）；地图上的圆按数值直接设 `r`；方块图标把 `width` 和 `height` 一起按数值乘。

**修**：让**面积**与数值成正比：半径取数值的平方根再乘系数（`r = k * Math.sqrt(v)`——应用值，非原书）。有现成阈值时用面积比逐对验证：数值比 4 比 1，面积比也该是 4 比 1。

## 🧠 横纵同时拉伸，失真会相乘  
`VDQI-04` · P1 · the-visual-display-of-quantitative-information p.58 / Ch.2 Graphical Integrity

同一份数据，换成又高又窄的画布（高度拉两倍、宽度压一半），曲线立刻显得陡；或者把时间轴压短、量值轴拉高，年化 5% 画成断崖上升。

**修**：换画布尺寸时只动一个方向，或干脆不换：图表容器的长宽比随数据定（见 `VDQI-22`），缩放用容器等比缩放而不是各自拉伸。发布前把同一份数据在两个尺寸下并排看一遍，斜率的视觉差应当只来自数据。

## 👁 柱底不落在零，负值会被藏起来  
`VDQI-05` · P1 · the-visual-display-of-quantitative-information p.51 / Ch.1 Graphical Excellence

柱形图里全是正高度，数据里却有一段亏损；纵轴刻度从 -5 开始，第一根柱子仍有可观高度；正负值同图时，零线不在轴底。

**修**：柱状图的轴从零起（`min: 0`），负值向下画。要强调变化幅度而非绝对量时，改用折线并明确标出纵轴范围（见 `VDQI-07`），不要用「从负值起画」的柱子。

## 👁 别给数据加假透视  
`VDQI-14` · P1 · the-visual-display-of-quantitative-information p.113 / Ch.5 Chartjunk

柱子斜着画、有侧面和顶面；饼图做成厚片；3D 效果里远处的柱子更短；坐标平面带有透视网格。

**修**：回到正交投影：柱状图、饼图、散点图全部平视。想让图「有层次」就用留白、灰阶与大小对比，不用纵深。已经用了 3D 的图表库，把 `view3D` 之类关掉。

## 👁 小图标只表意，不当点击目标  
`FLUENT-26` · P1 · fluent2 Iconography / Size and interaction

16px 的齿轮图标自己当设置入口，四周没有按钮容器；工具栏排着一串 12–16px 图标，功能只能靠悬停提示猜；触屏上手指按下去同时压住两三个图标；图标的可点区域就是图形本身，边缘没有余量。

**修**：需要图标表意的可点位置，把图标放进按钮，让按钮本体达到最小可点尺寸（阈值见 WCAG-01）；独立入口改成文字按钮或「图标 + 文字」。图标留在按钮里只负责画，不负责命中。

## 👁 32px 画布里方形取 24px  
`ICON-01` · P1 · the-icon-handbook p.72 / Ch.5 Drawing for balance and consistency

方形图标四边几乎贴到画布边缘，与旁边的圆形、星形并排时明显又大又重，整排图标不像同一个重量级。

**修**：把方形图标的外接框从 32px 画布缩到 24px，四周各留 4px 空白；其他形状不要跟着统一缩到 24px，按各自视觉重量围绕这个框定大小（见 ICON-02）。

## 👁 方形要画得最小  
`ICON-02` · P1 · the-icon-handbook p.72 / Ch.5 Drawing for balance and consistency

方形图标是整排里视觉上最大、最重的一个；圆形画得比方还小，星形缩在角落。

**修**：先把方形缩到整套里最小的外接尺寸，再按各形状的视觉重量把圆、星、十字逐个调大；不要用统一外框去裁所有形状。

## 🧠 小尺寸是重画，不是缩小  
`ICON-07` · P1 · the-icon-handbook p.98 / Ch.6 Modern challenges of icon creation

小尺寸图标一看就是从大图缩下来的：细线消失、笔画糊在一起、圆角变成灰边，和旁边同尺寸的图标比更灰更软。

**修**：按目标尺寸重新定线宽、圆角和细节，而不是缩放路径；把大尺寸里靠细节才成立的部分删掉，换成该尺寸能站住的外形。

## 👁 小尺寸的直边压整像素  
`ICON-08` · P1 · the-icon-handbook p.41 / Ch.3 Drawing at 16 pixels

favicon 或任务栏小图标放大看，矩形边框、竖线边缘是两像素宽的浅灰过渡；缩回原尺寸像蒙了一层雾。

**修**：把直边的坐标从半像素位置挪到整数像素；需要一条细线时，用占满整像素的填充条，而不是骑在像素缝上的描边。

## 🧠 先移除，再判断要不要图标  
`ICON-12` · P1 · the-icon-handbook p.35 / Ch.2 Everything in moderation

每个标题、每条列表项、每个按钮都配了图标；把图标层关掉，界面的功能和可读性没有任何变化。

**修**：逐个图标做减法：先隐藏它做对比；没有它时信息照样清楚、操作照样找得到的，删掉；留下来的要能说清它强化了什么。

## 👁 动效只动当前操作的那一块  
`FLUENT-31` · P1 · fluent2 Motion / Focus

打开右侧面板时整页内容横向位移；点一个小按钮，整张卡片放大；勾一个选项，列表其余行跟着抖一下；页面滚动位置在动画里被带着走，用户要重新找回刚才读到的地方。

**修**：只给被操作的元素加过渡（transform/opacity），父容器与相邻元素不加动画；确实需要交代来源时，让新内容自己淡入，别让整页跟着推。动画结束后检查滚动位置有没有被改动。

## ⚙ 短于 100ms 就来不及被看见  
`MOTION-04` · P1 · designing-interface-animation p.74 / Be Quick, Be Readable: Timing

`transition-duration: 80ms` 的提示条、菜单或展开，播放只有两三帧：用户只看到结果，没看到过程；录屏逐帧回放能看出中间态，正常速度下就是一次跳变。

**修**：把低于 100ms 的 duration 改到 100ms 以上（界面动效按 MOTION-01 从 200ms 起取值）；如果这条动效本意就是「没有过渡」，那就删掉 transition 直接换终态，不要留一个看不见的动画。

## ⚙ 界面动效的建议上限是 500ms  
`MOTION-05` · P1 · designing-interface-animation p.75 / Be Quick, Be Readable: Timing

主流程里每个转场 700–900ms：点一次要等，连点三次就是两秒多；用户开始连点同一个按钮想跳过动画，或者在动画没播完时切走。

**修**：把常规界面动效（状态切换、模态、抽屉、页面局部转场）压到 500ms 以内；确实要更长的（开场、hero、软件演示）单独归类，不按界面转场计时，并按 MOTION-15 配暂停控制。

## 🧠 动效必须有目的  
`MOTION-10` · P1 · designing-interface-animation p.63 / Have a Known Purpose

评审时问「这段为什么在动」，回答是「感觉更有生气」；或者一个弹窗同时淡入、缩放、位移，三段各有各的缓动，却都说不出各自解决什么。

**修**：给每条动效写一行「目的 + 设计结果」（例如「让用户看到商品已加入购物车」）；写不出来的先删掉，再讨论要不要重做。

## 🧠 大幅位移要能关掉动效  
`MOTION-13` · P1 · designing-interface-animation p.235 / Provide an Option to Reduce Animation

首页有全屏视差或整屏状态切换，页面上找不到任何动效开关；设置里也没有相关项。用户只能靠关掉 JavaScript 或系统动画来躲开。

**修**：在导航或设置里加一个全局的动效开关，默认开；关掉时停掉大面积位移、视差与自动播放，而不是只把透明度变化放慢。

## 🧠 超过五秒要能暂停  
`MOTION-15` · P1 · designing-interface-animation p.239 / The WCAG on Animation

自动轮播的 banner 没有暂停按钮，手指刚要按就翻页；自动滚动的新闻条只能等它滚完；轮播在获得焦点时也不停。

**修**：给超过五秒的自动动效加播放/暂停按钮，并让它在被交互时自动暂停；控件本身要能获得焦点、能用键盘操作（p.238）。

## ⚙ 只动高性能属性  
`MOTION-16` · P1 · designing-interface-animation p.77 / Animate the Most Efficient Properties

动的是 width、height、top、left、margin 或 box-shadow：列表展开时整页文字跟着重排、明显掉帧；滚动到同一屏时有可感知的顿挫。

**修**：把动 left/top 改成动 `transform: translate()`；把动 width/height 改成 `transform: scale()`；除遮罩与颜色之外的外观变化尽量换成 opacity 叠层。确需动清单外的属性，先查它的渲染代价（p.77 末尾指向 csstriggers.com）。

## 🧠 首屏图不许懒加载  
`IMO-13` · P1 · image-optimization p.294 / Lazy-Loading Offscreen Images

首屏 hero 图带 `loading="lazy"`；折线以下的图片与首屏图同样处理；LCP 元素是图片但请求发起时间明显偏晚。

**修**：首屏图片用默认的立即加载（必要时配 `fetchpriority="high"` 与预加载），只给首屏外图片加 `loading="lazy"`。

## 👁 补到不难看为止，只得最低留白  
`RU-SP-01` · P1 · refactoring-ui p.67 / Ch.3 Layout and Spacing

区块之间 8–12px、卡片内边距 12px；区块靠 1px 边框和背景色区分，而不是靠空白；一屏塞满内容，最外层容器边缘直接贴着元素；表单项之间只隔 8px。

**修**：把现有间距翻倍再回看：卡片内边距 12 → 24，区块之间 16 → 32，页面左右留白 16 → 32（这些目标值为应用值，非原书）；不够再加一档，不要在原来的档位上下微调。

## 👁 组外间距要大于组内间距  
`RU-SP-03` · P1 · refactoring-ui p.99 / Ch.3 Layout and Spacing

表单里「标签—输入框」的间距和两个字段组之间的间距一样大（都 16px）；标题下方留白与标题上方留白相等，读者分不出标题属于哪一段；列表项间距与行高相当，几条长文本糊成一片。

**修**：组内用小的那一档、组间用大的那一档：标签与输入框 8px，字段组之间 32px；标题上方的间距改为下方的 2 倍以上；列表项间距若与行高相当，就把它加到行高的 1.5–2 倍（8px / 32px / 1.5–2 倍均为应用值，非原书）。横向排列的按钮组同理，组间用 group gap、组内用细间距。

## ⚙ 尺度里任意两档至少差 25%  
`RU-SP-04` · P1 · refactoring-ui p.72 / Ch.3 Layout and Spacing

尺度表里同时存在 12px 和 14px、16px 和 18px；实际取值时这两档肉眼分不出来，最后随手挑一个，系统形同虚设。

**修**：把尺度表按顺序算一遍相邻比值：比值小于 1.25 的两档合并（12/14 只留 12，16/18 只留 16）；1.25 是应用值——把原书的 about 25% 落成可判定的阈值，非原书。可以写成一条脚本检查：对排序后的 token 列表逐对断言 v[i+1] / v[i] >= 1.25。

## 🧠 改动先算系统影响面  
`ATOM-01` · P1 · atomic-design p.129 / Ch.5 Maintaining Design Systems

同一个自定义下拉在三个页面各有一份实现；某页把它换成浏览器原生下拉解决了性能问题，另外两页照旧。或者同一个按钮在四处各有一份样式副本，改一次颜色要动四个文件。

**修**：改之前先列出这个组件还被哪些页面、哪些产品用到，再决定动系统还是动这一页。决定只改这一页时，在记录里写明为什么这次不上升到系统层。

## 🧠 破相回源头层修  
`ATOM-02` · P1 · atomic-design p.46 / Ch.2 Atomic Design Methodology

同一个卡片在名字短的列表页正常，在长名字页面被挤成五行；那一页单独加了截断或写死了高度，其他页面同一组件照破。或者同一组件的间距在三个页面被三次单独覆盖。

**修**：把规则定在组件上：名字最多几行、超出怎么截断、最小宽度多少。改组件，所有实例一起变；页面层只负责内容，不负责给某个实例擦屁股。

## 🧠 新组件先按一次性处理  
`ATOM-03` · P1 · atomic-design p.143 / Ch.5 Maintaining Design Systems

库里有七八个只在某一个页面出现过一次的卡片变体；每个需求的默认动作都是「加个组件」，没人问过它会否被复用；同一个卡片因为两个团队各提一次需求而存在两个名字。

**修**：把入库判断写进请求流程：新需求先在本应用内按一次性实现，等第二个团队或第二个产品也要用它，再提升为库里的模式。提升时按结构重命名，并把原始需求写进条目。

## 🧠 删组件要给过渡  
`ATOM-04` · P1 · atomic-design p.144 / Ch.5 Maintaining Design Systems

某次发版后几个产品页面同时报样式错，因为它们引用的组件被静默删除；或者库里的条目先消失，才有人在群里问「那个卡片哪去了」；文档里还写着已被删掉的组件。

**修**：给组件加弃用标记：条目顶部写弃用原因与替代，列表里标记 deprecated，并列出仍在使用的页面。依赖清零后再真正删除；替代没就位之前不宣布弃用。

## 🧠 组件条目要写组成与用处  
`ATOM-11` · P1 · atomic-design p.30 / Ch.1 Designing Systems

想改一个卡片，只能在代码里全局搜索类名猜影响面；「这个高亮块挺好看，但它在哪用？」——库里答不上来；改完组件后靠线上报错才知道漏了哪个页面。

**修**：在组件条目上记组成与使用位置：由哪些子模式拼成、被哪些模板引用。自动生成最好，手工维护也比没有强；每次改动前先看这份清单再定回归范围。

## 🧠 命名不绑位置与内容  
`ATOM-15` · P1 · atomic-design p.163 / Ch.5 Maintaining Design Systems

库里有「首页轮播」「详情页推荐位」「618 商品卡片」这类名字；同一个卡片换个内容就要新建一个组件；想复用一个模式时，得先绕过它的名字。

**修**：用结构命名（carousel、card、list），把位置与内容留给使用处；已经按位置或内容命名的，改名并在条目里注明旧名。做界面盘点、把内容模糊掉再看结构，能帮团队跳出当前页面的语境。

## ⚙ 只有 `VITE_` 前缀的变量进客户端  
`TOOL-07` · P1 · vite-docs Vite 文档 / Env Variables

前端代码里读 `import.meta.env.API_KEY` 得到 `undefined`，却又是「配置没错」；或者反过来，把 `VITE_` 当成命名前缀给私钥加上，构建产物里能搜出密钥明文。两种症状同源：把前缀当风格，而不是当可见性开关。

**修**：可公开的配置加前缀（`VITE_API_BASE`），在代码里读 `import.meta.env.VITE_API_BASE`；私钥、服务端令牌不加前缀，只在服务端使用，客户端不得读取。

## ⚙ React 19 用 `createRoot` 挂载，不再 `ReactDOM.render`  
`TOOL-11` · P1 · react-19-docs React 19 Upgrade Guide / Removed: ReactDOM.render

入口文件里 `import ReactDOM from 'react-dom'` 之后调 `ReactDOM.render(<App />, el)`；升级到 19 后白屏，控制台报 `ReactDOM.render is not a function`。或混着两套：一处 `createRoot`、另一处仍是旧入口，导致同一容器被挂两次。

**修**：改成 `import { createRoot } from 'react-dom/client'`，然后 `createRoot(el).render(<App />)`。同一个容器只创建一次 root，重复调用 `createRoot` 于同一节点会给出警告。

## 🧠 React 19 水合用 `hydrateRoot`  
`TOOL-12` · P1 · react-19-docs React 19 Upgrade Guide / Removed: ReactDOM.hydrate

`import ReactDOM from 'react-dom'` 后调 `ReactDOM.hydrate(<App />, el)`；或升级后控制台报 `hydrate is not a function`。另一种症状是「水合了但整页重绘」——用了 `createRoot` 去接管服务端渲染的 HTML。

**修**：改成 `import { hydrateRoot } from 'react-dom/client'`，然后 `hydrateRoot(el, <App />)`。水合的 HTML 必须是同一次渲染的结果，否则会出现水合不匹配（mismatch）警告。

## 🧠 Next.js 只有 `NEXT_PUBLIC_` 进浏览器  
`TOOL-17` · P1 · next-js-docs Next.js 文档 / Environment Variables > Runtime Environment Variables

浏览器代码里读 `process.env.API_KEY` 得到 `undefined`，而服务端同一行却正常；或者反过来，`NEXT_PUBLIC_STRIPE_SECRET` 这类带密钥名字也带公开前缀的变量出现在客户端包里。

**修**：只在浏览器用的配置加 `NEXT_PUBLIC_`；密钥、服务端令牌不加前缀，只在 Server Component、route handler 或 server action 里读。

## ⚙ 不在测试里等固定时长  
`TOOL-26` · P1 · playwright-docs Playwright 文档 / Page.waitForTimeout

测试里出现 `waitForTimeout(500)`、`sleep(1)`；为了修一个偶发失败，把等待时间从 500 加到 2000；CI 里同一套用例时红时绿，重跑就好。

**修**：把「先等一会儿再断言」改成直接把断言写出来（断言自带重试，见 TOOL-28）；确实要等状态就等具体条件（可见、可用、URL 变化），不要等时间。

## ⚙ `app/**/route.ts` 按 HTTP 方法名导出处理函数  
`TOOL-33` · P1 · next-js-docs Next.js 文档 / route.js / Reference / HTTP Methods

`app/api/orders/route.ts` 里写 `export default async function handler(request)`；或方法函数返回普通对象 `{ ok: true }`，没包成 `Response`；或文件里放了 JSX 组件当接口用；或需要 DELETE 却只导出了 POST。

**修**：按方法名导出，并显式把响应返回出去。文档第一个示例的形态就是最短写法：`export async function GET() { return Response.json({ message: 'Hello World' }) }`；要自定义状态码与响应头就 `return new Response('Success!', { status: 200 })`。只实现一部分方法就只导出那几项；`OPTIONS` 可以省略，同页注释写明没定义时 Next.js 会自动补一个并带 `Allow` 头。

## ⚙ `metadata` 只能从 Server Component 的 page/layout 导出  
`TOOL-34` · P1 · next-js-docs Next.js 文档 / generateMetadata / generateMetadata function

`'use client'` 打头的 `page.tsx` 里还留着 `export const metadata = { title: '…' }`；把 metadata 挂在 `components/` 里某个 client 组件的导出上，指望它给页面加标题；一个文件里同时有 `export const metadata` 和 `export async function generateMetadata`。

**修**：把元数据挪到该路由段的 `page` 或 `layout`（Server Component）里；要随路由参数或外部数据变化就换成 `generateMetadata`，从 `props` 拿 `params`、`searchParams`。交互仍放在 client 子组件里，由 server 的 page 把它组合进来（见 TOOL-16），不必为了一段交互把 page 整体标成 client。

## ⚙ `app/**/error.tsx` 必须是 Client Component  
`TOOL-35` · P1 · next-js-docs Next.js 文档 / error.js / Examples / Global Error

`app/dashboard/error.tsx` 没有 `'use client'`；或 `'use client'` 被写在 import 之后、不再是指令；或默认导出的组件不接 `reset`，回退 UI 只剩一行「出错了」，用户除了刷新没有别的路；或在 `global-error.tsx` 里又写 `export const metadata`。

**修**：首行写 `'use client'`；默认导出组件，props 取 `{ error, reset }`，把 `reset` 接到「重试」按钮上，把 `error` 交给错误上报（示例在 `useEffect` 里 `console.error(error)`）。要在根 layout / template 这一层也兜住，就另加 `app/global-error.tsx`，它自带 `<html>`、`<body>`。页面元数据仍留在该段的 page / layout 里（见 TOOL-34）。

## 🧠 用 `use()` 读 Promise 的前提：缓存、Suspense 边界、不 try/catch  
`TOOL-37` · P1 · react-19-docs React 文档 / use(promise) 的 Caveats

组件里出现 `try { const data = use(promise) } catch (e) { … }`；控制台报「Suspense Exception: This is not a real error!」，或者错误被本地 catch 吃掉、界面停在 loading；`use(fetch('/api/albums'))` 把取数写在渲染里，每渲染一次 fallback 闪一次。

**修**：Promise 在渲染之外创建（事件处理、路由 loader、Server Component），或由模块级缓存、框架的缓存给出，保证同一份数据拿到同一实例；`use` 直接写在渲染里，外面包 Suspense、再套 Error Boundary；不要为了绕开挂起去读 `promise.status` 这类字段。

## 🧠 表单提交写成 Action，pending 与复位交给 React  
`TOOL-38` · P1 · react-19-docs React 文档 / Actions

组件里有 `const [isPending, setIsPending] = useState(false)`，提交函数里 `setIsPending(true)` 与 `setIsPending(false)` 夹着 await；成功后再手写一句把输入框清空；按钮的 `disabled` 绑在手写的 pending 上；提交串了两个，pending 提前变 false。

**修**：把提交函数改成 Action（可以 async），用 `useActionState` 取三件套，表单写 `<form action={formAction}>`，按钮 `disabled={isPending}`；失败就从 Action 返回错误值，由 `state` 渲染。要留住输入值，就把它放进 state 再传给字段的 `defaultValue`。

## 🧠 登录只做一次，状态文件不进版本库  
`TOOL-40` · P1 · playwright-docs Playwright 文档 / Authentication / Introduction

每个 spec 的 `beforeEach` 里都 `goto('/login')` 再填表单、点提交；`git ls-files` 里能看到 `playwright/.auth/user.json`，review 的 diff 里带 cookie；CI 整套跑时失败集中在登录步骤，像是被限流；多个 project 各自登录一遍，套件时间随用例数线性涨。

**修**：建 `tests/auth.setup.ts`，登录成功后 `await page.context().storageState({ path: authFile })`；config 里加一个 `{ name: 'setup', testMatch: /.*\.setup\.ts/ }` 的 project，业务 project 用 `use: { storageState: 'playwright/.auth/user.json' }` 并声明 `dependencies: ['setup']`；把 `playwright/.auth` 写进 `.gitignore`，状态过期就删掉重建。多个角色就多跑几个 setup，再按文件或 describe 用 `test.use({ storageState: … })` 各自指定。

## 🧠 vi.mock 工厂里不要引用文件级变量  
`TOOL-42` · P1 · vitest-docs Vitest 文档 / vi.mock

`vi.mock('./api.js', () => ({ fetchUser }))` 里的 `fetchUser` 是文件顶部声明的 `vi.fn()`，跑起来工厂返回 `{ fetchUser: undefined }`，用例报 `fetchUser is not a function`；把 `vi.mock` 挪到文件末尾也不管用；有时报 `Cannot access ... before initialization`。

**修**：把共享值挪进 `const mocks = vi.hoisted(() => ({ fetchUser: vi.fn() }))`，工厂里写 `mocks.fetchUser`。不要提升行为时用 `vi.doMock`，但它只影响调用之后的动态 import，已经静态导入的模块改不动。

## 🧠 假定时器开了要在 afterEach 里还原  
`TOOL-43` · P1 · vitest-docs Vitest 文档 / vi.useRealTimers

单个用例跑是绿的，整文件跑就红；后一个用例里的 `setTimeout` 回调永远不执行；`Date.now()` 返回测试里设死的日期；换一下用例顺序，失败跟着换位置。

**修**：成对写：`beforeEach(() => { vi.useFakeTimers() })` 配 `afterEach(() => { vi.useRealTimers() })`。`advanceTimersByTime` 只在假定时器生效期间推进时间，别在还原之后调。

## 🧠 测试里用 AxeBuilder 扫一遍并断言 violations  
`TOOL-48` · P1 · axe-playwright-docs axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder

测试里只有 `console.log(results)` 或 `expect(results).toBeTruthy()`；断言了 `results.passes.length > 0`；页面明显缺 `alt`、缺 `label` 时用例照样绿；`new AxeBuilder({ page }).analyze()` 前面没有 `await`，断言的是一个 Promise 对象。

**修**：写成 `const results = await new AxeBuilder({ page }).analyze();` 再 `expect(results.violations).toEqual([]);`。失败时想直接看懂原因，就把 `violations` 映射成 `id` 加 `help` 的字符串数组再断言，别只打印整个对象。

## ⚙ 覆盖 WCAG 层级要显式给两个 tag  
`TOOL-49` · P1 · axe-playwright-docs axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#withTags

`withTags('wcag2a')` 之后号称「AA 也扫了」；只写 `new AxeBuilder({ page })`，从没声明过层级；评审问「我们按哪一版 WCAG 扫」时答不上来；升级 axe-core 后测试结果不变，但规则条数变了。

**修**：按项目声明的标准写 tag 数组：WCAG 2.0 A 加 AA 用 `withTags(['wcag2a', 'wcag2aa'])`，要更晚的层级再按文档的 tag 表加上 `wcag21a`、`wcag21aa`（同样是两个一起给）。把这份清单收进一个测试辅助函数，别在每个用例里各抄一遍。

## 🧠 incomplete 与 violations 分开处理  
`TOOL-52` · P1 · axe-core-docs axe-core 文档 / axe.run / Results Object

测试只读 `results.violations`；`incomplete` 被 `concat` 进 `violations` 一起断言（于是人工项变成红灯，被人顺手加进忽略列表）；CI 日志里从没出现过 `incomplete`；同一页面两次扫描 `incomplete` 数量变了，没人能解释。

**修**：分两条断言，各给出口：`expect(results.violations).toEqual([]);` 之后单独处理 `results.incomplete`——要么把它映射成 review 清单（规则 id、target、help）写进构建产物或 PR 评论，要么断言为空并在旁边注明「这些节点已人工确认，见某条记录」。让 CI 对 `incomplete` 也红时，理由要写在同一处。

## 🧠 断言键用审计 ID 或 `categories:<id>`，`error` 档才拦构建  
`TOOL-54` · P1 · lighthouse-ci-docs Lighthouse CI 文档 / configuration > assert > assertions

构建一直绿，日志里却全是断言失败（清一色 `warn`）；写了 `categories:performance` 就以为 LCP、CLS 被一起守住了；只给字符串档位、不给 options，于是拿默认阈值卡所有审计。

**修**：按要守的对象选键：单条审计用审计 ID（`largest-contentful-paint`、`color-contrast`），分类总分用 `categories:<categoryId>`。按要守的值选属性：分数用 `minScore`，条数用 `maxLength`，毫秒这类数值用 `maxNumericValue`。同一套断言要分 URL 时用 `assertMatrix` 加 `matchingUrlPattern`；每个键都显式给 options，不靠默认值。

## 🧠 v4 只写 `@import "tailwindcss"`，三条 `@tailwind` 指令已移除  
`TOOL-57` · P1 · tailwind-docs Tailwind 文档 / Removed @tailwind directives

项目已经装到 v4，入口 CSS 仍是 `@tailwind base;` / `@tailwind components;` / `@tailwind utilities;` 三连；页面看上去完全没样式，但终端没有任何报错；或者为了「保险」把 `@import "tailwindcss";` 追加在三条之后，两套引入叠在一起。

**修**：把三条整段删掉，换成一条 `@import "tailwindcss";`，放在入口 CSS 顶部；自己的其它 `@import` 放在它后面（v4 会自己打包这些导入，见 `Tailwind 文档 / Build-time imports`）。升级工具 `npx @tailwindcss/upgrade` 会顺带改这一处，但跑完要看 diff。

## 🧠 v4 的主题配置写在 CSS 的 `@theme` 里，旧 JS 配置只能走 `@config`  
`TOOL-58` · P1 · tailwind-docs Tailwind 文档 / Theme variables / What are theme variables?

仓库里还留着 `tailwind.config.js`，刚改过 `theme.extend.colors` 但在 v4 里不生效；`@theme` 与 config 同时存在、只有一半值生效；或者有人「修好」了报错，做法是删掉 config 却没把值搬进 CSS。

**修**：把 config 里的主题值逐项写成 `@theme` 里的 CSS 变量，命名跟着命名空间走（颜色 `--color-*`、字体 `--font-*`、断点 `--breakpoint-*`），搬完删掉配置文件。确实要整套沿用旧 JS 配置（旧插件、旧预设）时，在入口 CSS 用 `@config "../tailwind.config.js";` 显式引入。另外 `corePlugins`、`safelist`、`separator` 这三个选项 v4 不支持，safelist 改用 `@source inline()`。

## 🧠 Vite 项目接入 v4 用 `@tailwindcss/vite` 插件，不是 postcss 里的 `tailwindcss`  
`TOOL-59` · P1 · tailwind-docs Tailwind 文档 / Using Vite

`vite.config.ts` 里没有 `tailwindcss()`，样式全靠 `postcss.config.mjs` 的 `tailwindcss: {}`；装的是 v4 的 `tailwindcss`，postcss 配置却一行没改；升级后报 PostCSS 插件解析/加载类错误，或 `app.css` 里写什么都不产出；同时装了 `@tailwindcss/postcss` 但仍写着旧键名。

**修**：装 `tailwindcss` 与 `@tailwindcss/vite`，在 `vite.config.ts` 里 import 插件并放进 `plugins` 数组（位置没有要求，跟着其它插件即可）；再把 postcss 配置里的 `tailwindcss` 项删掉——如果那个 `postcss.config.mjs` 只为 Tailwind 存在，整个文件可以删。项目里还挂着 `postcss-import`、`autoprefixer` 的，文档说 v4 已自己处理导入与前缀，这两项可以撤。

## 🧠 v4 只支持现代浏览器：Safari 16.4 / Chrome 111 / Firefox 128  
`TOOL-60` · P1 · tailwind-docs Tailwind 文档 / Browser requirements

项目升到了 v4，而 `browserslist` 或验收清单还停在 iOS 15 / Safari 15 这一档；需求里写着要兼容旧安卓 WebView 或 IE；真实旧设备上打开是「有 HTML 没样式」，而不是某几个圆角不对。

**修**：把目标浏览器基线定到 Safari 16.4 / Chrome 111 / Firefox 128 起，再引 v4。覆盖要求比这更旧时，文档给的方案是留在 v3.4 直到浏览器支持要求变化——不要一边升 v4 一边承诺旧浏览器，那部分只能另出一条降级产物。

## ⚙ 中文正文两端对齐  
`CLREQ-01` · P1 · clreq 6.2.2.1 Necessity for line adjustment（p.86）

正文段落右缘呈锯齿，每行末字忽左忽右，与栏线、页脚对不上；查 CSS 看到正文容器是 text-align: left 或 start，全页没有一条对齐的右缘。

**修**：把正文容器改成 text-align: justify，并用 em 定行宽（如 max-inline-size: 40em）让每行落满整字；清掉为左对齐加的 text-align-last: end 之类覆盖。（40em 为应用值，非 clreq）

## ⚙ 中文对齐不只是调词距  
`CLREQ-02` · P1 · clreq 6.2.2.1 Necessity for line adjustment（p.86）

DevTools 里 word-spacing 被写成一个非零值，中西之间的空隙被均匀放大，标点两侧与汉字字距纹丝不动；西文多的行缝隙宽得能塞字，纯中文行照样紧排。

**修**：去掉 word-spacing 的手工补偿，交给 text-align: justify 的默认行内调整；标点宽度用 text-spacing-trim，中西间距用 text-autospace（两者落地都需确认支持，见边界）。

## 👁 先挤压，挤不动才拉伸  
`CLREQ-03` · P1 · clreq 6.2.2.2 Reduction and expansion of inter-character spacing（p.87）

行末只差一两个字，整行字距却被均匀拉开；标点两侧的白很宽，字缝反而紧，说明调整方向做反了。

**修**：让正文走 text-align: justify 的默认收缩路径，不要用 letter-spacing 手工补差；标点挤压交给 text-spacing-trim（落地需确认支持）。必须手调时，先压标点两侧，再动字距。

## 🧠 段首缩两个字  
`CLREQ-08` · P1 · clreq 6.2.1.1 First-line indents（p.79）

段落靠空行或 margin 分隔，首行却顶格；或缩进只有 1em，看着像西文的首行缩进，和中文正文的方块感不搭。

**修**：p { text-indent: 2em; margin-block: 0 }；缩进量跟着字号走，不要换算成 px，否则换字号时缩进就不到两个字了。

## 🧠 中文段间不加间距  
`CLREQ-09` · P1 · clreq 6.2.1.1 First-line indents（p.80）

每个 <p> 带 1em 上下边距，正文段落之间出现比行距宽一截的缝，读者会把每段都当成新小节的开始。

**修**：正文 p { margin-block: 0 }，段落分隔靠 text-indent: 2em；小节分隔用 margin-block-start 单独做，不要用空段落撑。

## 👁 汉字与西文之间最多四分之一字  
`CLREQ-10` · P1 · clreq 6.3.3 Mixed text composition in horizontal writing mode（p.101）

「用 Figma 做设计」这类混排里，间距靠手打空格，有的地方空、有的地方不空、有的地方打了全角空格；或者中文与英文紧紧相贴，看不出词界。

**修**：优先让 UA 处理：text-autospace: normal（落地需确认支持）；不支持时不要在文案里塞半角空格去补，交给字体；确实要插时统一用 U+2009 窄空格，全篇一种插法。

## 🧠 中文有横排与直排两种行文模式  
`CLREQ-15` · P1 · clreq 2.1.1 Writing modes in Chinese（p.8）

直排页面用 transform: rotate 或逐字换行拼出来，标点不跟着转向、行序也不对；或整站只做横排，繁体语境的直排内容被硬压成横排。

**修**：用 writing-mode: vertical-rl 交给 UA 处理字形与标点方向；行内西文用 text-orientation 选 upright 或 mixed；不要用 transform: rotate 模拟整页竖排。

## ⚙ 中西间距不在中文标点前后调整  
`CLREQ-17` · P1 · clreq p.101

「你好，world」里逗号前后各插一个窄空格，标点被推开；或标点前出现一道不该有的缝。

**修**：只在实际相邻的汉字与西文字母或数字之间加间距，且加在字与字之间；标点前后不调整。

## 👁 中西间距最小挤到 1/8 汉字宽  
`CLREQ-18` · P1 · clreq p.89

两端对齐把「中文A中文」里的缝完全挤没，西文字母贴着汉字，字面糊成一片。

**修**：给中西间距设下限 1/8 汉字宽，压缩到这个值就停；不要再用负字距或负外边距继续挤。

## ⚙ 汉字成行时字框紧贴  
`CLREQ-21` · P1 · clreq p.94

整段中文正文被全局加了字距，字与字之间出现均匀的缝，行长和阅读节奏都散了。

**修**：把中文正文的字距从具体值改回 normal，并清掉源码里用来撑开字间的全角空格。

## ⚙ 字号用 px 或 rem，不用 em  
`RU-TY-02` · P1 · refactoring-ui p.107 / Establish a type scale

样式表里出现 `font-size: 1.25em` / `.875em`；DevTools 的计算字号出现 17.5px、13.125px 这类阶梯外的值，而且同一组件嵌在不同父级里字号会变。

**修**：把参与字号阶梯的 `font-size` 改成 rem（或 px）；确实需要跟随父级缩放的局部才保留 em，并让那处不承担阶梯档位。

## ⚙ 长文段落每行 45–75 字符  
`RU-TY-03` · P1 · refactoring-ui p.114 / Keep your line length in check

1440px 宽的容器里正文一行横跨 120 个以上字符；读第二行时要回头找行首，或者不小心把同一行读两遍。

**修**：给正文列单独限宽（书里给的 20–35em 直接可用；也可以写 `max-width: 65ch`，这个值是应用值，非原书）；正文与图片、宽组件混排时，仍然只对段落限宽，让图片溢出到更宽的容器里。

## ⚙ 行高写成无单位数值  
`TYPO-02` · P1 · on-web-typography p.100 / Ch.5 Measure and line-height

`body { line-height: 24px }` 下面既挂 13px 的注释又挂 32px 的标题：注释的行距被撑开，标题的行距被压扁到字挤在一起。浏览器放大或改字号时行高纹丝不动，只改字号的那一档立刻崩。

**修**：把 `line-height` 的 px / % / em 改成无单位数值：`line-height: 24px` → `line-height: 1.5`，`line-height: 150%` 也改成 1.5。（1.5 为应用值，非原书；正文 1.5–1.6、小字略高、大标题 1.1–1.2 那一组分档请另按字号定。）只有确需与字号无关的固定行距（单行按钮定高之类）才保留 px。

## ⚙ 标题字号要跟语义层级走  
`TYPO-10` · P1 · on-web-typography p.104 / Ch.5 Headlines

文章页 h1 与 h2 同尺寸，只有颜色不同；滚到第二节时读者以为进了新文章，回顶部确认自己还在原文。有的页面 h3 反而比 h2 大，按字号排出来的目录与真实结构对不上。

**修**：把 h1–h6 写成严格递减的一串（相邻档至少差 15%，应用值，非原书），并让每一级标题在全站只对应一个尺寸；卡片标题这类非文档结构的标题另立一套，不要复用 h1 的档位。

## 👁 字体加载不得造成布局跳动  
`TYPO-11` · P1 · on-web-typography p.63 / Ch.3 Loaded assets

弱网下先看到排成 6 行的正文块，字体一到变成 5 行，下面所有内容整体上移，正在读的那段从眼皮底下跳走；页脚位置、滚动条长度都跟着变，手指还在原来的位置。

**修**：给文字容器预留与 webfont 一致的空间：用调过度量的回退字体（`size-adjust`、`ascent-override` 之类），或按 webfont 的度量给标题行高与列宽定值；再用 `font-display: swap` 让文字先出来，别等字体。回退字体选 x-height 与字宽最接近的一款。

## 👁 布局不能押在字体的精确尺寸上  
`TYPO-12` · P1 · on-web-typography p.36 / Ch.3 Web fonts

标题容器定死宽高，字体没来时标题换成回退字体排成三行，撑破盒子压住下面的按钮；导航项按 webfont 的字宽算好间距，回退字体下最后一项被挤到第二行，菜单高度跟着变。

**修**：把定死的文字盒换成内容驱动：宽度用 `max-width` 配 `ch` 或百分比，高度用 `min-height` 或 padding，不用固定 `height`；需要视觉锁定时给容器设 `aspect-ratio`，而不是按字形算死的像素。行高与字距用无单位值，让回退字体自己算。

## 🧠 别为等字体把正文藏起来  
`TYPO-13` · P1 · on-web-typography p.63 / Ch.3 Loaded assets

弱网下页头与图片先出现，正文区一片空白，几秒后文字才浮现；关掉 JS 或字体请求被拦截时，正文永远不出现，只剩骨架与标题图，读屏软件也读不到内容。

**修**：用「先显示回退字体」替掉「先隐藏」：删掉字体加载开关上的 `display: none` / `visibility: hidden`，改成 `font-display: swap`，把 webfont 当渐进增强；必须延后时也只延后装饰性大字，不让正文参与。

## 🧠 自动测试只覆盖能程序化的部分  
`A11Y-12` · P2 · accessibility-for-everyone p.107 / Automated tests

团队把 axe 或 Lighthouse 跑绿就写「可及性通过」；焦点顺序、读屏播报、错误提示的措辞没人真走一遍。另一种反向误用：验证器不通过就一律当缺陷，包括为浏览器前缀故意写的不合法代码。

**修**：把自动检查当第一道闸，让它拦下能程序化的错；发布前安排人做整体评估——按关键任务走键盘、开读屏、过测试矩阵。验证器报错先分诊：是缺陷，还是「有理由地不合法」（原书明确说后者可接受，p.111）。

## 🧠 读屏与键盘分开测，也要一起测  
`A11Y-13` · P2 · accessibility-for-everyone p.114 / Testing Keyboard Navigation

只按 Tab 走一遍就写「键盘没问题」，全程没开过读屏；或者只开读屏用快捷键跳，一次 Tab 没按，焦点顺序的问题于是没暴露。测试报告只有一种输入方式的记录。

**修**：测试矩阵里把输入与输出各列一栏：纯 Tab/Shift+Tab、纯读屏浏览、键鼠加读屏叠加，三种组合都跑关键任务。每次改交互都重跑，而不是只在改版时验一次。

## 🧠 测试者要熟悉他所用的辅助技术  
`A11Y-14` · P2 · accessibility-for-everyone p.115 / Finding participants

招募来的测试者第一次开读屏，卡在朗读速度与快捷键上；报告里一半问题是「不会用」而不是页面问题；换一位熟练用户复测，结论完全反过来。

**修**：招募时先问「你平时用什么读屏或键盘操作，多久用一次」，把熟练使用者与新手分开记录；新手卡住的地方单独记成学习成本，不要直接进缺陷列表。要测学习成本，就明确写成另一项测试。

## ⚙ 列表的选中状态只能用一种写法  
`APG-11` · P2 · wai-aria-apg Listbox Pattern / WAI-ARIA Roles, States, and Properties

- 选项既有 `aria-selected="true"` 又有 `aria-checked="false"`，读屏念「未选中」但视觉上是选中态。
- 一部分选项用 `aria-selected`，另一部分用 `aria-checked`，同一列表两套语义。
- 点击切换只更新其中一个属性，另一个停在旧值。

**修**：选定一种：可多选的列表用 `role="option"` + `aria-selected`；需要复选语义时用 `role="option"` + `aria-checked`（如 `role="listbox"` 内配 `aria-checked` 的复选列表），全列表统一。改状态时只走一个写入口。扫描器判法：容器 `role="listbox"` 内若同时存在带 `aria-selected` 与带 `aria-checked` 的选项，判失败；同一选项上同时带这两个属性，也判失败。

## 🧠 树的上下方向键只移焦点不展开  
`APG-14` · P2 · wai-aria-apg Tree View Pattern / Keyboard Interaction

- 按 Down 经过折叠节点时它自动展开，一路按下去整棵树全开。
- 按 Up 回退时子节点仍然开着，焦点回溯要多按好几次。
- 读屏在移焦点时连续播报「已展开」，用户以为自己在开合树。

**修**：上下键只改当前焦点索引（roving tabindex 或 `aria-activedescendant`），不碰 `aria-expanded`。检查 `focusin` / `focus` 处理函数里有没有顺手写展开逻辑，有就删掉。开合由另外的键或 Enter 承担，本条不规定是哪个键。状态同步：`aria-expanded` 只在真正开合时改。

## 🧠 树里焦点和选中要能看出是两处  
`APG-15` · P2 · wai-aria-apg Tree View Pattern / About This Pattern

- 焦点移走时，原来的选中项也跟着褪色——因为选中样式挂在 `:focus` 上。
- 焦点项和选中项同色，用户无法判断当前选中的到底是哪几条。
- 读屏报「已选中」，画面上却只有一圈焦点环，看不出选中范围。

**修**：两套样式：焦点用 `:focus-visible` 的轮廓线，选中用底色或勾选标记，二者可以叠加在同一条上。状态也分两处存：焦点走 `tabindex` / `aria-activedescendant`，选中走 `aria-selected`。不要用一个 `.active` 类同时驱动两边。

## 🧠 微调时焦点留在输入框里  
`APG-19` · P2 · wai-aria-apg Spinbutton Pattern / Note

- 点加号后焦点落在按钮上，再敲数字改不了值。
- 按 Tab 到加号按钮加一次值，焦点留在按钮上，要再 Tab 一次才回输入框。
- 读屏在点加号后播报「按钮」，新值没被念出来。

**修**：加减按钮设 `type="button"` 且 `tabindex="-1"`，不占独立停靠点；在按钮的 `mousedown` 上 `preventDefault()`，保住文本框的焦点。值更新后把焦点显式还给 input，新值同步写进 `aria-valuenow`。

## 🧠 名字用界面上的可见文字  
`APG-20` · P2 · wai-aria-apg Rule 2: Prefer Visible Text

- 按钮上写着「删除」，`aria-label="移除"`，读屏念「移除 按钮」。
- 工具条图标旁有可见文字「搜索」，按钮却写 `aria-label="search"`，站内两套词。
- 改版把「保存」换成「发布」，名字里还是「保存」，读屏停在旧词上。

**修**：让可见文字本身成为名字：把文字放进元素里（纯图标按钮用 `.visually-hidden` 包一段），删掉另写的 `aria-label`；文字在元素外时，用 `aria-labelledby` 指向它的 `id`。

## 🧠 引用名压过其他命名来源  
`APG-21` · P2 · wai-aria-apg Naming with Referenced Content Via aria-labelledby

- 元素同时带 `aria-label="关闭"` 和 `aria-labelledby="t"`（`#t` 里写着「取消」），读屏念「取消」。
- 改了 `aria-label` 里的词，播报一个字没变。
- 按钮上的可见文字被 `aria-labelledby` 指向的隐藏文本盖掉，念的和看的不一致。

**修**：一个元素只留一条命名路径：要引用就删 `aria-label`；要写字符串就删 `aria-labelledby`。名字对不上预期时，先找 `aria-labelledby` 指向的节点。

## 🧠 名字里不写角色名  
`APG-22` · P2 · wai-aria-apg Composing Effective and User-friendly Accessible Names

- `<nav aria-label="导航">` 播报成「导航 导航 地标」。
- `<button aria-label="按钮 关闭">` 播报成「按钮 关闭 按钮」。
- 页面上「搜索」按钮被命名成「搜索按钮」，念出来是「搜索按钮 按钮」。

**修**：把角色词从名字里删掉，只留功能或对象：`<nav aria-label="产品">`、`<button aria-label="关闭">`。

## 🧠 说明放描述，别塞名字  
`APG-25` · P2 · wai-aria-apg What ARE Accessible Names and Descriptions?

- 标签写成「手机号（11 位，不带空格）」，控件列表里每一项都拖着一段要求。
- 错误提示、格式说明全写进 `aria-label`，读屏一次念出整句。
- 输入框下方的说明文字是可见的，但没关联，读屏直接跳过。

**修**：说明单独写成一个元素，用 `aria-describedby` 指过去：`aria-describedby="hint-tel"` 配 `<p id="hint-tel">11 位数字，不带空格</p>`。

## 🧠 同类地标要分别命名  
`APG-26` · P2 · wai-aria-apg General Principles of Landmark Design › Step 3: Label areas

- 页头、侧栏、页脚各有一个 `<nav>`，都没命名，读屏的地标列表里三行「导航」。
- 两个 `<nav>` 只给了一个 `aria-label`，另一个还是默认名。
- 页面上两个 `<aside>` 都不带标签，区域列表里两行「补充信息」。

**修**：给每个实例一个指向内容的短标签：`<nav aria-label="主导航">`、`<nav aria-label="页脚导航">`，标签只写这块区域装什么。

## 🧠 每张幻灯片要有名字  
`APG-27` · P2 · wai-aria-apg WAI-ARIA Roles, States, and Properties › Basic carousel elements

- 每一张都叫「幻灯片」，读屏用户翻页时听到同一句。
- 幻灯片容器没有任何名字：既没引用该张的标题，也没写「2 / 5」。
- 焦点停在下一张按钮上按下去，播报里没有位置感。

**修**：给幻灯片容器一个名字：引用该张标题的 `id`，或用计数 `aria-label="第 2 张，共 5 张"`；取不到内容名时才退到计数。

## 🧠 网格用现成的标签元素  
`APG-28` · P2 · wai-aria-apg WAI-ARIA Roles, States, and Properties

- 表格上方有个 `<h3>本月订单</h3>`，网格容器没有任何名字，读屏只念「网格」。
- 网格写 `aria-label="表格"`，屏幕上方标题却是「本月订单」，两个词对不上。
- 标题是同行的一个 `<div>`，网格没引用它，两者在无障碍树里没有关系。

**修**：给那个可见的标签元素一个 `id`，网格写 `aria-labelledby="<那个 id>"`。

## 🧠 多控件成组必须用 fieldset  
`FDP-10` · P2 · form-design-patterns p.87 / Form Design Patterns

单选组用一个 `<div>` 加一个 `<p>` 当标题；读屏逐个念选项却不说这组问的是什么；复选框组没有组名。

**修**：`<fieldset><legend>通知方式</legend>…</fieldset>`，视觉样式再自定义；`legend` 可以视觉隐藏但必须存在。

## 🧠 组级错误注入 legend  
`FDP-13` · P2 · form-design-patterns p.189 / Form Design Patterns

组级必填未填，只在组旁边写一行红字；读屏聚焦任一选项时听不到「这一组有问题」。

**修**：把错误放进 `legend`（或关联到 `fieldset`），并在视觉上紧贴组标题；与单个选项的错误区分层级。

## 🧠 整组无效时 aria-invalid 加在 fieldset  
`FDP-14` · P2 · form-design-patterns p.191 / Form Design Patterns

组级必填未选，`aria-invalid="true"` 挂在第一个 radio 上；其余选项仍是 `false`；读屏播报与实际错误不对应。

**修**：把 `aria-invalid` 与错误说明挂在 `fieldset`（或组容器）上；单个选项只在自身确有错误时才标。

## 🧠 搜索框也要有（可隐藏的）标签  
`FDP-17` · P2 · form-design-patterns p.270 / Form Design Patterns

搜索框只有 `placeholder` 与一个放大镜图标按钮；读屏念「编辑框」+「按钮」；`<input>` 无 `label`、无 `aria-label`。

**修**：给搜索框配 `<label>`（可用视觉隐藏类），或至少 `aria-label="搜索"`；按钮文案与标签共同说明范围。

## 🧠 筛选别一选就自动提交  
`FDP-19` · P2 · form-design-patterns p.296 / Form Design Patterns

用方向键浏览单选组时结果页不断刷新、焦点丢失；读屏播报被页面重载打断；只能靠 Tab 逐步绕开。

**修**：改为显式提交（「应用筛选」按钮），或用带防抖的提交且保证焦点保留在组内；若必须即时生效，至少让方向键移动不触发提交（监听 click/change 而非 focus）。

## 🧠 上传控件的标签不要随文件名改  
`FDP-20` · P2 · form-design-patterns p.321 / Form Design Patterns

标签从「上传文件」变成「已选择 invoice.pdf」；选第二个文件后标签又变；读屏把文件名当控件名播报。

**修**：标签固定描述用途；已选文件名放在控件旁的独立状态文本里（可用 `aria-live` 播报），不要写进 `label`。

## ⚙ 纯图标徽章也要有可访问名  
`FLUENT-37` · P2 · fluent2 Badge / Accessibility

收件箱旁的纯数字小圆点，读屏念出孤零零的「3」；状态徽章只有一个对勾或感叹号图形，念出来是空白或图形名；徽章整个没进无障碍树，用户不知道有未读。

**修**：给徽章加 aria-label，写清它表达什么（例如「3 条未读」「需要注意」）；图标本身设 aria-hidden，别让它自带的符号名混进播报。纯装饰的小圆点直接从无障碍树里移除。

## 🧠 可聚焦的骨架占位要有名字  
`FLUENT-40` · P2 · fluent2 Skeleton / Loading name

Tab 走到骨架卡片，读屏念「按钮」或者静默；焦点停在一片灰条上，用户不知道在等什么；骨架块被当成一张没有名字的图；加载完成后名称还留在容器上，念的是过期的状态。

**修**：给容器加 aria-label 说明在加载什么（例如「正在加载订单列表」），或关联一段可见标签；骨架图形本身设 aria-hidden；不可聚焦的骨架不必命名。加载结束后把名称与骨架一起撤掉。

## 🧠 追加内容后焦点跟过去  
`IDP-09` · P2 · inclusive-design-patterns p.243 / A Filter Widget

点「加载更多」后按 Tab，焦点从页首第一个链接重新开始，要穿过整页导航才能回到列表；读屏用户听到的是页面顶部的导航，而不是刚加载出来的商品。

**修**：若采用这种做法，给第一条新内容的标题加 `tabindex="-1"`，加载完成后调用它的 `focus()`（p.243）。标题不是可操作元素，用 -1 是为了能被脚本聚焦但不进入 Tab 序列；下一次按 Tab 会落到该条内容的第一个链接。

## ⚙ 导航地标里放链接列表  
`IDP-13` · P2 · inclusive-design-patterns p.128 / Navigation Regions

`<nav>` 里直接并排若干 `<a>`，没有 `<ul>`；读屏念出「导航」之后是一串没有分组的链接；关掉 CSS，这些链接连成一行普通文字，看不出这是一个导航区。

**修**：用 `<nav><ul><li><a href="…">…</a></li></ul></nav>`，一个链接一个 `li`；列表符号用 CSS 去掉，但不要为了好看把 `ul`/`li` 从标记里删掉。

## 🧠 fieldset 没有 legend 就没意义  
`IDP-19` · P2 · inclusive-design-patterns p.274 / A Registration Form

单选或复选组用 `<div>` 加若干 `<label><input>` 拼成，组标题是个 `<p>`：读屏逐个念选项时听不出它们属于同一个问题，也不知道这组有几个选项。反过来的错误也存在：整个表单被一个 fieldset 包住，每个字段前都被加上同一句组名。

**修**：确实有多组字段时写 `<fieldset><legend>配送方式</legend>…</fieldset>`；只有一组时通常不加 fieldset，把组标题写成普通标题或说明文字。组内只有一个字段时也不必加。用了 fieldset 就必须写 legend。

## ⚙ 文章以标题开头，不以日期开头  
`IDP-25` · P2 · inclusive-design-patterns p.77 / A Blog Post

`<main>` 里先是一行「发布于 2024-01-01」，然后才是 h1；读屏用户按 h 键跳到标题时完全没听到日期；视觉上看着挺自然，因为日期字号小、位置靠边。

**修**：把 h1 放在文章内容最前面，日期、作者等元信息放到 h1 之后；元信息用 `<time datetime="…">` 这类语义元素承载，而不是先铺一行 div。

## ⚙ 关闭按钮放最后，别让读屏先念它  
`USWDS-11` · P2 · uswds Modal > Accessibility guidance > Include the X close button at the end of the modal code

打开弹窗，读屏第一句是「关闭 按钮」，弹窗标题要再跳一次才听到；键盘 Tab 的第一站也是关闭，而不是弹窗里的主操作。

**修**：把关闭按钮的标记移到弹窗内容末尾，用绝对定位固定到右上角；弹窗容器加 `aria-labelledby` 指向标题 `id`，需要时再用 `aria-describedby` 关联说明段。

## 👁 欠尺寸目标靠圆形间距隔开  
`WCAG-02` · P2 · wcag Understanding / Target Size (Minimum) > Spacing

标签里的删除叉贴在本体边缘，叉的判定圆压进标签本体；两行 16px 高的小按钮行距只有 1px，上下两行的圆互相交叠；表格行链接右边挂着两个操作图标，图标圆与行链接相接，点行链接却触发了删除；图标之间靠视觉留白骗过了眼睛，几何上仍相交。

**修**：按「圆不相交」重排：让欠尺寸目标与邻目标之间留出足够净距，使那个判定圆放得下（两排图标之间把行距撑开，或把图标间距加大）；或者把其中一个目标做成不小于 24×24，使其退出欠尺寸判定。不要用负外边距、伪元素叠层去缩小视觉间隙——判定看的是命中区。

## 🧠 五秒以内、不并行的动效不必给控件  
`WCAG-07` · P2 · wcag Understanding / Pause, Stop, Hide > Intent of Pause, Stop, Hide

列表页每几秒自动刷新排序结果，不提供停止、也不提供更新频率；行情条在正文旁边滚动，没有任何停止手段；而另一头，一个只有整页加载动画的等待页被塞进「暂停」按钮（过度合规，按钮点了也没意义）；或者把「自动更新」当成五秒内就不用管的类型。

**修**：先判断三件事：是否自动开始（包括聚焦、悬停、滚动进入视口这类间接触发）、是否超过五秒、是否与其他内容并行。三者都成立才加暂停 / 停止 / 隐藏；自动更新内容另加停止或更新频率控制。不成立的场景把多余控件删掉——它增加界面噪音，却不解决任何问题。

## 🧠 知道怎么改就给建议，不知道别编  
`WCAG-10` · P2 · wcag Understanding / Error Suggestion > Intent of Error Suggestion

月份字段输入「12」，只回「无效」；密码规则在提交失败后才第一次出现；错误文案写「输入有误，请重试」；有限值字段（省份、月份、货币）不给可选项；建议与实际规则不一致（提示「至少 8 位」而校验要 10 位）；把建议写成一句道歉。

**修**：让错误文案二合一：说清错在哪 + 怎么改。有限值字段列出允许值或给最接近的候选（「您是不是想输 December？」）；格式类字段给示例；规则类错误先写规则再校验，别让人靠试错。规则本身复杂到无法一句话说清时，给一个可展开的说明入口。

## ⚙ 重复出现的导航，相对顺序要一致  
`WCAG-11` · P2 · wcag Understanding / Consistent Navigation > Intent of Consistent Navigation

首页导航是「产品 / 价格 / 文档 / 博客」，进文档页变成「文档 / 产品 / 价格 / 博客」；搜索框一会儿在右上、一会儿掉到页脚最后一行；跳过链接只在部分模板里存在，或者被塞到导航后面；页脚法务链接组的顺序按栏目变；移动端把导航项重排成按热度排序。

**修**：把重复的导航机制抽成一个组件或模板，跨页面复用同一段源码顺序；需要按断点收起时，收起的是整组，不要在中间插入新的顺序变化；把顺序写进组件契约（谁在谁前面），别让每个页面模板自己排。

## ⚙ 同一功能在各页用同一个名字  
`WCAG-12` · P2 · wcag Understanding / Consistent Identification > Intent of Consistent Identification

站内搜索在 A 页叫「Search」、B 页叫「Find」；同一个保存动作在一页用软盘图标、另一页用对勾图标；可见文字都是「搜索」，可访问名一个叫「Search」、一个叫「Find」（后者还撞上 2.5.3 标签与名称不符）；移动端同一个搜索按钮换成只有图标的按钮，可访问名也跟着换了；同一个「上一页」有时叫「上页」有时叫「后退」。

**修**：给同功能组件一个统一标识来源：同一个组件、同一个文案 key；图标按钮统一图标 + 统一可访问名；响应式换形态时（文字按钮变小图标）保持可访问名不变；语境确实要求不同措辞时，确认用户仍能认出是同一功能。

## 🧠 填完再给反馈  
`WFD-11` · P2 · web-form-design p.251 / Ch.9 Inline Validation

输入第一个字母就出现红色「格式不正确」；还没打完邮箱就提示「域名无效」；输入过程中错误信息不断闪动。

**修**：在 `blur` 或明确的「下一步」时校验单字段，提交时整体校验；已经报过错的字段可以在后续输入中实时清错——两条方向的时机不同。

## 🧠 主色相只取一到三种  
`CLR-03` · P2 · designing-interfaces p.532 / 主色相限一到三种

- 一屏里同时出现品牌蓝、成功绿、警告橙、链接紫和标签青。
- 用户说不出主按钮是哪个颜色，每个模块都像一个入口。
- 每上一个新功能就多一种色相，色板越滚越大。

**修**：把现有色相盘一遍，收敛成一个主色相加少量辅助色相；其余按语义归入固定的成功、警告、错误色组，不再按模块分配色相（应用值，非原书）。

## 👁 焦点态加粗描边，不换控件颜色  
`FLUENT-41` · P2 · fluent2 Color / Focus states

聚焦时按钮整块从灰变蓝；输入框 focus 后底色反转；焦点与选中看起来一样，用户分不清是「马上要操作」还是「已经选中」；焦点只靠阴影变化，截图里看不出来。

**修**：保留控件本体的填充与文字色，把变化放在容器描边：加粗、加外描边或加一圈 outline。焦点描边的对比要单独量（见 FLUENT-23），别用与底色相近的品牌色；焦点与选中用两套可视语言。

## ⚙ 深色主题要在 html 上声明 color-scheme  
`WEB-01` · P2 · web-interface-guidelines README.md / Set the appropriate color-scheme

深色页滚动条是浅灰或白色；`<select>` 弹层白底；日期输入弹出浅色选择器。浅色下看不见，一换深色全冒出来。

**修**：`html { color-scheme: dark; }`；跟随系统用 `light dark`（CSS 标准行为，非原文，属推断）。声明后自带部件改用对应配色：滚动条、表单控件、聚焦环都跟着变。

## 🧠 行内错误信息放在字段上方  
`FDP-03` · P2 · form-design-patterns p.58 / Form Design Patterns

错误提示挤在输入框下方与下一个字段之间，视觉上像属于下一个字段；表单顶部有摘要，但每个字段本身没有任何标记。

**修**：每条字段错误紧贴字段上方输出，并与该字段通过 `aria-describedby` 关联；同时保留顶部摘要作为总览（`FLUENT-10`），两者是分工不是替代。

## 🧠 别把实时校验当默认  
`FDP-05` · P2 · form-design-patterns p.64 / Form Design Patterns

刚敲第一个字符输入框就变红报「格式不正确」；邮箱还没打完就提示「域名无效」；用户每删一个字符都被重新评审一次。

**修**：在**离开字段（blur）或停手片刻**之后校验单个字段，在**提交时**做整体校验；已经报过错的字段可在后续输入中实时清除错误，但不要在干净字段上抢着判错。

## 🧠 别用禁用提交按钮代替报错  
`FDP-06` · P2 · form-design-patterns p.65 / Form Design Patterns

整段表单填完后按钮仍是灰的，找不到是哪个字段不合格；键盘用户 Tab 跳过按钮，读屏也读不到原因。

**修**：按钮保持可点，提交时统一校验并给出错误清单与字段级提示；确实要走「先禁用」的路径时，必须同时给出实时、可见、可读的**原因**。

## 🧠 多数字段必填时改标可选  
`FDP-09` · P2 · form-design-patterns p.81 / Form Design Patterns

几乎每行标签后都挂着 `*`，顶部还有一句「* 为必填项」；用户看不出哪几项能跳过。

**修**：先用问题协议删字段，再判断必填比例：多数字段必填 → 只标可选；必填是少数 → 只标必填。两种标法不同时使用。

## 🧠 最后一步按钮写清动作  
`FDP-12` · P2 · form-design-patterns p.110 / Form Design Patterns

最后一步仍是「提交」或「完成」，用户要回忆前面填了什么；「提交」与「下一步」在同一流程里外观相同，分不清哪次会扣款。

**修**：按钮文案用「动词 + 对象」：下单、支付、发布、确认预订；把流程内位置（第 3 步／共 3 步）单独用进度表达，不要塞进按钮。

## 🧠 提交按钮是最后一个可交互项  
`FDP-16` · P2 · form-design-patterns p.217 / Form Design Patterns

「忘记密码」挂在密码框右下、「提交」之后还有「取消」；Tab 顺序里按钮后面又冒出一个链接。

**修**：把次要动作上移到表单开头（或与标题并列），保持提交按钮为最后一个可交互元素；必须并排的次要动作放在按钮**同一行左侧**而不是之后。

## 🧠 分裂按钮的主操作不重复进菜单  
`FLUENT-01` · P2 · fluent2 Button / Types / Split button

「新建」按钮旁边展开菜单，第一项还是「新建」；或「发送」按钮的菜单里再出现「发送邮件」。

**修**：删掉菜单里与主按钮同义的项，只保留不同的附加动作；如果某个动作确实需要两个入口，改用普通菜单按钮，不要用分裂按钮。

## 🧠 Close、Cancel、Dismiss 按结果选词  
`FLUENT-03` · P2 · fluent2 Button / Content / Buttons to end a task: Done, Finish, Close, Got it, and Dismiss

删除确认框写「关闭」，但实际丢弃了草稿；或右上角 X 与底部「关闭」并存，行为还不一样。

**修**：会丢弃未保存内容用 Cancel；只是收起表面用 Close；关闭且以后不再提示用 Dismiss。同一表面不要同时放 X 和 Close 按钮。

## 🧠 对话框里不要再开对话框  
`FLUENT-06` · P2 · fluent2 Dialog / Accessibility / Nesting dialogs

删除确认框里点「查看影响」又叠一个 dialog；关闭时要连按两次 Esc，焦点还回不到原处。

**修**：把第二层内容并进当前 dialog；需要多步就换成 drawer 或独立页面；先关掉当前层再推进。

## 🧠 对话框表单只放当前任务  
`FLUENT-07` · P2 · fluent2 Dialog / Forms in dialogs

从列表点「重命名」，弹出的却是含十几个字段的完整编辑表单；或确认框里塞进一整套设置项。

**修**：只留完成当前动作必需的字段；其余移到独立页面或面板，并让原任务上下文保持可见。

## 👁 多条 message bar 按严重度排  
`FLUENT-11` · P2 · fluent2 Message bar / Layout / Stacking multiple message bars

页面顶部先显示绿色「已保存」，下面才是红色「连接失败」；最需要处理的信息被压在后面。

**修**：重排为 error → warning → success → informational；可折叠时把最高级作为标题，并标出剩余条数。

## 🧠 面包屑是层级，不是足迹  
`FLUENT-13` · P2 · fluent2 Breadcrumb / Content / Show hierarchy, not history

从搜索结果直接进详情页，面包屑显示「首页 > 搜索 > 结果 > 详情」，而不是该内容所属的分类路径。

**修**：按信息架构生成固定父级链；访问历史留给浏览器或「最近访问」，不要放进面包屑。

## 🧠 提示条只放补充信息，不放必需内容  
`FLUENT-17` · P2 · fluent2 Tooltip / Tooltip Preview

图标按钮没有可见文字，含义只写在悬停提示里；必填格式要求只出现在字段的提示条中；触屏上同一操作没有任何常驻说明。

**修**：把必需信息移到常驻位置：按钮可见文字、字段标签、帮助文本或页面说明；提示条只保留快捷键、全称等补充。不要让流程依赖悬停。

## 🧠 短暂提示不承载必须看到的信息  
`FLUENT-18` · P2 · fluent2 Toast / 引言

上传失败的报错只出现在几秒后自动消失的提示里，页面不留痕；「有 3 项未保存」只在 Toast 里说一次，用户切走就找不回。

**修**：把关键结果写进页面内持久区域：MessageBar、字段错误或页面标题旁的状态；Toast 只留「已复制」这类丢了也无妨的确认。信息丢失会阻塞任务时，改成需用户关闭的提示。

## 👁 字段禁用只灰控件，别连标签一起灰  
`FLUENT-36` · P2 · fluent2 Field / Disabled

禁用的输入框连同标签一起降到很低的透明度，整行糊成一片；用户分不清被禁用的是哪个字段，标签文字也读不出来；整个表单区被包进一个 `opacity: .4` 的容器里。

**修**：禁用样式只作用在 `input`/`select` 本体（底色、文字、边框）；标签保持正常前景色与对比度，必要时另加一行说明为什么不可用。别用整块容器的透明度来表现禁用。

## 👁 可取消的进度，关闭钮放右上  
`FLUENT-38` · P2 · fluent2 ProgressBar / Cancel

取消入口混在进度条下方的一排按钮里，与「暂停」「重试」并列；关闭叉画在左上角；Close 与标签上下错位，看起来属于另一块区域；进度条旁边根本没有可取消的入口，用户只能关掉整个页面。

**修**：把 Close 移到进度条容器右上角，垂直方向对齐标签基线；文案用 Close，与站内其他收起动作保持一致（措辞规则见 FLUENT-03）。不可取消的任务不必放这个按钮。

## ⚙ 开关标签不要写成问句  
`FLUENT-39` · P2 · fluent2 Switch / Labels

标签写「要接收推送通知吗？」；开关旁是一个问句，「开」到底算回答「是」还是「否」说不清；同一屏里按钮是陈述句、开关是问句，两种语法并排；中文界面里标签末尾跟着问号。

**修**：改成名词短语或陈述式动作（「推送通知」），把是与否交给开关状态本身；句末不留问号。英文界面同一段还要求 sentence case 与不加句末标点，一并遵守。

## 👁 空提示没换掉就别让提交  
`FORM-13` · P2 · designing-interfaces p.398 / Ch.8 Getting Input from Users

输入框里灰字「请输入姓名」，旁边「下一步」是亮的；点下去后页面刷新，顶部才出现「请填写姓名」，用户白跑一趟。

**修**：提交按钮加 `disabled`，在 `input` 事件里判断字段是否仍为空（`value.trim() === ''` 或仍是提示值），为空则保持 `disabled`；填上即恢复。禁用态旁边要有可见的原因文字，不能只是一个灰按钮。

## 🧠 背景图没有原生懒加载  
`IMO-15` · P2 · image-optimization p.303 / Lazy-Loading Offscreen Images

列表缩略图用 `background-image`，一进页面全部下载；`<div class="hero" style="background-image:...">` 上写着 `loading="lazy"`。

**修**：内容图片一律用 `<img>`（可带 `alt`、可 `srcset`、可原生懒加载）；纯装饰背景才用 CSS，并控制其体积。

## 🧠 chip 必须成组出现  
`M3-04` · P2 · material3 Chips / Usage > Chip sets

正文里孤零零一个「已发布」chip，既不像标签也不像按钮；同一页 chip 散在三个区块，每处只有一个；或者 chip 各自是独立容器，Tab 要逐个跳过去。

**修**：把散落的 chip 收进同一个 chip set，容器带 aria-label 或用可见标题配合 aria-labelledby；组内是同一件事的并列取值。只有一个值时不要用 chip，改用状态文字或 badge。chip set 内的焦点按组走，别让每个 chip 各占一个 Tab 位。

## 🧠 一条 tab 条只用一种 tab  
`M3-13` · P2 · material3 Tabs / Usage

顶部一行既有「视频 / 图片」这种主栏目，又有「全部 / 未读」这种筛选；或者主栏目和二级分节都用同一种下划线 tab，谁也看不出谁是谁的下一级；再或者一条 tab 里既有纯图标项又有长文字项，宽度差到三倍。

**修**：一条 tab 条只放一级：主栏目用 primary tab 放在内容区顶部；二级分节改用 secondary tab 放到区块内，或换成 filter chip、分段控件；层级再往下一层就别用 tab，改用导航加页面。图标要么全带要么全不带，标签长度控制在同一量级。

## 🧠 表单要接受多种格式  
`MIM-05` · P2 · designing-with-the-mind-in-mind Ch.8 / We Seek and Use Visual Structure

卡号输 16 位连续数字才通过；电话带空格报错；日期只认一种分隔符；粘贴带分隔符的号码直接被判无效。

**修**：输入时接受并容忍分隔符，提交前去掉非数字字符再校验；输入框按组显示（1234 5678 9012 3456）帮助复查。

## 🧠 闪烁提醒不超过半秒  
`MIM-07` · P2 · designing-with-the-mind-in-mind Ch.10 / Our Peripheral Vision is Poor

校验失败的红框一直脉冲；角标不停跳动直到修正；错误提示循环闪烁。

**修**：一次短促的动作（约半秒内结束），随后转为静止的强对比标记；用户处理后立即停止。

## 🧠 模式必须有显眼的持续反馈  
`MIM-11` · P2 · designing-with-the-mind-in-mind Ch.12 / Our Attention is Limited; Our Memory is Imperfect

进入批量选择后毫无提示，点一下变成选中而不是打开；预览态与编辑态看起来一样；危险操作确认只是一个普通按钮，按下后整页变红。

**修**：模式状态用持续可见的条带、边框或标题声明（「编辑中」「已选 3 项」），配上退出入口；模式越危险，越要在动作前显眼。

## 👁 举报入口逐条可用，但不铺满  
`SOC-12` · P2 · designing-social-interfaces p.525 / Ch.15 Good Cop, Bad Cop

每条动态下面跟一行「赞 · 评论 · 分享 · 举报」，一屏出现很多次「举报」，正文与作者反而被挤掉。

**修**：把举报放进每条内容的「⋯」溢出菜单，列表里只保留一个「⋯」，点开才有「举报」；详情页可以保留文字链接，图标不能单独出现。

## 🧠 边界只给真正可点的元素  
`TDM-11` · P2 · touch-design-for-mobile-interfaces p.236 / Ch.10 People Only Touch What They See

信息提示块用了和按钮一样的描边与圆角；卡片里的纯文字区块带边框却不可点；用户对着提示框点了好几次。

**修**：可点元素用边界 + 可点语义（真按钮或链接）；纯信息块改用背景色块、留白或无边框排版来区分；确实需要整块可点的信息卡，就把它做成真按钮。

## 🧠 正文内联链接必须加下划线  
`TDM-12` · P2 · touch-design-for-mobile-interfaces p.239 / Ch.10 People Only Touch What They See

正文里的链接只比正文深一点点的蓝色、无下划线；在强光下或灰度模式下完全看不出哪里可点；用户靠悬停光标才发现是链接。

**修**：正文内联链接默认带下划线（必要时用 `text-decoration-thickness` 与 `underline-offset` 调观感，而不是去掉）；颜色作为增强而非唯一线索。

## 👁 选择和滚动别占撤销栈  
`UNDO-05` · P2 · designing-interfaces p.301 / Ch.6 Doing Things: Actions and Commands

按一次撤销，页面滚回上一个位置、选中行变了，数据一个字没动；再按一次才撤掉刚才的删除。列表里点来点去之后，撤销按钮的状态与用户心里「我刚删了什么」完全对不上，用户不知道该按几次，最后干脆不按、手动把删掉的内容重打一遍。

**修**：把历史栈的写入收口到数据写入这一层（创建/更新/删除/移动/排序），视图状态（`scrollTop`、选中项、当前 tab、路由）一律不进栈；筛选条件若只改变结果集也算视图，不进栈，但必须把当前筛选显式写出来，别让用户以为数据被删了。

## 🧠 撤销栈至少容得下十来步  
`UNDO-11` · P2 · designing-interfaces p.302 / Ch.6 Doing Things: Actions and Commands

连点五下撤销就到顶，第六下按钮变灰；或者做了十几步之后发现最早那步撤不掉，只能从保存的旧版本重来。

**修**：把历史栈上限设到至少 10–12 条，超出时丢最旧的；历史项用逆操作还是快照按数据量选，但别为了省内存把上限压到 3–5。上限本身要能在界面上看见（「已到最早的撤销点」），否则用户以为还能再退。

## 👁 一次批量操作只记一条历史  
`UNDO-12` · P2 · designing-interfaces p.304 / Ch.6 Doing Things: Actions and Commands

勾选 17 行点「归档」，历史面板里 17 条一模一样的「状态改为已归档」；按一次撤销只回来一行，剩下 16 行还是归档态。

**修**：批处理入口把循环包成一个事务，只推一条历史（标签带数量：「归档 17 项」），撤销时在同一事务里全部回滚；后端用一次批量写入，而不是循环单条提交。

## 👁 月份用下拉，日与年用文本框  
`USWDS-07` · P2 · uswds Create a user profile > Date of birth > What to do

生日页的「日」是从 1 到 31 的下拉，「年」是从一百多年前一路排到今年的长下拉；用户要点开、滚很久、再点一次，而键盘输入两个数字就完了。

**修**：月份换成 `select`，选项只写月份名（不要在名字前再挂数字前缀）；日与年用文本框，加 `inputmode="numeric"` 并限制字符长度；三段用一个 `fieldset` + `legend` 包起来，每段各有自己的可见标签。

## 🧠 用撤销替代重置按钮  
`WFD-05` · P2 · web-form-design p.175 / Ch.6 Actions

表单底部有「重置」按钮；点了弹「确定清空所有内容？」；取消后要重新填；误点后靠浏览器后退恢复。

**修**：去掉 Reset；输入过程中持续保存草稿；破坏性动作执行后就地提供 Undo，并保留足够长的撤销窗口（见 `UNDO-03`）。

## 🧠 不凑三段式排比  
`DS-02` · P2 · humanizer SKILL.md §B.6 / Pattern 6

「更快、更稳、更省心。」「安全、可靠、值得信赖。」

**修**：砍到两项，或只留最强的一项并展开它：把「更快、更稳、更省心」改成「页面加载比上一版快了一半」。真的有三件事时不受此限。

## 🧠 不拿金句收尾  
`DS-03` · P2 · humanizer SKILL.md §A.2 / Pattern 2

「改完这一处，整个页面就活了。」「这，就是克制。」

**修**：删掉收尾句，让最后一个具体事实留在末尾；若那句话里真有一个前文没给的结果，把它并进上一句。

## 🧠 被动句不藏起做事的人  
`DS-05` · P2 · humanizer SKILL.md §B.11 / Pattern 11

「数据将被自动保存。」「此问题已被妥善处理。」

**修**：补回施动者，改成主动句：把「数据将被自动保存」改成「你按下保存，草稿就写入本地」。删掉的是「被」，补上的是主语和动作。

## 🧠 不打不存在的反对者  
`DS-07` · P2 · humanizer SKILL.md §A.5 / Pattern 5

「需要说明的是，这并不是说旧版一无是处。」

**修**：删掉防御句，只留它想保的那条主张：改成「旧版的导出一次只能五百行」。删掉的是自我辩护，留下的是事实。

## 🧠 中文不拿「打造 / 赋能」替掉「是 / 有」  
`DS-10` · P2 · humanizer SKILL.md §C.18 / Pattern 18

「我们致力于打造一站式协作方案，赋能每一个团队。」

**修**：把动词短语还原成「是 / 有 / 做」，再补一个动作：改成「这个工具把三张报表合成一张」。删掉的是两个短语动词，换上的是一个具体动作。

## 🧠 中文标题不写「欢迎回来」  
`DS-11` · P2 · unslop SKILL.md §4 / Copy

首页标题位写着「欢迎回来，小明 👋」，下一行就是本月账单数据。

**修**：把问候换成页面名或时间段：改成「10 月概览」或「本月支出」。删掉的是称呼和寒暄，换上的是用户此刻在看的东西。

## 🧠 中文不堆「一键 / 极致 / 颠覆」  
`DS-12` · P2 · unslop SKILL.md §4 / Copy

「一键解锁极致流畅的协作体验。」

**修**：把夸饰词换成一次具体操作：改成「点一次，把表格导出成 CSV」。删掉的是三个夸饰词，换上的是用户实际会做的动作。

## 🧠 中文界面文案不用感叹号  
`DS-13` · P2 · unslop SKILL.md §4 / Copy

「保存成功！」「立即体验！！」

**修**：去掉感叹号，直接陈述结果：改成「已保存」「去体验」。删掉的是标点带来的情绪，事实一字没改。

## 🧠 错误文案不要写 Please  
`FDP-07` · P2 · form-design-patterns p.67 / Form Design Patterns

「Please 输入有效的邮箱地址」「Please 检查以下字段」；同一份错误摘要里出现五次 Please；错误文案比字段标签还长。

**修**：直接说哪里不对、怎么改：「邮箱地址格式不对，例：name@example.com」。要体现礼貌就放在页面的整体语气里，而不是每条错误的开头。

## 🧠 登录标签写清接受哪些账号  
`FDP-15` · P2 · form-design-patterns p.204 / Form Design Patterns

标签只写「用户名」，但邮箱也能登；用户先试邮箱失败（或不敢试）、去找「用邮箱登录」的入口；注册时用邮箱、登录时被要求用户名。

**修**：标签直接列出接受的两种形式；配合输入框的 `autocomplete="username"` 与说明文字；不要把「也可以用邮箱」藏进帮助页。

## 🧠 澄清问题一次只问一个  
`FLUENT-30` · P2 · fluent2 Content engineering / Clarifying questions

一条回复里列了五个「请确认」：预算、时间、数量、范围、交付格式；用户只回了第一条，其余四条在下一条消息里被追加成新的问题；对话变成一张问答清单，用户反复往回翻。

**修**：每轮只留一个待确认点，其余排进后续轮次；确实要一次收多项时，改用带字段的表单，而不是在对话里连问（改用表单是我们的推断，原书未说）。问题写完整，别用「还有其他吗」这种开放式追问。

## 🧠 句末点号只落在句末  
`GBP-01` · P2 · gb-t-15834-2011 p.4 / 3 术语和定义（句末点号）

- 「点击保存。即可生效。」——后一句没有主语，前一截也不是完整句子
- 「超过 30 天。账号将被删除。」——条件被切成两句，前半是残句
- 一条提示里塞两个句号，读起来像两条消息粘在一起
- 「请填写数量。例如 3。」——同一个要求被句号劈开

**修**：把句中那个句号换成逗号（并列关系可换分号），让一句话收在一个句末点号上：「超过 30 天后，账号将被删除。」确实要断成两句，就把每句补成能独立成立的主句，而不是拿句号截断。

## 🧠 列举按停顿长短挑点号  
`GBP-02` · P2 · gb-t-15834-2011 p.23 / 附录 B 点号停顿序列

- 「保存，取消，确定」——三个并列按钮名之间用了逗号，该用顿号
- 分项条目本身是完整分句，却用逗号串成一长句，读到最后已经忘了第一项
- 一句话里顿号与逗号交替出现，读者看不出哪一级是并列、哪一级是从属
- 并列分句内部已有逗号，分句之间还在用逗号，结构全平了

**修**：先认出并列单位：词或短语 → 顿号；完整分句 → 分号；普通分句 → 逗号。分项清单拆成列表时，每一项末尾标点要统一（见 `GBP-09`）。

## 🧠 概数连写不加顿号  
`GBP-03` · P2 · gb-t-15834-2011 p.8 / 顿号基本用法

- 「两、三个工作日内处理完毕」
- 「三、五年以上经验」
- 「需七、八成电量」
- 表单提示里的范围「1、2 天」——更像并列，要按实际含义决定

**修**：概数把顿号删掉，两个数字连写：「两三个工作日」。若确实是并列的两个数字（楼层、卷次、产业类别），保留顿号。

## 🧠 并列的引号书名号之间不加顿号  
`GBP-04` · P2 · gb-t-15834-2011 p.8 / 顿号基本用法

- 按钮或筛选项写成「保存」、「取消」
- 引用多部作品写成《办法》、《规定》，中间夹着顿号
- 引号项后面带括注，却仍然没有顿号，读起来分不清括注属于哪一项

**修**：删掉引号、书名号之间的顿号；若某一项后面还有括注，则在括注之后补回顿号，把界限还给读者。

## 🧠 冒号引出的范围要收到句号  
`GBP-05` · P2 · gb-t-15834-2011 p.19 / 冒号用法说明

- 「注意：保存后不可恢复，账号将于下月停用」——后半句已经换了主题，却还在冒号范围里
- 「导出：CSV」——冒号后只有一个词，冒号其实是多余的
- 「说明：」后面只有半句，句号缺位
- 冒号后接了三条并列，第三条才想起来用分号

**修**：先确定提示语到底管到哪：只引一个词就删掉冒号；管一整句就把句号落在该句末尾；管一个清单就改用列表，让边界由结构承担而不是靠标点。

## 🧠 引号套引号外双内单  
`GBP-06` · P2 · gb-t-15834-2011 p.10 / 引号用法说明

- 提示里出现英文直引号：`文件名 "报表.xlsx" 已存在`
- 嵌套时内外都是双引号：`提示：他说“马上到”`
- 前引号配成了后引号：`”报表.xlsx”`
- 用户输入自带引号，模板里又原样拼一层，出现三层引号

**修**：外层固定用双引号，内层遇到引号一律降成单引号；英文直引号换成中文引号。用户输入里的引号无法控制时，考虑改用代码样式（`<code>`）包住文件名，而不是再套一层引号。

## 🧠 作品名套嵌用单书名号  
`GBP-07` · P2 · gb-t-15834-2011 p.15 / 书名号基本用法

- 《报告》里《办法》都写成双书名号
- 引用文件名时用引号代替书名号，与其他地方的体例打架
- 套嵌时只剩一层符号，内层的闭合被吞掉

**修**：认准层级：最外层双书名号，往里一层单书名号。若嫌套嵌难读，就改写句子把层级拆开——「《标准编制说明》的〈术语〉一节」比套三层好读。

## 🧠 图表说明末尾不加句号  
`GBP-08` · P2 · gb-t-15834-2011 p.18 / 图题表题标点

- 图注写成「图 3 登录流程。」
- 卡片缩略图说明：「首页，登录后可见。」
- 同一个页面里有的题注带句号、有的不带
- 说明较长时补了句号，理由是「它已经是一整句」

**修**：删掉题注末尾的句号；需要停顿时用逗号或分号断在句中。正文段落、帮助文本、报错文案仍按 `GBP-01` 收句末点号——本条只豁免「图表说明」。

## 🧠 分项带句号就收掉分号  
`GBP-09` · P2 · gb-t-15834-2011 p.18 / 分项列举标点

- 「支持导出。；支持导入。；」
- 列表里第一项带句号，第二项末尾跟分号
- 有的项以句号收，有的项什么都不收，混在同一组里
- 把长句硬拆成「句号＋分号」以求整齐

**修**：先定这一组列表的体例：短句就全部不点句末标点，分句之间用分号；完整句就每项都以句号收。混着写的时候，去掉补在句号之后的分号。

## 🧠 日期用短横线连接  
`GBP-10` · P2 · gb-t-15834-2011 p.18 / 年月日简写

- 表单回显写成「2026.11.27」
- 列表里的建档日期写成「2026、11、27」
- 同一个产品里日期格式两套：一处「2026-11-27」，一处「2026/11/27」
- 时间区间写成「2026-11-27——2026-12-01」，连接号被写成了两字宽破折号

**修**：统一成 2026-11-27。区间两端各是一个日期时，用一字线或浪纹线连（见 `PUNCT-04`），不要用破折号；显示层要让日期对机器可读（`<time datetime="2026-11-27">`），文案仍按本条写。

## 🧠 括注按所注范围落位  
`GBP-12` · P2 · gb-t-15834-2011 p.19 / 括号用法说明

- 注释整句的括注塞在句号之前：「导入仅支持 CSV（格式见帮助页）。」
- 注释某个词的括注被甩到句末，隔着半句话
- 句内括号里也补句号：「保存（Ctrl+S。）」
- 括注紧跟着标点，读者分不清它注的是词还是整句

**修**：先问这个括号注的是「词」还是「整句」：注词就贴住词，注整句就把括号放到句号之后。句内括号的末尾通常不加标点（问号、叹号、省略号除外）。

## 🧠 引用原话时句末点号归位  
`GBP-13` · P2 · gb-t-15834-2011 p.23 / 附录 B 引号与句末点号

- 引文只是片段却把句号关进引号：他说“马上到。”
- 引文完整独立，句号却丢在引号外：他说“今天不来了”。
- 引文自带问号，引号外又补一个句号
- 提示文案里引用报错原文，句号位置与正文句子打架

**修**：先判断引文是不是独立一句：独立，或带 `？`、`！` → 点号放引号内；只是嵌在句中的片段 → 点号放引号外，引号内不留句末标点。

## 🧠 问号叹号叠用最多三个  
`GBP-14` · P2 · gb-t-15834-2011 p.6 / 4.2 问号基本用法

- 「确定要删除吗？？？」
- 「保存成功！！！！」
- 同一句里问号叹号各来两三串：「真的要取消？！？！」
- 报错文案用叠用叹号代替说清原因

**修**：收成一个（或一个都不用），把语气强度交给文案内容与视觉层。确实要并排表示疑问兼感叹时，问号在前、叹号在后，各一个。

## 🧠 别用 FAQ 兜结构  
`GDS-07` · P2 · gds-style-guide A–Z / F / FAQs

页面底部挂「常见问题」十几条，其中一半与正文重复、一半本该写进对应步骤；用户先读正文、再读 FAQ 才发现答案。或者正文按机构流程组织，FAQ 用来补用户真正会问的那几个问题。

**修**：把每条 FAQ 拆回它该在的位置：步骤里的疑问并入该步骤，概念解释并入首次出现处，边界与例外写成独立小节；确实无处安放的才留下，并改写成陈述句，不要再以问句形式堆在页尾。

## 🧠 故障页不用术语与幽默  
`GOVUK-08` · P2 · govuk-design-system Patterns / Page not found pages

「Oops，404 了，这个页面去火星了 🚀」——技术术语加幽默，用户仍然不知道下一步做什么。

**修**：一句话说清状态，再给一条出路：「这个页面不存在。回到首页，或用搜索找你要的内容。」

## ⚙ 「因为…因此」不配对  
`GRAM-02` · P2 · tushu-bianji-jiaodui-shouce PDF p.73 / 书页 58 / 语法规范·关联词语误用

- 「因为网络原因，因此重试失败」
- 「因为版本过旧，因此无法打开」
- 一句话里同时出现「因为」与「因此」

**修**：留一对：「因为…所以」或「由于…因此」。界面文案更常见的是干脆不用关联词——「网络中断，重试失败」已经说清了因果。

## ⚙ 「由于…所以」不配对  
`GRAM-03` · P2 · tushu-bianji-jiaodui-shouce PDF p.76 / 书页 61 / 语法规范·关联词语误用

- 「由于超时，所以请求被取消」
- 「由于未登录，所以看不到」
- 一句话里同时出现「由于」与「所以」

**修**：换对：「由于超时，因此请求被取消」，或「因为超时，所以请求被取消」。更短的路是拆句：「请求超时，已取消」。

## ⚙ 约数别叠着用  
`GRAM-04` · P2 · tushu-bianji-jiaodui-shouce PDF p.77 / 书页 62 / 语法规范·数量表达

- 「预计约 5 分钟左右完成」
- 「近 200 余项配置」
- 「大约 3 天上下」
- 同一数量前后各挂一个约数词

**修**：去掉一个。「约 5 分钟」或「5 分钟左右」，选一个。真要更准，就写范围：「3–5 分钟」。

## ⚙ 有数量词就不再加「们」  
`GRAM-05` · P2 · tushu-bianji-jiaodui-shouce PDF p.78 / 书页 63 / 语法规范·数量表达

- 「还有 2 个任务们待处理」
- 「已通知 5 位用户们」
- 「以下 3 条规则们已停用」
- 「各位」后面再挂「们」

**修**：删掉「们」。要强调集体，改用「全部」「这些」。

## ⚙ 「二次」该写「两次」  
`GRAM-07` · P2 · tushu-bianji-jiaodui-shouce PDF p.80 / 书页 65 / 语法规范·数量表达

- 「请二次输入验证码」
- 「二次确认后才会删除」
- 「二次点击触发」
- 量词「次/个/位/条/项/天/年/月/张/台/件/名/家/种/款」前用「二」

**修**：说次数改成「两次」；说序数改成「第二次」。两者意思不同：「二次确认」若指「再确认一次」，就写「再确认一次」或「第二次确认」。

## ⚙ 举报入口的措辞全站统一  
`SOC-15` · P2 · designing-social-interfaces p.525 / Ch.15 Good Cop, Bad Cop

帖子页写「举报滥用」，回复菜单写「标记」，私信里写「反馈问题」——三处指向同一个表单，用户却以为走了三个流程。

**修**：选一个词（例如「举报」）写进文案表，全站只用它；图标配文字时，文字也用同一个词；帮助页与通知邮件提到它时沿用同一个词。

## 🧠 关注与取关的提醒要留体面  
`SOC-18` · P2 · designing-social-interfaces p.452 / One of Us, One of Us

取关后对方收到「某某取消关注了你」的推送；或者关注动作被公开广播到动态里，让被关注者当众被审视。

**修**：取关默认静默，只在关注者列表里自然消失；关注通知只发给被关注者、只写「某某关注了你」，不带「已回关」这类暗示；批量取关不广播。

## ⚙ 英文的否定缩略式要展开  
`VALE-01` · P2 · gds-vale-styles gds-style-guide-technical.md:153

按钮或提示写 "You can't continue until you've..."、"Don't enter..."；同页另一处又写 "You cannot..."，两种形态混用。

**修**：按替换表展开：isn't→is not、aren't→are not、wasn't→was not、weren't→were not、haven't→have not、hasn't→has not、won't→will not、don't→do not、doesn't→does not、didn't→did not、can't→cannot、couldn't→could not、shouldn't→should not。

## ⚙ 技术规范里不用全大写情态词  
`VALE-02` · P2 · gds-vale-styles gds-style-guide-technical.md:95

表单说明写 "You MUST upload a copy"，或表格里整行 "REQUIRED" 与正常句子混排；同页另有一处写 "you must"，大小写读不出含义差别。

**修**：把全大写情态词改成小写：MUST→must、MUST NOT→must not、SHALL→shall、SHALL NOT→shall not、SHOULD→should、SHOULD NOT→should not、REQUIRED→required、RECOMMENDED→recommended、OPTIONAL→optional、MAY→may。

## ⚙ 冗长短语换成短说法  
`VALE-03` · P2 · gds-vale-styles gds-style-guide-technical.md:326

"In order to apply, prior to ..." 一句话里连着两个冗语；按钮说明写 "in order to continue"，正文却写 "to continue"。

**修**：按替换表改短：a number of→some、by means of→with、due to the fact that→because、each and every→each、first and foremost→first、for the purpose of→to、in accordance with→under、in excess of→more than、in lieu of→instead of、in order to→to、in the event that→if、in the near future→soon、prior to→before、with respect to→about、whether or not→whether。

## ⚙ 英文别连着重复同一个词  
`VALE-04` · P2 · gds-vale-styles types-of-rules.md:143

"Please check the the address before you submit." 读第二遍才发现多了一个 the；标题里 "Manage your your account" 更像模板拼错。

**修**：删掉重复的那个词；确实要强调时换成更强的词或句式，不靠叠词。

## ⚙ 交互文案里没有分号这种东西  
`VOICE-12` · P2 · conversational-design p.19 / Ch.1 The Human Interface

提示写成「已保存；你可以在设置里修改；修改会在下次登录生效。」一条提示里两级条件用分号串起来，读完要回头拆。

**修**：遇到分号就断句：把分号换成句号，或拆成两条独立信息；一条提示只留一个动作。

## 🧠 公司的东西叫「我们」，用户的东西叫「你」  
`VOICE-14` · P2 · conversational-design p.109 / Ch.4 The Power of Personality

隐私政策页写「您的隐私是我们最重视的资产」，却用「我们」指用户；功能名写成「我们的智能推荐」；同一屏里「我的 X」与「为你推荐」混用。

**修**：逐句标出每个代词指谁：公司 → 我们，用户 → 你，不指向任何一方 → 删掉所有格。

## 👁 描述文字按 40 字符宽、三行以内写  
`VOICE-16` · P2 · strategic-writing-for-ux p.72 / Ch.4 Apply UX Text Patterns

设置项下面挂四行灰色说明；移动端一行挤到 60 字符，扫读时找不到下一行的起点；关键约束藏在第三行以后。

**修**：把描述压到三行内；压不下的内容挪进「了解更多」或拆到下一页；英文按约 40 字符设容器宽度，别让一行跑满整栏。

## 🧠 评分卡按 50 字符、少于四行扣分  
`VOICE-17` · P2 · strategic-writing-for-ux p.136 / Ch.6 Measuring UX Content Effectiveness

评审时一条提示占四行、一行 60 字符，被判不合格，却没人知道该压到多少；同一份文档里三处描述长度各不相同。

**修**：验收时按 50 字符宽、三行以内量一遍：超出就压，压不下的拆成两条消息，不要靠缩小字号过关。

## 🧠 按钮一到两个词  
`VOICE-18` · P2 · strategic-writing-for-ux p.68 / Ch.4 Apply UX Text Patterns

按钮写「立即免费注册并开始体验」；一排按钮里全是「提交」「确定」「继续」这类泛化词；主行动被解释性小字包住。

**修**：把按钮压成一个动词短语（最多两个词），用用户会说的那个词；解释挪进标题或描述。

## ⚙ 一句话 15–20 个词  
`VOICE-19` · P2 · content-design p.55 / Writing content

一条提示里出现 35 个词、两层从句的句子；同一段里三个 which；读者要读第二遍才知道主语是谁。

**修**：超过 20 词就断句；断完检查每句是否只剩一个动作或一个条件，多出来的另起一句。

## 🧠 红色只留给错误  
`WFD-14` · P2 · web-form-design p.266 / Ch.10 Unnecessary Inputs

字段说明用红字；必填星号、价格、限时提示都是红色；整页红色元素多于错误提示。

**修**：提示与说明用常规文字色或中性色块，强调靠位置、图标与对比度；红色只出现在错误态，并与图标、文案配合（`FORM-17`：错误不能只靠红色）。

## 🧠 堆叠条内段不能跨类比较  
`BDV-06` · P2 · better-data-visualizations p.103 / Part II 图表类型

同一类组合里蓝色段与其他类蓝色段被拿来比长短；不同列的同色段看起来差很多，但数值接近；有人用堆叠条回答「哪一类增长最快」。

**修**：要比较同一序列的跨类趋势，拆成并排小多图（各自零基线）；只看构成比例时用 100% 堆叠条，并明确「比的是占比不是量」。

## 🧠 中性项别放在中线  
`BDV-07` · P2 · better-data-visualizations p.110 / Part II 图表类型

「中立 15%」横跨中线；左右两组的条从中性项的边缘起算，长度不可比；总量加起来超过 100%。

**修**：中性项单独放一处（顶部或底部一条独立横条，或作为脚注），两侧只留正/负序列；如必须并列，把中性项放在一侧并明确标注。

## 🧠 点图会抹平逐年起伏  
`BDV-09` · P2 · better-data-visualizations p.115 / Part II 图表类型

中间三年有暴涨与回落，图上只有一条直线；读者据此说「一直稳步增长」；同一份数据画折线后结论相反。

**修**：先看中间数据：波动大就用折线（或加上全部点），只在趋势平稳时才用首末点图；用点图时在图上标注「仅显示首末观测」。

## 🧠 轴端别正好贴住极值  
`BDV-11` · P2 · better-data-visualizations p.153 / Part II 图表类型

最高点正好贴着顶端边框；最低点压着 x 轴；折线两端顶格，没有留白。

**修**：在数据极值之外留出少量余量（让轴的范围略大于数据范围），并明确标注轴是否从零起；需要突出变化时用折线 + 非零基线说明。

## 🧠 面积图必须从零起  
`BDV-15` · P2 · better-data-visualizations p.172 / Part II 图表类型

面积图基线从 80 起，两个接近的值看起来差三倍；论文式「趋势放大」配面积填充；读者按填充面积估算量级。

**修**：从零起；要突出变化幅度，改用折线（折线允许非零基线，见 `DATA-02`），并在轴标注上说明基线不是零。

## 🧠 分箱宽度本身就是结论  
`BDV-16` · P2 · better-data-visualizations p.196 / Part III 设计与重设计

同一份数据换三个箱宽给出三种结论；图表没说箱宽；用分箱掩盖双峰（分宽了）。

**修**：先用较细的分箱看形状，再选一个能讲清结构的宽度并标注出来；必要时并排放两个箱宽，让读者看到它的敏感性。

## 🧠 地图连续量用单色阶  
`BDV-18` · P2 · better-data-visualizations p.235 / Part III 设计与重设计

人口密度图用红蓝发散色；读者以为地图有一道分界线；中点选的是任意值而不是有意义的参照。

**修**：单调量（人口、密度、销量）用单色阶；只在有明确中点（均值、零、目标线）时用发散色阶，并在图例标出中点。

## 🧠 别用一对饼图比变化  
`BDV-20` · P2 · better-data-visualizations p.307 / Part III 设计与重设计

「去年 / 今年」两张饼并排；读者反复对照仍说不清哪一块涨了；两张饼的切片顺序还不一致。

**修**：改用堆叠条（同宽、按同一顺序）、斜率图（slope chart）或直接标注变化的差值柱；必须用饼时只保留一张，另一组用标注给出变化量。

## 🧠 饼图最多四片  
`BDV-21` · P2 · better-data-visualizations p.307 / Part III 设计与重设计

八片饼图里有两块「差不多大」；图例列了五行以上；最小那片薄得点不中。

**修**：超过四类就把小类合并为「其他」，或直接改横向条形图（长度编码，类别数量不设限）。

## 🧠 折线不必从零起  
`DATA-02` · P2 · storytelling-with-data p.68 / Ch.2 Choosing an Effective Visual

把折线也强行从零起：一条在 3.2% 到 4.1% 之间波动的留存率曲线被压成贴着底边的一条平线，趋势全部消失；反过来，把折线截到 3.9%–4.1% 又被当成违规改回去。

**修**：处理折线的截断之前先问：读者要判断的是趋势，还是绝对量级。要趋势就允许非零基线，但按非零基线的要求标出缩放；要绝对量级就回到零，或者改用条形。

## ⚙ 去掉轴标签的尾零  
`DATA-08` · P2 · storytelling-with-data p.111 / Ch.3 Clutter Is Your Enemy!

纵轴写着 50.00 / 100.00 / 150.00 / 200.00；小数位对读数没有帮助，只是把标签撑长，斜排或缩字号的问题也跟着来。

**修**：给刻度格式化函数去掉无意义的小数位：整数量级的刻度直接输出整数，不要在末尾补两位小数。有真实小数需求时统一位数，并在轴标题里说明单位。顺带把月份缩成三个字母，标签就能横排（p.111）。

## 🧠 换色就是换信号  
`DATA-19` · P2 · storytelling-with-data p.136 / 换色就是换信号

同一张图里两个并无差别的系列各用一种色相；切换筛选或翻页后整张图换了一套配色；同一指标在不同图里一蓝一绿。

**修**：在样式层定义一组图表色变量（系列色、语义色），所有图只引用这组变量；确需表达变化时只新增一个颜色，并在图例或注释里说明变化点。

## 🧠 换个长宽比，增长看着就变快  
`VDQI-06` · P2 · the-visual-display-of-quantitative-information p.62 / Ch.2 Graphical Integrity

同一份年度增长数据，在宽屏上是平缓上扬，在窄栏里成了陡升；对比两张不同时期的同款图，容器长宽比悄悄变了；移动端把图压窄、不压高。

**修**：同一系列图固定长宽比（写进图表容器的 `aspect-ratio`），或按数据定形状（见 `VDQI-22`）。真要改尺寸就等比缩放；无法等比时，把纵轴范围一并调整回来，让斜率只看数据。

## 🧠 图不许脱离上下文引数据  
`VDQI-07` · P2 · the-visual-display-of-quantitative-information p.71 / Ch.2 Graphical Integrity

图里只有一年、没有前几年；纵轴范围不说；百分比不说基数；货币不说币种与是否通胀调整；同一张图上的两条线来自不同口径。

**修**：把上下文写进图里而不是脚注：纵轴范围标出来，单位进轴标签，比较的基准（去年、行业均值）画成参考线，口径差异写进标题或副标题。删不掉的部分宁可写短，也不要留白让读者猜。

## 🧠 每一笔墨都要有理由  
`VDQI-09` · P2 · the-visual-display-of-quantitative-information p.91 / Ch.4 Data-Ink and Graphical Redesign

配色是图表库的默认主题；网格、刻度、轴标签三重冗余；图例与直接标注重复；阴影、圆角、渐变是「风格」而非编码；边框把图框成一个盒子。

**修**：按元素列一遍：轴、网格、刻线、边框、背景、图例、标题、注释、数据点。对每一项写下它提供的信息；写不出的删掉。删完如果图还读得懂，就永久删掉，别留成「设计选项」。

## 👁 纵轴刻度不该多于数据点  
`VDQI-16` · P2 · the-visual-display-of-quantitative-information p.115 / Ch.5 Chartjunk

数据只有十几个点，纵轴每 5 个单位一条刻度、每条都带标签；Y 轴标签挤到要省略字号；网格线数量大于数据系列数量。

**修**：刻度数控制在「两三个数据点之间一道」，标签再稀疏一档（每 2–3 道刻度标一次）。宁可少标，把「每个数据点都精确可读」交给 tooltip 或直接标注。

## 👁 数据越多，标记越细  
`VDQI-18` · P2 · the-visual-display-of-quantitative-information p.161 / Ch.8 Data Density and Small Multiples

两千个点的散点图，点半径 6px，画面糊成一片；分钟级时间序列用 2px 线宽，峰谷全被吞掉；大屏上把移动端的点尺寸直接放大。

**修**：标记尺寸随数据量降档：点半径 2–3px（大屏也不超过 4px），线宽 1–1.5px（应用值，非原书）。密度上去了，再靠交互（悬停、放大）解决精确读数。

## 👁 小多图各帧用同一套设计  
`VDQI-19` · P2 · the-visual-display-of-quantitative-information p.163 / Ch.8 Data Density and Small Multiples

12 个月的小图里，有的月份轴范围不同、有的系列换了颜色、有的一格高了 20px；每格都带自己的图例与标题格式。

**修**：把轴域、刻度、色板、字号、留白全部提到外层容器统一设置，每一格只变数据。需要突出某一格时用外围描边或标题，不改格内设计。

## 👁 亚克力用在会自己消失的表面上  
`FLUENT-33` · P2 · fluent2 Material / Acrylic usage

整个页面背景铺一层毛玻璃；侧栏、常驻工具栏、对话框也用半透明，下面的内容一直在透；滚动时正文从半透明底板下穿出来，两层文字叠在一起；同一屏里三块半透明面板互相透视。

**修**：把半透明收到点一下别处就消失的浮层上：popover、菜单、轻提示；常驻区域（页面背景、侧栏、工具栏）换回不透明底。用了亚克力的地方，文字对比要单独量一遍，别指望半透明底自己够深。

## 👁 斜线要比横竖线短  
`ICON-04` · P2 · the-icon-handbook p.72 / Ch.5 Drawing for balance and consistency

加号的两笔一样长，斜杠冲出去一截；叉号比旁边的加号显得更大，图标重心歪向斜线。

**修**：把斜线两端各收进一点，直到它与横竖笔画看起来等长；加号用「横竖等长、斜杠短一档」的比例。

## 🧠 同功能控件要放在同一位置  
`MIM-01` · P2 · designing-with-the-mind-in-mind Ch.6 / Our Perception is Biased

「保存」在编辑页在右上、在详情页在底部；分步流程里「上一步」每步换个角落；同一类提示时而顶部时而右下。

**修**：把跨页复用的元素（导航、主/次操作、状态提示、搜索）列成位置表，固定槽位；新增页面从槽位里取，不自行安排。

## 🧠 菜单项位置不得变动  
`MIM-08` · P2 · designing-with-the-mind-in-mind Ch.10 / Our Peripheral Vision is Poor

「常用功能」自动上浮，顺序每周都变；菜单按点击频次排序；用户每次都要扫一遍全表。

**修**：顺序一旦发布就固定；需要高频入口时**增加**一个位置（置顶区、快捷区），而不是把原条目挪走；排序留给用户主动选择。

## 🧠 百分比只给确实要缩放的东西  
`RU-LY-05` · P2 · refactoring-ui p.87 / Ch.3 Layout and Spacing

同一个按钮、头像或徽标，在窄容器里变小、在大容器里被拉长；同一个组件放进两个不同宽度的卡片后尺寸不一致；图标被 width: 12% 这类写法拉成非方形。

**修**：把组件内部的 width: 50%、height: 100% 改成固定值或让内容撑开（padding + 内容宽）；百分比只留给外层容器、图片、进度条这类本来就要跟着容器走的元素。

## 🧠 不按设备拆分内容  
`RWD-02` · P2 · responsive-web-design p.13 / Ch.1 Our Responsive Web

存在两套彼此独立的页面（`m.` 子域或独立模板），内容改动要修两遍；同一功能在移动端缺一块，理由是「那边还没做」。

**修**：一套内容、一套结构，用可伸缩布局与断点适配呈现；确需为某类设备做取舍时，改的是**呈现**而不是**内容集合**。

## 🧠 百分比内边距的除数是元素自身宽度  
`RWD-06` · P2 · responsive-web-design p.42 / Ch.2 The Flexible Grid

按容器宽度算出 5% 内边距后，窄列里内边距看起来远大于预期；同一组件在不同列宽下内边距比例不一致。

**修**：算内边距时以元素自身宽度为分母；算外边距时以容器宽度为分母。不确定就先用百分比试算两种分母，看哪一种随容器保持视觉比例。

## 🧠 别把设计稿像素直接搬进 CSS  
`RWD-07` · P2 · responsive-web-design p.48 / Ch.2 The Flexible Grid

间距全是 8/16/24 的整数 px 却与字号无关；列宽写死 px；换宽度后所有留白都不成比例。

**修**：先量出关系（「边距约为栏宽的 5%」「两栏比例 2:1」），再用百分比/`em`/比例单位表达；固定不变的（边框、圆角）才用 px。

## 🧠 width 100% 与 max-width 100% 不是一回事  
`RWD-08` · P2 · responsive-web-design p.56 / Ch.3 Flexible Images

80px 的图标在宽卡片里被拉成整行宽度；缩略图放到详情页后模糊；视频被拉成宽屏比例。

**修**：图片与内嵌媒体统一用 `max-width: 100%`（必要时配 `height: auto`）；确实需要填满容器的地方（如封面图）再显式用 `width` 并接受拉伸。

## 🧠 先查特性支持再写查询  
`RWD-12` · P2 · responsive-web-design p.86 / Ch.4 Media Queries

用了 `@media (hover: hover)` 却没在触屏机上验证；依赖 `prefers-color-scheme` 却没有回退；某个断点在某浏览器里像没写过。

**修**：按 caniuse/官方文档核对目标矩阵；每条能力查询都要有「不满足时」的基础样式；在真机与目标浏览器上各验一遍。

## 🧠 媒体查询本身不等于响应式  
`RWD-16` · P2 · responsive-web-design p.108 / Ch.4 Media Queries

每个断点里都是固定 px 的容器与栅格；断点之间窗口一变就出现横向滚动条或大片空白；内容宽度不会随窗口连续变化。

**修**：先把网格、图片做成可伸缩的（百分比 + `max-width`），再用媒体查询处理「这一区间独有」的调整；评审时先看基础布局是否流式，再看断点。

## 🧠 屏幕尺寸不等于带宽  
`RWD-21` · P2 · responsive-web-design p.145 / Ch.5 Becoming Responsive

只按 `min-width` 决定图片档位；平板拿到的图比手机还小（因为「平板=移动网络」）；大屏笔记本加载 4K 图在弱网上卡死。

**修**：按**渲染尺寸与像素密度**决定图片档位（`srcset`/`sizes`，见 `IMO-09`），带宽相关的取舍交给网络信息 API 或省流模式，而不是设备尺寸。

## 🧠 边缘与角落的目标要更大  
`TDM-01` · P2 · touch-design-for-mobile-interfaces p.125 / Ch.6 Touch Accuracy

右上角「关闭 ×」、底边两个按钮做成了 32px 见方；单手操作时这几个位置的误触率明显高于中部；用户反复点不中后改用另一只手。

**修**：角落与贴边的目标按物理尺寸放大到约 12 毫米见方（并留出周边空白），中心区可沿用较小的下限；把不常点又必须放在边角的东西挪到中部，或收进菜单。

## 🧠 触控尺寸按物理毫米定  
`TDM-03` · P2 · touch-design-for-mobile-interfaces p.128 / Ch.6 Touch Accuracy

按 44px 统一所有触控目标，在小屏密度的手机上明显偏小；同一个组件在平板上显得过大、在低端机上显得过小；设计稿上没有毫米口径。

**修**：以物理尺寸（毫米／英寸）定规范，再换算到各平台单位；至少在真机上用实物尺比对一次最小目标；把「密度差异」写进设计规范，而不是只写一个 px 数。

## 🧠 整块可点，别只让图标可点  
`TDM-07` · P2 · touch-design-for-mobile-interfaces p.186 / Ch.8 Imprecision and Probability

点卡片右侧空白没反应，必须精确点标题；按钮四周的 padding 点了没动静；用户第二次会刻意瞄准文字再点。

**修**：把热区铺到容器边界（整行或整块成为触发区），用事件委托或给容器加可点语义；需要嵌套次级操作时，把次级热区单独划出来并留间距。

## 🧠 危险项要远离常用项  
`TDM-08` · P2 · touch-design-for-mobile-interfaces p.192 / Ch.8 Imprecision and Probability

「删除」紧挨「保存」，两个按钮同尺寸同色；「取消」贴在「提交」右边；误触后没有二次确认或撤销。

**修**：把危险操作移出主操作区（放到页尾次要区、菜单或独立行），与常用项拉开一段可见距离；配上二次确认或可撤销的反馈；其余按钮之间按常规间距排即可。

## 🧠 控件尺寸也要有上限  
`TDM-14` · P2 · touch-design-for-mobile-interfaces p.270 / Ch.11 Designing by Zones

主行动按钮占满整行宽度、高度接近一整屏的十分之一；配色像活动横幅；用户问「在哪里提交」，而那个大块就是提交。

**修**：主按钮保持在控件尺度（一行高度、明确的控件形态线索），需要更醒目时用对比色、留白与位置而不是无上限放大；超大区域若必须可点，仍要保留按钮的视觉特征。

## 🧠 看到的点不等于命中的点  
`TDM-18` · P2 · touch-design-for-mobile-interfaces p.353 / Ch.13 Practical Mobile Touchscreen Design

只有真机上偶发「点到了旁边的按钮」；贴膜后误触变多；车载与 POS 触屏上同一个小图标总差半格。

**修**：贴边与相邻小目标之间留出可见间距；关键操作不要压在屏幕最边缘；上线前用目标设备（含贴膜状态）实测一遍命中率。

## 👁 404 页把错误码放小，别当主角  
`USWDS-14` · P2 · uswds 404 page > Usability guidance > Use concise, non-technical language

屏幕正中一行巨大的「404」占掉首屏，下面没有回首页或联系入口；或者标题写「出错了」，正文只列技术细节；浏览器标签还停在「首页」。

**修**：标题写「找不到此页面」，正文一句「可能是链接已失效，或地址输入有误」；下面给「回首页」「搜索」「联系我们」三个入口；错误码用小字放在页脚附近；`<title>` 也写「找不到此页面」，不要只写站点名。

## ⚙ 有粘性页头时，锚点目标要留出滚动偏移  
`WEB-02` · P2 · web-interface-guidelines README.md / Anchored headings

点目录里任一项，落地后标题看不见，只看到正文；跳转位置总比标题低一截；在移动端（页头更高）比桌面端更严重；用 `scroll-behavior: smooth` 之后依旧如此，因为偏移不是动画问题。

**修**：给会被锚定的标题加偏移：`h2, h3 { scroll-margin-top: 5rem; }`，取值不小于页头高度加一点余量（**值是我们的推断**：原文没给数值，页头高度各家不同）。用 `element.scrollIntoView()` 做平滑滚动时同样吃这个值，不需要另算偏移。

## ⚙ 图片要带显式宽高，别等它到了才占位  
`WEB-03` · P2 · web-interface-guidelines command.md / Images

弱网下首屏文字「跳」一下，幅度约等于图片高度；窄屏比桌面明显。复现：限速慢速 3G 刷新并录屏，位移都落在图片解码完成的那一帧。

**修**：给每个 `<img>` 写实际的 `width` 与 `height`（取设计稿像素即可：浏览器只用它算比例，CSS 的 `width: 100%; height: auto` 仍能让显示尺寸自适应）。比例不固定的图（用户上传、可裁剪）用容器宽高比兜住；上 `srcset` 时宽高比照样要写。后两条是标准做法，属我们的推断。

## 🧠 不确定进度条别在半途硬切  
`FLUENT-16` · P2 · fluent2 Progress bar / Behavior / Determinate and indeterminate

环形进度条循环到一半，突然停住变成 37% 的静态条；或动画从头开始重播。

**修**：在动画周期边界切换；剩余时间很短就等这一圈走完，再显示确定进度。

## 👁 换区用淡变，别让整屏滑移  
`FLUENT-32` · P2 · fluent2 Motion / Top level

点顶部导航，整个页面从右往左推过去，回来时反向推回；连续点两个导航项，两段位移叠在一起；内容一直处于滑动中就位的过程中，用户得等它停稳才敢读。

**修**：把顶层区块的进出改成透明度过渡：旧的淡出、新的淡入，时长压短（具体数值未在原文，属应用值）。位移留给层级内部（例如从列表进详情），别再叠到顶层。

## ⚙ 默认的 ease 要显式覆盖  
`MOTION-09` · P2 · designing-interface-animation p.55 / Slow In and Slow Out

样式表里只有 `transition: transform .3s`，没有 timing-function；设计稿或原型标注的是 Ease Out，实现出来却是默认曲线。全站动效共享同一条没人声明过的缓动。

**修**：给每条 transition / animation 显式写 timing-function，并注明它取自项目的缓动清单（见 MOTION-07）；不要靠省略去「继承」浏览器默认。

## 🧠 单纯讨喜不算目的  
`MOTION-12` · P2 · designing-interface-animation p.63 / Have a Known Purpose

按钮悬停时图标转一圈、卡片无端弹一下、空状态放一个小人在挥手——去掉这些动效，界面功能一模一样。

**修**：把纯讨喜的动效要么删掉，要么改挂一个具体结果：提示状态已变、指明内容从哪儿来、说明操作已生效。

## 🧠 别要求同时追踪两处运动  
`MOTION-19` · P2 · animation-at-work p.19

左边 toast 滑入的同时右边一个数字在跳；用户在表单中段操作，错误却只在侧边栏以颜色变化提示；事后问用户，两处都没看见。

**修**：同一时刻只让一处动；确实需要并发的第二处，改成静止的高对比标记（图标、边框、文案）；关键提示不要只靠周边视野的色相变化。

## 🧠 退场也要动效  
`MOTION-23` · P2 · animation-at-work p.63

弹层淡入 200ms，点关闭时整块瞬没；列表项删除后该行无过渡消失、下方内容往上跳；标签页切换有入场位移，切回时却是硬切。

**修**：给退场补上与进场对称的动效（同路径反向、同时长档位），动效结束后再移除节点；移除不能发生在动画之前。

## 👁 加载顺序不能倒置  
`MOTION-24` · P2 · animation-at-work p.66

页面打开先闪一下空表格，再出现骨架与数据；同一屏里既有「暂无数据」又有加载指示；图片位先塌陷后把下面的内容顶下去。

**修**：默认渲染加载态，数据到位后替换；给内容块预留尺寸，避免占位与内容之间跳动；空态只在「已加载且确实为空」时出现。

## 🧠 位移走弧线，别用直线补间  
`MOTION-26` · P2 · the-illusion-of-life p.67 / The Principles of Animation

图标从角落飞到右上角，一路匀速直线；卡片重排时每一项笔直平移；拖拽松手后元素沿对角线直直吸过去。

**修**：位移路径改为带弧的曲线（二维动画里的弧线补间，CSS 里用多段关键帧或带弧的路径），并让起止点的方向与运动方向一致；只有透明度、颜色这类没有路径的变化不受此限。

## 🧠 次要动效必须从属主动作  
`MOTION-27` · P2 · the-illusion-of-life p.68 / The Principles of Animation

提交表单时按钮在转圈，旁边一只吉祥物在挥手；错误提示弹入的同时背景有粒子在飘；用户描述这个界面时先提「那个动画很好看」，说不出操作结果。

**修**：先确定这一屏唯一的主动作反馈，其余动效降级为静止或极弱；位置上也让开主反馈的视线通道。二者不能同时强调同一件事。

## 👁 按渲染尺寸出图  
`IMO-05` · P2 · image-optimization p.105 / Measuring Image Performance

列表缩略图用的是一张 2000px 的详情图；移动端加载桌面图；`src` 只有一个尺寸、没有 `srcset`。

**修**：按渲染宽度 × DPR 生成候选图，用 `srcset`/`sizes` 让浏览器自选；同时提供现代格式（AVIF/WebP）以进一步降体积。

## 👁 不向用户发送超尺寸图片  
`IMO-07` · P2 · image-optimization p.237 / Responsive Images

列表缩略图直接引用原图；同一个 `src` 服务所有断点；图片文件比显示区域大三四倍。

**修**：按渲染宽度 × DPR 生成候选集，用 `srcset`/`sizes` 让浏览器选；服务端或 CDN 支持按参数缩放时，把尺寸交给 URL 参数而不是前端 CSS。

## 🧠 别用时间戳破缓存  
`IMO-11` · P2 · image-optimization p.268 / Caching and Preloading

图片地址形如 `logo.png?t=1699999999`；每次发布所有图片 URL 都变；回头客的图片请求依然全是 200 而不是 304/缓存命中。

**修**：用文件名版本化（`logo.4f2a1b.png`）或构建期 revving：内容变则文件名变，不变则 URL 不变，配长缓存头。

## ⚙ 尺寸只从一张事先定好的值表里取  
`RU-SP-06` · P2 · refactoring-ui p.70 / Ch.3 Layout and Spacing

代码里同时出现 13px、17px、22px、27px 的 padding 和 margin；同类组件在不同页面间距不同；每加一个区块都要重新判断「这次给多少合适」。

**修**：先把这张表写下来（一列间距、一列尺寸），之后所有 padding / margin / gap / width 只能从表里取；表里没有的，用相邻档替代，不新增值。可以写成一条检查：收集所有间距声明，凡不在 token 集合里的值即报出。

## 🧠 不为填满空间加数据  
`SPC-04` · P2 · storytelling-with-data p.100 / 不要为填满空间加数据

- 图表为填满坐标区加了与问题无关的序列，或补齐到整年度的空月份。
- 卡片网格为凑满最后一行，塞进占位卡片或低价值指标。
- 仪表盘上每个空槽位都被填了一个数字，读者不知道该看哪个。

**修**：逐个删掉「只为填满而存在」的序列、指标、卡片；留下的每一项都要能回答「读者拿它做什么决定」。版面仍然空，就调布局（减列、居中、加留白），不用数据去补。

## 🧠 要牺牲目的才能合并就别合并  
`DSY-14` · P2 · design-systems p.198

合并后的组件用一长串开关区分场景，每个开关都对应原来一个独立组件；说明里写「A 场景请传 compact 并关掉 header」。

**修**：先写下每个候选元素各自的目的；目的不同就保留两个模块，或用组合（容器 + 内容）而不是加深变体维度。

## 🧠 主题与对比度该由令牌层负责  
`FLUENT-25` · P2 · fluent2 Design tokens / Overview

组件里散落着 `#0078d4` 与 `padding: 12px`；系统切到高对比模式，控件边框消失、禁用态与可用态糊成一片；品牌换主色时要全库搜索替换，替换完还剩几处漏网；深色主题是新加的一套组件，不是同一套组件换映射。

**修**：把颜色与尺寸收敛到令牌层，四套主题各出一份映射，组件只引用令牌；高对比映射要单独校对比度，不能直接把浅色映射套过去。组件里不再出现 hex 与魔法数。

## 🧠 Vite 脚手架用 `--` 转发模板参数  
`TOOL-01` · P2 · vite-docs Vite 文档 / Scaffolding Your First Vite Project > Using create vite with command line options

命令写成 `npm create vite@latest my-app --template react`，只带一个双横线；随后要么进了交互式提问，要么报「未知参数」，模板没被采纳。Yarn / pnpm / bun 下照抄了 npm 的写法，多出来的 `--` 反而被当成项目名的一部分。

**修**：npm 下补一个双横线：`npm create vite@latest my-app -- --template vue`。换包管理器就按文档里那张分组命令表改：`yarn create vite my-app --template vue`、`pnpm create vite my-app --template vue`。

## 🧠 Vue 3 用 `npm create vue@latest` 起项目  
`TOOL-02` · P2 · vue-3-docs Vue 文档 / Creating a Vue Application > Creating a Vue Application

从一张空目录开始手写 `package.json`、手动装 `vue` 与打包器、手配 `.vue` 的编译；或者用了 Vue 2 时代的脚手架命令去起一个 Vue 3 项目。两种情况都会缺文档里默认给出的那几样（构建配置、类型配置、单元测试的接线）。

**修**：删掉手搭的一半，用 `npm create vue@latest` 在空目录重起，按提问勾选需要的特性；已有的业务代码再往 `src/` 里搬。

## 🧠 `index.html` 在 Vite 里是入口，不是静态壳  
`TOOL-04` · P2 · vite-docs Vite 文档 / `index.html` and Project Root

把 `index.html` 挪进 `public/`、或对模板引擎另写一份入口；项目里所有脚本靠 `main.js` 里 `document.createElement` 注入；`<script type="module">` 的 `src` 写的是构建后路径而不是源码路径。

**修**：`index.html` 放回根目录，入口脚本写成 `<script type="module" src="/src/main.ts"></script>`；多页应用就多放几个 `.html` 当入口。

## ⚙ 不要写 `%PUBLIC_URL%` 占位符  
`TOOL-05` · P2 · vite-docs Vite 文档 / `index.html` and Project Root

`index.html` 里出现 `%PUBLIC_URL%`、`%ASSET_PATH%` 这类百分号包裹的占位符；或 `href="%PUBLIC_URL%/favicon.ico"`。它们多半是从 CRA 项目整体搬过来的，别的配置（`react-scripts`、`public/manifest.json`）也一起被搬了过来。

**修**：把占位符直接换成以 `/` 开头的根绝对路径（`/favicon.ico`）。需要部署到子路径时改 `base`，让 rebase 去处理前缀，而不是用占位符补。

## 🧠 `public/` 里的文件用根绝对路径引用  
`TOOL-06` · P2 · vite-docs Vite 文档 / The `public` Directory

`<img src="public/logo.png">`、`background: url(public/bg.jpg)`；开发服务器下可能还能看到图（它按文件系统兜底），构建后一律 404，或者路径里多出一层 `public/`。

**修**：改成以 `/` 开头：`/logo.png`、`url(/bg.jpg)`。反过来，需要被引用、被哈希、被压缩的资源放进 `src/assets/` 用 import 引入。

## 🧠 部署到子路径要设 `base`  
`TOOL-08` · P2 · vite-docs Vite 文档 / Build / Public Base Path

站点部署在 `https://example.com/app/` 下，页面白屏，控制台里一批 `/assets/index-xxxx.js` 请求 404；同一份产物放在域名根下却正常。或者 `index.html` 里资源是 `/assets/…`，而路由跳转后子页面又能加载——典型的「只差一个前缀」。

**修**：在 `vite.config` 里写 `base: '/app/'`（带首尾斜杠，与部署路径一致），重新构建。用哈希路由、没有服务端重写的静态托管，同样靠 `base` 而不是靠改资源路径。

## 🧠 生产构建默认按 Baseline 出包  
`TOOL-09` · P2 · vite-docs Vite 文档 / Build / Browser Compatibility

上线后老设备报语法错误（`Unexpected token`、可选链/空值合并不被识别）；或反过来，为一个已经不支持的浏览器加了一堆无用的 polyfill，把包体积撑大。

**修**：先写下目标浏览器，再在 `vite.config` 里设 `build.target`；需要覆盖 Baseline 之外的极老浏览器时，按文档指的路另装 `@vitejs/plugin-legacy`，不要靠手写 polyfill 逐个补。

## 🧠 SFC + 组合式 API 用 `<script setup>`  
`TOOL-10` · P2 · vue-3-docs Vue 文档 / <script setup>

SFC 里写 `<script>` + `export default { setup() { …; return { a, b } } }`，同时还在 `components` 里逐个登记；模板里用了某个变量，控制台却说未定义——回头才发现忘了 return。

**修**：改成 `<script setup>`，删掉 `export default` 与手写 return；需要显式暴露的用 `defineExpose`，需要的 props/emits 用 `defineProps`/`defineEmits` 声明。

## ⚙ 函数组件别用 propTypes 与 defaultProps  
`TOOL-13` · P2 · react-19-docs React 19 Upgrade Guide / Removed: propTypes and defaultProps for functions

函数组件上挂 `Comp.propTypes = {...}` 或 `function C({a}) {…}; C.defaultProps = {a: 1}`；升级到 19 后 props 没传时拿到 `undefined`，而不是默认值；控制台没有任何警告。

**修**：`defaultProps` 改成参数解构里的默认值：`function C({ a = 1 })`。`propTypes` 删掉，改用 TypeScript 的 props 类型；没有类型系统时，在开发环境用显式校验替代。

## 🧠 取 DOM 节点用 ref，不用 `findDOMNode`  
`TOOL-14` · P2 · react-19-docs React 19 Upgrade Guide / Removed: ReactDOM.findDOMNode

`ReactDOM.findDOMNode(this)` 出现在组件方法里；或为了拿节点用 `document.querySelector('.card')` 从全局找——组件一改样式类名就失联，页面上有两个同类组件时拿到第一个。

**修**：在要拿节点的元素上写 `ref={boxRef}`，用 `useRef` 创建；需要在挂载后测量或聚焦，就在 `useEffect` 里用 `boxRef.current`。要暴露给父组件时用 `forwardRef`（React 19 里函数组件也能直接接收 `ref`）。

## 🧠 `app/` 下的页面默认就是 Server Component  
`TOOL-15` · P2 · next-js-docs Next.js 文档 / Server and Client Components

每个 page 顶部无条件写 `'use client'`；或者在 page 里用 `useEffect` + `fetch` 去取首屏数据，明明可以在服务端直接读。另一种症状是为了用某个 hook，把整页标成 client，连带把不该下发的依赖打进 bundle。

**修**：默认保持 server：直接在 async page 里取数据、渲染。只有确实需要状态、事件处理或浏览器 API 的那一小块，抽成独立文件加 `'use client'`（见 TOOL-16）。

## 🧠 `'use client'` 加在具体交互组件上  
`TOOL-16` · P2 · next-js-docs Next.js 文档 / Server and Client Components > Using Client Components

`app/layout.tsx` 或整页组件顶部写 `'use client'`；一个按钮需要状态，结果整张卡片、整个列表都变成 client；bundle 分析里出现只在服务端用得到的库。

**修**：把需要状态/事件的那一小块抽成独立文件，只在那个文件顶部加 `'use client'`；父组件保持 server，把需要的值当 props 传下去。

## 🧠 Vitest 装成 devDependency  
`TOOL-19` · P2 · vitest-docs Vitest 文档 / Adding Vitest to Your Project

仓库里没有 `vitest` 依赖，测试靠 `npx vitest` 现场下载；或 `package.json` 里没有 `test` 脚本，跑测试要人记完整命令；不同人本地 vitest 版本不一致。

**修**：`npm install -D vitest`，在 `scripts` 里加 `"test": "vitest run"`（CI 用）与 `"test:watch": "vitest"`（本地用，见 TOOL-23）。

## 🧠 Vitest 默认只收 `.test.` 与 `.spec.` 文件  
`TOOL-20` · P2 · vitest-docs Vitest 文档 / Writing Tests

测试文件叫 `button.spec.tsx` 正常，叫 `button.tests.tsx` 或 `test-button.tsx` 时，`vitest run` 报 0 个文件；CI 的测试步骤「通过」但耗时接近 0。

**修**：按 `*.test.ts` / `*.spec.ts` 命名；确实要放别处，就在配置里显式写 `test.include`，别靠猜。

## 🧠 测 DOM 要显式换测试环境  
`TOOL-21` · P2 · vitest-docs Vitest 文档 / Test Environment

组件测试报 `ReferenceError: document is not defined`；或为了绕过去，在测试里手写一堆 `globalThis.document = …` 的假对象；也可能在配置里设了环境但只对某些文件生效，于是同一套测试里一半能跑一半不能。

**修**：在 `vitest.config.ts` 里写 `test: { environment: 'jsdom' }`（或 `happy-dom`），并把它装成开发依赖；只在个别文件需要时用文件顶部的 `// @vitest-environment jsdom` 注释。

## 🧠 覆盖率不在 Vitest 核心里  
`TOOL-22` · P2 · vitest-docs Vitest 文档 / Coverage Providers

`vitest run --coverage` 报找不到 coverage provider / 提示装包；CI 里覆盖率步骤永远 0%；或者装了 istanbul 提供者却没在配置里把 `provider` 切过去。

**修**：`npm i -D @vitest/coverage-v8`，配置里可显式写 `coverage: { provider: 'v8' }`，命令行加 `--coverage`。要换 istanbul 就装 `@vitest/coverage-istanbul` 并把 provider 改掉。

## 🧠 CI 里用 `vitest run`，别用裸 `vitest`  
`TOOL-23` · P2 · vitest-docs Vitest 文档 / CLI > vitest

CI 的测试步骤卡住不结束、直到超时；或者本地 `npm test` 跑完不退出，要按 Ctrl+C；`--watch=false` 这类参数被当成绕法四处补。

**修**：`package.json` 里分开写：`"test": "vitest run"`（脚本/CI）、`"test:watch": "vitest"`（本地）。CI 里始终调用 `npm test` 这类固定脚本，不要直接写裸命令。

## 🧠 Playwright 用官方脚手架初始化  
`TOOL-24` · P2 · playwright-docs Playwright 文档 / Installation > Using npm, yarn or pnpm

`package.json` 里只有 `@playwright/test`，没有 `playwright.config.ts`；跑测试报「Executable doesn't exist」；`tests/` 是空的，示例被删了却没补第一条用例。

**修**：在仓库根执行 `npm init playwright@latest`，按提示选 TS/JS 与是否加 GitHub Actions；已装过依赖就先删掉手写的半套配置，避免两份配置并存。

## 🧠 用 `webServer` 让测试自己起服务  
`TOOL-25` · P2 · playwright-docs Playwright 文档 / Configuring a web server

README 让人「先 `npm run dev`，再 `npx playwright test`」；CI 里用 `sleep 10` 等端口；测试里 `baseURL` 指向一个没人保证活着的服务。

**修**：在 `playwright.config.ts` 里写 `webServer: { command: 'npm run dev', url: 'http://localhost:3000', reuseExistingServer: !process.env.CI }`，并设 `use.baseURL`。

## 🧠 定位器优先用用户可见属性  
`TOOL-27` · P2 · playwright-docs Playwright 文档 / Best Practices > Use locators

选择器里出现 `div:nth-child`、`>` 链、`[data-testid="a"] > span`；改了样式类名后测试批量失败，产品其实没坏；同一个按钮在不同页用三种选择器抓。

**修**：用 `getByRole('button', { name: '保存' })`、`getByLabel('邮箱')`；确需测试钩子时加语义化的 `data-testid` 并只在该元素上用它，不要靠层级。

## 🧠 失败重试时靠 trace 看现场  
`TOOL-28` · P2 · playwright-docs Playwright 文档 / Best Practices > Debugging on CI

CI 红了一跑，日志只有一行断言失败；没人知道失败前页面长什么样；团队的处理办法是「重跑一次，过了就算了」。

**修**：配置里开 trace（CI 用 `on-first-retry`，本地按需 `on`），并确认 CI 把 `test-results/` 当产物上传；看报告用 `npx playwright show-trace`。

## 🧠 开发依赖用 `pnpm add -D`  
`TOOL-29` · P2 · pnpm-docs pnpm 文档 / pnpm add > --save-dev, -D

测试框架、Lint、构建器被写进 `dependencies`；或者反过来，运行时真的 `import` 的库（日期处理、请求库）被塞进 `devDependencies`，部署后报找不到模块。

**修**：按「生产运行时要不要它」归类：不要的（vitest、playwright、eslint、构建器）用 `-D`；要的（UI 框架、请求库、状态库）用普通 `add`。

## 🧠 一次性命令用 `pnpm dlx`  
`TOOL-30` · P2 · pnpm-docs pnpm 文档 / pnpm dlx

CI 里 `npx create-xxx`（在多包管理器混用的仓库里，npx 会走 npm 的缓存与版本）；或把一个只在 CI 用一次的 CLI 全局装进基础镜像；或脚本里跑某个 CLI，但 `package.json` 里查不到它。

**修**：一次性：`pnpm dlx <pkg> <args>`；长期：`pnpm add -D <pkg>` 并在脚本里用 `pnpm exec` 调它。

## 🧠 CI 用 `--frozen-lockfile`  
`TOOL-31` · P2 · pnpm-docs pnpm 文档 / pnpm install > --frozen-lockfile

提交里有莫名其妙的 lockfile 变动（没人改 `package.json`）；CI 与本地 `pnpm install` 装出的版本不同；`pnpm-lock.yaml` 的 conflict 用「重新生成」解决，而不是合并。

**修**：CI 与部署脚本里用 `pnpm install --frozen-lockfile`；本地只在真的要改依赖时才跑普通 `pnpm install`，改完把 lockfile 一起提交。

## 🧠 用到的包必须写进依赖  
`TOOL-32` · P2 · pnpm-docs pnpm 文档 / Symlinked node_modules structure

删掉 `node_modules` 重装后报 `Cannot find module`；本地（装过一堆东西）能跑、干净 CI 装不上；某个包只出现在 `pnpm-lock.yaml` 的传递依赖里，却在源码里被直接 import。

**修**：把直接 import 的包显式加进来：`pnpm add <pkg>`。不要为了「先跑起来」去关掉严格设置或手工改 node_modules。

## 🧠 截图基线要在生成它的环境里跑  
`TOOL-39` · P2 · playwright-docs Playwright 文档 / Visual comparisons / Introduction

本地 `--update-snapshots` 生成基线、提交上去，CI 全红且重跑仍红；同一页面在开发机绿、在 Linux runner 上差异面积很大；仓库里只有一个平台后缀的基线，却在两种 runner 上跑；修红的方式是把 `maxDiffPixels` 一路调大。

**修**：把跑测试的环境钉死：OS、浏览器版本、无头模式、视口与字体设置都在基线生成时定下来，基线在哪台机器或哪个容器里生成，就在哪里跑；每个平台各生成、各提交自己的基线。页面有意变化时跑 `npx playwright test --update-snapshots`，连同 `*-snapshots/` 目录一起提交，让图片 diff 进 code review；易变区域用 `stylePath` 的样式表盖掉，而不是放宽像素容差。

## 🧠 工作区内部依赖用 `workspace:` 协议  
`TOOL-45` · P2 · pnpm-docs pnpm 文档 / Workspace protocol (workspace:)

子包 `package.json` 里写 `"@acme/ui": "^1.2.0"`，而 `@acme/ui` 就在同一个工作区的 `packages/ui` 下；改完 `ui` 的代码，另一个包里跑起来还是旧行为——装的是注册表上那个版本。发布前才发现某个包依赖着自己还没发出去的内部包。

**修**：把工作区内部的依赖改成 `"workspace:*"`；要别名时写 `"bar": "workspace:foo@*"`。发布时协议会被替换成目标包的实际版本，不用手工改回去。写死具体版本也能跑，但版本对不上时安装会失败——这是文档设计的失败方式，不是 bug。

## 🧠 按包跑脚本用 `--filter` 选包  
`TOOL-46` · P2 · pnpm-docs pnpm 文档 / Filtering

CI 脚本里一长串 `cd packages/ui && pnpm build && cd ../../apps/web && pnpm build`；新增一个包就忘加一段；想「跑所有应用」只能手写一遍目录列表，漏掉的包没人发现。

**修**：换成一个选择器：`pnpm --filter "./apps/**" build`，或按包名 `pnpm --filter "@acme/*" test`；要把依赖一起带上，在选择器后缀 `...`（如 `pnpm --filter "@acme/ui..." test`）。担心名字拼错、一个包都没选中却被当成成功时，加 `--fail-if-no-match`，或在工作区设置里开 `failIfNoMatch`，让零命中直接非零退出。

## 🧠 排除第三方区域，不要整条关规则  
`TOOL-50` · P2 · axe-playwright-docs axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#exclude

`disableRules('color-contrast')` 后面没有任何注释；exclude 的选择器是 `#app`、`body` 这种整页范围；被排除的组件已换成自有实现，排除还在；排除清单散落在各个用例里。

**修**：第三方区域写成 `new AxeBuilder({ page }).exclude('.third-party-widget').analyze()`，上一行注释写清「供应商嵌入、DOM 不可控、由谁跟进」。规则级豁免用 `disableRules('rule-id')` 时同样注释，并附豁免记录链接。排除清单集中一处，别散在用例里。

## 🧠 lighthouserc 的三段：collect / assert / upload  
`TOOL-53` · P2 · lighthouse-ci-docs Lighthouse CI 文档 / Getting Started > Overview

只写了 `collect`，构建一片绿但什么都没拦；把 `assertions` 塞进 `collect` 的 `settings`；只配 `upload.target` 就以为上了质量闸门；`upload` 排在 `assert` 前，还没判定就先上传。

**修**：按段归位：`ci.collect` 放 `url` / `staticDistDir` / `numberOfRuns`，`ci.assert` 放 `assertions` 或 `preset`，`ci.upload` 放 `target`。三段连着跑交给 `lhci autorun`。

## 🧠 任意值里引用 CSS 变量改用圆括号：`bg-(--brand)`  
`TOOL-61` · P2 · tailwind-docs Tailwind 文档 / Variables in arbitrary values

类名里成片出现 `bg-[--brand]`、`text-[--fg]`、`border-[--line]`、`p-[--space]`；升级后这些声明对应的颜色或间距全没了，同页其它 utility 正常；`grep` 出来的 `-[--` 在 v3 分支里是能用的老写法。

**修**：把 `-[--变量名]` 改成 `-(--变量名)`，只动「方括号里以 `--` 开头、且整段就是变量名」的那类类名；`bg-[#123456]`、`bg-[url(./a.png)]`、`w-[calc(100%-2rem)]` 这类真任意值一律不动。升级工具会处理大部分，跑完按 `-[--` 复核一遍残余。

## 👁 两字宽标点是一个整体  
`CLREQ-05` · P2 · clreq 6.1.2.1 Punctuation marks（p.76）

「——」上一行一个、下一行一个；「……」被切成三个点加三个点；行末只剩半个括号，另一半掉到下一行行首。

**修**：优先用单码位字符替掉两个码位拼法（破折号 U+2E3A；省略号可用两个 U+2026 或 U+22EF）；必须拼两个码位时，把整串包进 white-space: nowrap 的 span。

## 👁 数字和百分号不许拆行  
`CLREQ-06` · P2 · clreq 6.1.2.2 Digits and their prefix and suffix（p.76）

上一行以「25」结尾、下一行以「%」开头；「37」与「℃」被切在两行，中间隔着一个换行。

**修**：把「数值＋符号」整体包进 white-space: nowrap 的 span；不要在数字与 % 之间插空格（那个空格正是断行点）；容器不要设 overflow-wrap: anywhere。

## 👁 行末全角标点收成半字宽  
`CLREQ-11` · P2 · clreq 6.2.2.3 Procedures for inter-character spacing reduction（p.88）

每行末尾的「，」「。」比其它行多占半个字，右缘呈锯齿；或者标点被整体推到下一行，上一行短一截、行尾留白。

**修**：用 text-spacing-trim 或 font-feature-settings: "halt"（落地需确认支持）；两者都不支持时不要用负 margin 硬拉，会把断行计算算错。

## 👁 横排用弯引号，直排改直角引号  
`CLREQ-13` · P2 · clreq 5.2 Quotations & citations（p.41）

直排段落里出现横排的“ ”，字形歪向一侧、与竖列不平行；或一篇文章从横排改直排后，引号仍是弯的。

**修**：用 quotes 定义两套引号，配 content: open-quote / close-quote，按 writing-mode 切换；不要在正文里写死引号字符，否则换方向就要全文重排。

## 🧠 常规排版不用 ruby 标音  
`CLREQ-16` · P2 · clreq 5.5.1.1 Indicating the pronunciation for Han characters（p.49）

产品文案给「饕」这类字加 <ruby>，行高被撑开一行，正文纵向节奏断掉；或全篇汉字上方浮着拼音，一屏只能读到一半内容。

**修**：去掉 ruby，改写成「字（音）」的行内括注；只有面向儿童或语言学习者的读物才保留 ruby。

## 👁 拉伸从默认值起，同行等量  
`CLREQ-19` · P2 · clreq p.91

两端对齐后同一行里两个「中文English」缝隙一宽一窄，行尾像被撕开。

**修**：以默认中西间距为起点，把该行所有中西交界加同一个值；不要只给行尾那一处补空白。

## ⚙ 拉丁字母与数字交给排版引擎  
`CLREQ-22` · P2 · clreq p.22

内容里存着「ＡＢＣ」「１２３」这类全角字符，搜索半角的「v2」搜不到，字体回退和排序也和半角不一致。

**修**：把内容里的全角拉丁字母与数字替换为半角 ASCII；需要等宽对齐时交给字体与排版引擎，不再靠全角字形撑宽。

## 🧠 插入块的垂直空间取整行距  
`ETS-02` · P2 · the-elements-of-typographic-style p.38 / Rhythm & Proportion

标题上下用 20px 与 28px 的任意边距；引文块加了一段上面 12 下面 18；两栏正文的基线左右不齐。

**修**：先把基本行距定成一个数（取正文行高），插入块的上下外边距、行高都取它的整数倍；图片与图注也按这个基数留白。

## ⚙ 字号阶梯必须收敛  
`ETS-04` · P2 · the-elements-of-typographic-style p.45 / Harmony & Counterpoint

样式表里字号有二十多个不同值；相邻层级只差 1–2px；同一个「副标题」在不同页面是三档不同字号。

**修**：定 5–7 档成比例的字号（模数式或成倍数），其余用完即弃；新增一档必须先删一档或改比例，不允许就地插值。

## 🧠 注释字号不得大于正文  
`ETS-09` · P2 · the-elements-of-typographic-style p.68 / Structural Forms & Devices

脚注与正文同为 16px；注释用加粗与正文区分；读者读到一半掉进脚注，再找不回位置。

**修**：注释字号明显小于正文（网页里通常 13–14px 起，保证可读），并用位置与留白分层；不要靠加粗或变色代替字号差。

## 🧠 行长与版心比例先定  
`ETS-12` · P2 · the-elements-of-typographic-style p.96 / Choosing & Combining Type

正文块宽度是「剩下的空间」；宽屏上一行上百字符、窄屏上三十几字符；没有任何 `max-width` 约束。

**修**：先定行宽上限（按字符数或字号倍数），再定版心（栏数与边距）；正文容器用 `max-width` + 居中，宽屏加大边距而不是拉长行。

## 🧠 两端对齐时字距弹性限五分之一  
`ETS-16` · P2 · the-elements-of-typographic-style p.192 / The State of the Art

两端对齐后行内字距忽宽忽窄、段落中出现深色与浅色的带；英文页面里单词之间的空格反而没怎么变。

**修**：优先左对齐（不齐右），保留自然词距；必须两端对齐时，把字距调整限制到词距调整的很小一部分，或直接交给支持断行优化的排版引擎。

## 🧠 多行正文不许居中或右对齐  
`MIM-09` · P2 · designing-with-the-mind-in-mind Ch.11 / Reading is Unnatural

长段落居中；发票、对照表右侧的长句；正文块右对齐排到参差左侧。

**修**：正文左对齐、左边缘齐平；居中只用于短标题、单行标语与请柬式版面。

## ⚙ 联结词前不用顿号  
`PUNCT-01` · P2 · tushu-bianji-jiaodui-shouce PDF p.83 / 书页 68 / 标点符号用法规范·顿号

- 「请准备身份证、以及复印件」
- 「支持导出、并自动压缩」
- 「已同步、还有两条待处理」
- 「设置、尤其是隐私项」

**修**：把顿号改成逗号：「请准备身份证，以及复印件」。更省事的改法是删掉联结词，直接用逗号或顿号并列。

## ⚙ 省略号旁不再挂点号  
`PUNCT-02` · P2 · tushu-bianji-jiaodui-shouce PDF p.97 / 书页 82 / 标点符号用法规范·省略号

- 「支持图片、视频、……」
- 「加载中……。」
- 「支持 PDF、Word……等等」
- 「已完成、……」这类列举尾部带顿号

**修**：删掉点号，只留省略号；或者删省略号，留「等」。列举已经列完的，两个都删。

## ⚙ 省略号写六个点  
`PUNCT-03` · P2 · tushu-bianji-jiaodui-shouce PDF p.104 / 书页 89 / 标点符号用法规范·省略号

- `加载中...`
- `更多...`
- `加载中…`（只有一个点）
- `......`（六个半角点）

**修**：统一写「……」。在 CSS 里要视觉上对齐，用 `text-overflow: ellipsis` 之类的排版手段，不要在文案里补点。

## ⚙ 数值范围用浪纹线或一字线  
`PUNCT-04` · P2 · tushu-bianji-jiaodui-shouce PDF p.101 / 书页 86 / 标点符号用法规范·连接号

- 「报名时间 1——7 月」
- 「满 100-200 元减 20」
- 「每天 8-10 点开放」
- 「约 5-10 分钟」

**修**：换成「～」或「—」：「1—7 月」「100～200 元」。同时注意别和「至」混用（「5 至 10」里就不要再加连接号）。

## ⚙ 一句里不用两个冒号  
`PUNCT-05` · P2 · tushu-bianji-jiaodui-shouce PDF p.89 / 书页 74 / 标点符号用法规范·冒号

- 「提示：请在设置：隐私里关闭」
- 「注意：以下操作：会清空数据」
- 「原因：缓存：已损坏」

**修**：把第一个冒号改成句号，句子拆成两句；或者把第二层改成顿号、括号、破折号。

## ⚙ 问号在前，叹号在后  
`PUNCT-06` · P2 · tushu-bianji-jiaodui-shouce PDF p.88 / 书页 73 / 标点符号用法规范·问号

- 「确定要删除全部数据！？」
- 「真的退出！？」
- 任何两个标点并排且叹号在前的句子

**修**：改成「？！」。更好的做法是删掉叹号：界面文案里情绪不承担信息，一个问号足够（这也和 `DS-13` 一致）。

## 🧠 字体里要有三套破折号与真弯引号  
`TYPO-14` · P2 · on-web-typography p.47 / Ch.3 Numbers, punctuation, and special characters

正文里的 em dash 比周围文字细一号、基线偏上，因为 webfont 没有这个字形，浏览器沿字体栈下坠到 Georgia 去取；标题里的撇号是直的，正文里的却是弯的，混在同一行里。

**修**：选型阶段先查字符集：用字体编辑工具或 `document.fonts.check` 逐字确认连字符、en dash、em dash、弯引号与撇号都有字形，缺就换字体或补子集；页面里按位使用三种破折号，不要用连字符打天下。

## ⚙ 页面输出真弯引号，不用直引号  
`TYPO-15` · P2 · on-web-typography p.48 / Ch.3 Proper quotation marks

标题里出现竖直的直引号，同一段正文的撇号却是弯的；CMS 里作者从 Word 粘贴，一半弯一半直；代码块里的直引号与文案里的直引号混在一起，评审时分不清哪个是写错的。

**修**：在输出层统一：模板/CMS 里把引号写成 `&ldquo;` `&rdquo;` `&lsquo;` `&rsquo;`，或直接写弯引号字符并声明 UTF-8；存量内容用 CMS 插件或构建期替换把直引号转成弯引号；再用脚本扫一遍渲染后的正文，看是否残留直引号。

## 👁 表格里的数字要等宽对齐  
`TYPO-16` · P2 · on-web-typography p.47 / Ch.3 Tabular figures

价目表里数字的位数对齐，但小数点错开、个位不在一条竖线上；整列看起来像锯齿，读者只能逐行读，没法竖着比大小；换成等宽数字后，整列立刻成一条直线。

**修**：给数据类元素开等宽数字：`td, .num { font-variant-numeric: tabular-nums }`（或 `font-feature-settings: "tnum" 1`）；字体没有 tnum 特性就换一款带的，或退到等宽字体；句子里的数字（年份、金额出现在正文中）不必开。

## 🧠 同类页面布局一致，就能当记忆用  
`A11Y-03` · 建议 · accessibility-for-everyone p.60 / 结构与布局

商品详情页的规格表时而在左栏、时而落到页尾；同一个列表页里「价格」的位置随模板变；用户每进一页都要先整页扫一遍才知道该看哪。

**修**：把同类页面的区域顺序与位置定下来并跨模板复用同一个骨架（例如：标题→主图→价格→规格→相关推荐），而不是每页重新排。新增区块时插进既有骨架的空位，不要重排已有区域。

## 🧠 视觉杂乱与选项过多本身就是负担  
`A11Y-04` · 建议 · accessibility-for-everyone p.25 / Learning disabilities

首页同时有轮播、浮层、促销横幅、四列并排的入口，看不出哪一个是主行动；表单一屏并列十几项单选框，所有选项权重相同；页面底色上还压着装饰纹理。

**修**：先减：去掉与主任务无关的装饰块与并列入口，同屏只留一个主按钮；把长选项列表分组或分步，一次只问一组；再补：给关键概念配符号或一句人话说明（p.25）。判断标准是「这一屏要我做什么」能否一眼答出。

## 👁 图文叠压处要单独算对比  
`A11Y-07` · 建议 · accessibility-for-everyone p.68 / Contrast

hero 大标题直接压在一张明暗混杂的照片上，某几个字落在亮部就糊掉；图上的半透明白色遮罩太薄，纹理透上来；缩略图右下角压着白色角标，遇到浅色照片就消失。

**修**：别在纯色稿上验完了就算：把文字实际压到那张图上，取最亮与最暗两处分别量对比；不够就在图文之间加一层实色或足够厚的遮罩，或者把文字移出图片区域、放到稳定的底色上。

## 🧠 对比不是越高越好  
`A11Y-08` · 建议 · accessibility-for-everyone p.69 / Contrast

纯黑正文压在纯白底上，字重偏细、行距偏紧；长段落反白（深底白字）；用户反馈「看久了字在动」；或者为了追求冲击力把所有正文都拉到极值。

**修**：把正文的纯黑与纯白各退一档成近黑、近白（色值需自测，原书没给数）；长正文用深灰字配浅灰底，而不是纯黑白；正文字重不要用极细。退让之后再用工具确认没有跌破下限。

## 👁 把设计转成灰度再检查一遍  
`A11Y-09` · 建议 · accessibility-for-everyone p.69 / Contrast

彩色截图看着层次分明，去饱和后按钮、标签、图表系列糊成一片；靠色相区分的信息在灰度里全部丢失；浅色字压在彩色底上，彩色下勉强能读，灰度下几乎不可见。

**修**：把界面截图去饱和，或用系统的灰度/打印预览，逐块看三处：文字与背景、按钮与周边、相邻区块。分不出的地方回到色值上拉开明度差，然后再用对比工具量一遍。

## 🧠 术语深浅由受众决定  
`A11Y-10` · 建议 · accessibility-for-everyone p.33 / 语言与受众

面向普通消费者的账单页写「请核对您的计费周期结算凭证」；面向患者的说明里出现内部流程缩写；反过来，面向专家的 API 文档被改成外行话，反而说不准。

**修**：先定受众再定词：把这一屏的行业词列出来，逐个问「目标读者日常会这么说吗」；不会就换成日常说法，换不动的在首次出现处加一句解释。给专家看的页面保留其术语，别为了「亲民」牺牲准确。

## 🧠 写得简单，机翻也更准  
`A11Y-11` · 建议 · accessibility-for-everyone p.33 / 语言与受众

一句话套三层从句，再压两个习语；按钮文案依赖双关或文化梗；缩写从头到尾不解释。翻成另一种语言后主谓丢失，或变成一个无意义的词组。

**修**：对可能被翻译的内容：一句只留一个动作或一个条件，去掉习语、双关与本地梗；缩写首次出现写全称；数字、日期、单位写成不依赖语序的完整形式。改完把它丢进翻译器看一眼，读不通就是原文的问题。

## 🧠 长文阅读可让读者自选配色  
`A11Y-16` · 建议 · accessibility-for-everyone p.25

长文页面只有一套配色，从头到尾没有「换配色」的入口；读者只能去装浏览器插件，或用系统反色硬顶，标题和图片跟着一起反掉。

**修**：把「只有一套配色」改成「默认配色 + 阅读设置里的文字/背景选择」：至少给浅底、深底、米黄底三档，并记住上次的选择。

## 🧠 错误信息要能被读屏就地念出  
`FDP-04` · 建议 · form-design-patterns p.59 / Form Design Patterns

错误只在页首摘要里出现，字段本身没有关联；读屏聚焦到出错字段时只念标签，不念错误；用户要记住摘要再回到字段。

**修**：错误文本通过 `aria-describedby` 与控件关联（或在标签内注入），并在提交失败后把焦点移到错误摘要；两处内容必须一致。

## 🧠 红绿色盲分不清红绿棕橙  
`A11Y-15` · 建议 · accessibility-for-everyone p.20

状态只用色块表示：成功绿、失败红、警告橙。色觉障碍用户看到的是一排深浅相近的圆点，谁是谁全靠猜。

**修**：把状态从「红/绿/橙各担一义」改成「色相 + 图标 + 文字前缀」，并把蓝与紫换成明度差更大的两支，别让它们成对出现。

## 🧠 隔行底色要低饱和、明度接近  
`CLR-01` · 建议 · designing-interfaces p.249 / 两种条带色要低饱和、明度接近

- 斑马纹看起来像棋盘，两种条带一深一浅差得很远。
- 条带比行里的文字更抢眼，滚动时先看到色块。
- 表头、条带、卡片三层底色互相打架，页面显得脏。

**修**：把页面底色直接用作其中一种条带色；另一种取同一色相，只把明度挪一点（约 2–4%），饱和压在低区间，整张表的条带都来自这两个值（应用值，非原书）。

## 🧠 小屏更扛得住艳色  
`CLR-02` · 建议 · designing-interfaces p.488 / 小屏反而扛得住艳色

- 手机上看很精神的亮橙按钮，桌面端整块同色首屏看几分钟就累。
- 桌面端的大色块比标题更先抓住眼睛，内容退到后面。
- 同一套色板在移动端被夸好看，在宽屏上被说“太冲”。

**修**：按断点分档：小屏保留原色相的强色，宽屏（如 ≥1024px）把同一色相的饱和度降下来，或把铺色面积收小、留给描边与浅底（应用值，非原书）。

## 🧠 极高对比也会伤可读性  
`CLR-04` · 建议 · inclusive-design-patterns p.58 / 极高对比也会伤可读性

- 长文用纯黑底纯白字，读几行就眼花，读者主动调低屏幕亮度。
- 细字重在高对比下边缘发毛，笔画粘在一起。
- 用户开了系统的低对比或护眼模式，或装阅读模式插件。

**修**：正文避开 #000 与 #fff 的极值，改用近黑配近白，把对比留在满足最低可读要求的区间，而不是顶到最大（应用值，非原书）。

## 🧠 颜色含义随文化变  
`CLR-05` · 建议 · the-icon-handbook p.25 / 颜色的含义随文化变

- 红色在一处表示错误，在另一处表示吉利，用户不敢点。
- 绿色在部分市场被读成别的含义，通过状态被误读。
- 同一套状态色换语言上线，支持请求开始问“这个颜色是什么意思”。

**修**：把用颜色编码的状态列出来（成功、失败、警告、进行中），逐个在目标市场找本地用户核对含义；含义不稳的地方补图标与文字，不只靠颜色。

## 🧠 段落内链接靠与正文的对比被认出  
`CLR-06` · 建议 · accessibility-for-everyone p.57 / 链接靠与正文的对比被认出

- 链接只比正文深一点点，扫读整段时看不见哪里可点。
- 链接只在 hover 变色，静止状态与正文同色。
- 链接靠背景高亮被认出，底色或主题一换就完全失效。

**修**：给链接单独定一个与正文明显不同的色值，色相或明度差都行，别用“正文色加深一点”的微调；同时保留下划线这类非颜色线索。

## 🧠 颜色少用才有效  
`DATA-17` · 建议 · storytelling-with-data p.134 / Highlighting

每个区块都有彩色标题、彩色图标、彩色标签、彩色按钮；视线扫下去找不到落点；把截图转成灰度看，重要程度和实际层级对不上。

**修**：先定这一屏最该被看见的一处，只在那里上色，其余压成灰阶；宁可多撤一处颜色，不要多加一处。品牌色同理：留一两个当线索，别铺满。

## 🧠 颜色先于阅读到达  
`DI-01` · 建议 · designing-interfaces p.312

一张对比表全是黑色数字，读者得一行行念过去才看出哪行异常；同一份数据换成按组上色，异常值会先自己跳出来。

**修**：把「全部文字同色、靠标签区分组别」改成「先给每个组一个色相、图例固定」，让分组在看数字之前就分开。

## 🧠 强对比给张力，弱对比给舒缓  
`DI-02` · 建议 · designing-interfaces p.517

一页本该让人放松的阅读界面，标题是纯黑 700 压在纯白上，分隔线也是纯黑，看久了像后台表单，而不是能久坐的地方。

**修**：把框架层的对比从「纯黑标题＋纯黑分隔线」改到「近黑标题＋#e5e7eb 分隔线」，正文对比保持不变，只压低边框与辅助元素的强度。

## 🧠 全屏长时应用要降视觉强度  
`DI-03` · 建议 · designing-interfaces p.526

一个全屏仪表盘：整页高饱和蓝底、48px 白色数字、每张卡片还带一层渐变纹理，看十分钟眼睛发涩、找不到重点。

**修**：把大面积的高饱和品牌色改到低饱和中性底，把卡片上的纹理撤掉，强调色只留在单个需要看的元素上，字号从超大降到能扫读的档。

## 👁 深色主题要连饱和度一起调  
`FLUENT-24` · 建议 · fluent2 Color / Dark mode

深色主题上线后，品牌蓝在深底上亮得发荧光，白字边缘泛晕；辅助色在深底上饱和度反而更高，一屏里最扎眼的是次要状态；同一套色值在浅色下正常，切深色后每个组件都得单独手改。

**修**：为深色主题单独出一份共享色板：亮度降下来、饱和度也降一档，别只把浅色值调暗；语义角色（主色、危险、成功）保持不变，只换底层值。组件层不动，改令牌映射。

## ⚙ 图标边框用 20% 黑，不用浅灰  
`ICON-15` · 建议 · the-icon-handbook p.45

favicon 在深色标签栏上顶着一圈浅灰描边，像贴上去的；同一枚图标放到深色页头里，那圈边反而更亮、更抢眼。

**修**：把边框从固定的 `#e5e7eb` 改成 `rgba(0,0,0,.2)`，让它随背景透出底色；别再加第二层实色描边。

## 👁 渐变只到几乎看不出  
`ICON-16` · 建议 · the-icon-handbook p.88

图标从左上到右下明暗差一大截，缩到常规图标尺寸时像两块颜色拼起来的；放大看，渐变的两端甚至不属于同一色相。

**修**：把渐变两端从「亮蓝到深蓝」收窄到同一色相的相邻两档，幅度一直降到「不盯着看看不出来」为止。

## 🧠 链接与按钮共用一种可点色  
`IDP-27` · 建议 · inclusive-design-patterns p.210

正文链接是蓝色，主按钮是绿色，图标按钮又用了紫色——同一个「可点」有三种颜色，用户每遇到一种都要重新学一遍。

**修**：把按钮的填色从另一套色相改到与链接同一色相：链接用该色的文字色，按钮用同色实底白字，全站只留一种「可点色」。

## 👁 状态用覆盖层加，不换元素本身的颜色  
`M3-06` · 建议 · material3 Ripple / intro

hover 时按钮从蓝变深蓝、按下时再变另一种蓝——三套色值各自维护；focus 时整个按钮换成反色，像换了一个组件；深色模式下状态层用了白色半透明，元素反而变亮到失去底色。

**修**：给组件加一个绝对定位的伪元素当状态层，颜色取前景色（on-surface 一类），各状态只改这一层的 opacity：hover 最轻，focus 与 pressed 同一档，拖动更重（档位见同仓 tokens/versions/latest/sass/_md-sys-state.scss，本仓文档未列数值）。基色、文字色、描边色不跟状态走；停用态另算，它不是状态层。

## ⚙ Web 色值优先用 HSL  
`RU-CL-01` · 建议 · refactoring-ui p.141 / Ditch hex for HSL

token 文件里是一片 `#3b82f6` / `rgb(59,130,246)`；要加 hover 态只能靠吸色器重取一个值，同一色的 5 个变体在代码里互相看不出关系。

**修**：把调色板写成 `hsl(H, S%, L%)` 形式，明暗变体只动 L 分量（如 60% → 52% → 44%），色相与饱和度沿用基准档。（这里的色值均为示例，应用值，非原书）

## ⚙ 灰色备 8–10 级  
`RU-CL-02` · 建议 · refactoring-ui p.144 / You need more colors than you think

全站只有 3 个灰（如近黑 / 中灰 / 近白），于是边框、占位符、禁用文字、次要说明全都挤在同一个灰上，几种不同性质的弱化看起来一样弱。

**修**：把灰阶铺成 9 档（900 最深到 100 最浅，这套编号沿用原书 p.150 的 100/500/900 叫法），按用途分配：文字用 700–900，次要文字用 500–600，边框用 200–300，背景与 hover 用 50–100。（档位与用途的对应关系是应用值，非原书）

## ⚙ 色阶预先固定，不临时算  
`RU-CL-03` · 建议 · refactoring-ui p.148 / Define your shades up front

样式表里出现 `lighten($brand, 8%)`、`color-mix(...)` 之类的就地计算；同一个按钮在三个文件里得到三个相近但不相同的蓝。

**修**：先在 token 里定死一套档位（如 100–900），业务样式只引用档位变量；确实缺档时补一档进 token，而不是在组件里现算。

## 🧠 明度越偏 50%，饱和度越要加  
`RU-CL-04` · 建议 · refactoring-ui p.152 / Don’t let lightness kill your saturation

同一色系的 9 档里，500 档干净，100 与 900 两端却像掺了灰的脏色；把两端当大块底色用时，整页显得闷。

**修**：以 500 档为基准，往 100 与 900 走时逐档抬高 S（如 500 取 70%、两端取 90%，这两个百分比为应用值，非原书）；S 已经到 100% 还不够时，改为把色相朝最近的亮色相轻轻偏一点（原书限 20–30° 以内，见 p.157）。

## 🧠 灰的冷暖靠掺一点饱和  
`RU-CL-07` · 建议 · refactoring-ui p.159 / Greys

灰阶是纯 `#888` 一类无彩色，页面读起来像没调过的框架；浅灰底偏青、卡片灰偏粉，两者并排时脏；深色界面里所有灰都是同一个色相。

**修**：在灰阶定义处统一掺一点色相（例如每档灰都混入 2–5% 的蓝），明度不动；整屏所有灰来自同一套带色相的值，别一处冷一处暖。（掺入比例为应用值，非原书）

## ⚙ 渐变的两个色相别隔太远  
`RU-CL-08` · 建议 · refactoring-ui p.229 / Gradients

紫到黄的渐变中间有一条发褐的带；蓝到橙的按钮中段发灰绿；把渐变截成三张图看，中间那张单独看不出属于哪一端。

**修**：把两端色相拉近到约 30 度以内，明度或饱和度的变化负责撑开对比；需要更强的跨度时，中间加一个过渡色再分段插值。（30 度来自原话，其余为应用值）

## ⚙ 亮色要手挑，别用半透明白叠  
`RU-CL-09` · 建议 · refactoring-ui p.176

按钮悬停时颜色从蓝变成发灰的浅蓝，跟旁边同色系的元素对不上；把叠加层去掉，它又跳回原来的蓝。

**修**：把悬停/提亮从 `rgba(255,255,255,.15)` 叠加改成在色阶里预先挑好的更亮一支：从 blue-500 换到 blue-400，而不是往 blue-500 上盖白。

## 👁 背景图案与底的对比要很低  
`RU-CL-10` · 建议 · refactoring-ui p.230

正文压在明显的斜纹或大圆点底上，读两行就开始串行；把页面缩到 50% 看，图案比文字更显眼。

**修**：把图案从「可见的深灰纹样」改到「与底色差几个百分点的浅纹」，或把图案缩到只出现在页头一块。

## 👁 彩色底上让文字接近底色  
`RU-CL-11` · 建议 · refactoring-ui p.43

彩色 banner 上的次级文字用了 #9ca3af，看着像蒙了一层灰，和底色的色相打架；同一段文字换成同色相浅一档，立刻服帖。

**修**：把次级文字从「中性灰」改成「背景色同色相、明度更接近的一支」：固定色相，调明度或饱和度，直到对比降下来但仍过得了可读性。

## 🧠 高保真阶段也先别引入颜色  
`RU-CL-12` · 建议 · refactoring-ui p.12

新功能第一稿就带着品牌色、渐变和彩色图标，层级其实全压在颜色上；把颜色一关，整页立刻平掉，分不出主次。

**修**：把第一轮稿从「彩色高保真」改成「灰度稿」：层级只用间距、字号、字重和明度差拉出来，颜色等结构定稿后再加。

## 🧠 换明暗的另一条路是转色相  
`RU-CL-13` · 建议 · refactoring-ui p.155

一组蓝色阶梯只改了 L：最亮那支发白、发灰，跟最暗那支不像一家人；换到页面上，浅蓝按钮像被稀释过。

**修**：把「只拉亮度」改成「亮度之外把色相往暖或冷转一点（应用值，非原书：10–20 度）」，让亮的那支略偏暖、暗的那支略偏冷，饱和不掉。

## 👁 用颜色或图标回显输入是否有效  
`AF4-02` · 建议 · about-face-4 p.647

用户敲完一整个邮箱地址，才在页面顶部看到一条错误汇总；输入框本身在整个过程中没有任何变化。

**修**：把校验反馈从「提交后页顶一条错误」改到「输入框自身」：边框换色，右侧留出图标位，有效显示对勾、无效显示感叹号。

## 🧠 填写提示放控件上方，别塞占位符  
`FDP-02` · 建议 · form-design-patterns p.25 / Form Design Patterns

输入框里灰字写着「格式：YYYY-MM-DD」，用户一敲键盘就没了，之后靠自己回忆；提示与标签挤在同一行，读屏只会念标签。

**修**：标签常驻控件上方，格式或约束写成标签下方（或上方）的独立提示文本，用 `aria-describedby` 关联到控件；placeholder 至多用来放一个示例值。

## 🧠 复杂流程一页一事  
`FDP-08` · 建议 · form-design-patterns p.72 / Form Design Patterns

结账页一屏里有地址、发票、配送方式、优惠码、支付五组；用户在中段放弃后回来要重填；移动端一屏滚动超过三屏。

**修**：按**决策点**切分：一步一个决策（地址 / 配送 / 支付），每步给「上一步 / 继续」的明确路径，并显示进度；把非决策的信息（订单摘要）收进侧栏或折叠区。

## 🧠 优先用原生控件  
`FDP-11` · 建议 · form-design-patterns p.89 / Form Design Patterns

自定义单选点不动方向键；下拉用 div 拼的，读屏读成一组文本；粘贴到自造输入框后校验失效。

**修**：先用原生元素（`select`、`input[type=radio]`、`button`）并改外观；确实要自造时，按 ARIA 作者实践逐项补齐角色、状态、键盘与焦点，并写测试。

## 🧠 对话框是打断，不是通知  
`FLUENT-04` · 建议 · fluent2 Dialog / Dialog Preview

保存成功后弹一个模态框，只写「已保存」和「确定」；或点开一段说明就压暗整页。

**修**：纯告知改成 toast；背景说明改成 popover；只有需要人做决定或继续任务时，才用 dialog。

## 🧠 抽屉里的多步流程要短  
`FLUENT-09` · 建议 · fluent2 Drawer / Behavior / Prolonged flows and multi-step tasks

一个抽屉里连续走到第五步，背后的列表早已看不见；或抽屉里套着完整的多页向导。

**修**：超过两三步的流程移出 drawer，改成独立页面或分步 dialog；抽屉只留短流程，并保持父视图可见。

## 🧠 菜单做动作，选择器收输入  
`FLUENT-12` · 建议 · fluent2 Menu / Menu Preview

用菜单做「选择国家」，点完只关闭菜单，值不回填，也不能打字筛选；或菜单项带复选框却不进表单。

**修**：收集单个值用 select 或 dropdown；需要输入筛选用 combobox；菜单只留动作项。

## 🧠 等待不到一秒就别闪指示器  
`FLUENT-14` · 建议 · fluent2 Wait UX / Behavior / Timing thresholds

每次筛选都闪一下 spinner；或上传了半分钟还只有一个没有进度、没有文案的转圈。

**修**：按等待时长分层：不到一秒不显示；一到三秒用 spinner；超过三秒换 determinate progress，或给带状态的文案。

## 🧠 加载标签要说清在做什么  
`FLUENT-15` · 建议 · fluent2 Spinner / Content

上传文件时只有一个转圈和「Loading...」；或批量导出时只写「请稍候」，不说在导出什么。

**修**：改成「正在上传文件…」这类具体、简短、带省略号的标签；确实说不清就用「正在准备…」。

## 🧠 对话框留给需要决策的时刻  
`FLUENT-19` · 建议 · fluent2 Dialog / Dialog Preview

打开页面先弹「新功能」对话框，只有「知道了」；操作成功后再弹对话框复述结果；对话框正文是一大段说明，底部只有「关闭」。

**修**：无需行动的信息改用页面内提示：MessageBar、toast 或就地文案；只有必须确认、必须选择或必须补一步操作时才用对话框，并让主按钮直接对应那个决定。

## 🧠 一屏只留一个主要按钮  
`FLUENT-21` · 建议 · fluent2 Button / Layout

表单底部「保存」和「提交」都是实心主色；工具栏并排三个实心按钮；卡片里「查看」「编辑」「删除」全用主要样式。

**修**：保留一个实心主按钮，其余降为次要（描边）或轻量（文字/图标）样式；两个动作同等重要时，先合并，或把次要动作收进菜单。

## 🧠 需要持续注意的状态别用自动消失的提示  
`FLUENT-22` · 建议 · fluent2 Message bar / Message bar Preview

断网状态只在 toast 里闪一下，页面顶部没有常驻提示；全站只读模式没有任何持续标识；同一错误每次刷新都重新弹 toast，用户无法回看。

**修**：把页面或应用级状态放进页面内固定的 MessageBar，状态解除前保持可见；toast 只留时间敏感、跨页面的活动通知。同一状态只保留一条，多条合并。

## 🧠 能不做表单就不做  
`FORM-01` · 建议 · designing-interfaces p.30 / Ch.1 What Users Do

「填写资料后查看报价」：姓名、邮箱、公司规模三栏挡在报价前面，而报价本来可以直接显示。或者下载白皮书前先弹一张必填表单，用户还没看到任何内容就先交出了信息。

**修**：把表单能产出的结果直接给出来：报价页先显示价格，联系方式改成结果页上的一个可选输入；下载直接给文件，把「留邮箱换资料」挪到下载之后。若某字段的值可由上下文得到（登录态、URL 参数、IP），不要再问。

## 🧠 让错误不可能发生  
`FORM-02` · 建议 · about-face-4 p.674 / Ch.21 Design Details: Controls and Dialogs

数量字段接受任意文本，提交后才弹「请输入 1 到 100 的整数」；邮编要用户手打，而地址里已经能推出邮编；日期要用户自己敲，而系统时钟就有今天。

**修**：把该字段换成本来就限制取值的形态：`<input type="number" min max step>` 或 `<select>`；邮编从已填地址推导后只读显示；日期取系统时间或从上下文带出。目标不是把错误文案写得更清楚，是让这条文案没有机会出现。

## 🧠 应用知道就自己填  
`FORM-03` · 建议 · about-face-4 p.675 / Ch.21 Design Details: Controls and Dialogs

报错「请输入项目编号」，而项目编号就在当前 URL 里；「选择文件」要求用户去磁盘上找刚才用过的那个文件；新建文档时日期要手填，而不是默认今天。

**修**：从会话、路由参数、上一次提交、系统时钟取值，写进 `value` 或作为默认选项；确实需要用户确认的，预填后让用户改，不要留空。列表类字段预填最近使用过的项，而不是空着等用户翻。

## 🧠 必填项越少越好  
`FORM-09` · 建议 · designing-interfaces p.41 / Ch.1 What Users Do

注册页八个字段全带星号，其中「头像」「公司规模」「邀请码」与当前任务无关；用户只想先试用，却必须先填完它们。

**修**：逐个字段问「不填这一栏，这单能不能完成」：不能的留 `required`，能的下移为可选或移到后续设置页。被推迟的字段要给一个之后能回来的入口，别让用户找不到。

## 👁 缺必填项不必打断录入  
`FORM-10` · 建议 · about-face-4 p.358 / Ch.14 Rethinking Data Entry

录到第三行时弹出模态框「发票金额不能为空」，不关掉就不能录下一张单；或者刚离开空字段就弹窗报错，光标被拽回去。

**修**：缺项用非模态手段标：字段旁的小图标或文字、页面顶部的汇总条、状态栏计数；让「保存草稿」「下一步」保持可用，提交时才汇总拦截。模态只留给不可逆操作。

## 👁 校验反馈尽量实时  
`FORM-11` · 建议 · about-face-4 p.646 / Ch.21 Design Details: Controls and Dialogs

卡号填错一位，光标离开、点提交、页面刷新之后才看到一行「卡号无效」，还得回头逐位找是哪一位。

**修**：在输入过程中给状态：字段下方常驻一行说明，输入时更新（合法变灰或打勾，非法写出原因）；不要只在 `submit` 时校验。技术上用 `input` 事件加防抖（见 FORM-12），提交时再全量校验一次兜底。

## 👁 停顿半秒再校验  
`FORM-12` · 建议 · about-face-4 p.647 / Ch.21 Design Details: Controls and Dialogs

每敲一个字符就闪一次红「格式错误」；或者输完最后一个字符后毫无反应，直到失焦才报错。

**修**：用 `input` 事件重置一个约半秒的定时器（应用值：500 ms，非原书），到点才跑校验，把结果写进字段旁的提示行；`blur` 与提交时各再校验一次。校验逻辑要能容忍半成品，只检查已输入的部分。

## 👁 同一信息接受多种写法  
`FORM-14` · 建议 · designing-interfaces p.370 / Ch.8 Getting Input from Users

电话只认一种带连字符的写法，输入纯数字被判无效；日期只认 `YYYY-MM-DD`，输入 `2024/1/5` 报「格式错误」。

**修**：解析前先归一化：去掉空格与常见分隔符，接受两种常见顺序；日期用 `<input type="date">` 让浏览器按本地习惯给日历，或解析多种写法后统一存储。确实无法解析时，在字段旁写出接受的格式示例。

## 🧠 站点地图与索引分工  
`IA4-13` · 建议 · information-architecture p.218 / Ch.8 Navigation Systems

只有一张站点地图：知道标题的用户也要一层层点下去；或者只有搜索框：想了解全貌的用户只能靠猜关键词。

**修**：两页分工明确：地图按层级展开（可折叠、可看全貌），索引按字母/属性平铺并带直达链接；互相链接，别混成一页。

## 🧠 用分区索引切出同质内容  
`IA4-14` · 建议 · information-architecture p.240 / Ch.9 Search Systems

一次搜索同时返回帮助中心、社区讨论、商品页，用户无法比较；同一关键词在两类内容里含义不同。

**修**：按内容类型分区（文档 / 社区 / 商品），提供分区筛选或独立入口；跨区搜索时按区展示并标明类型。

## 🧠 导航页别进检索索引  
`IA4-15` · 建议 · information-architecture p.243 / Ch.9 Search Systems

搜「发票」第一条是「发票分类总览」；结果里全是列表页；点进去还要再找一次。

**修**：给导航页加索引排除（`noindex` 或检索配置里排除），或降低其权重；把「分类页」单独作为筛选维度而不是结果条目。

## 🧠 高级检索留给少数人  
`IA4-19` · 建议 · information-architecture p.281 / Ch.9 Search Systems

主搜索框旁边就摆着「+ 添加条件」；普通用户被迫面对字段选择器；高级页反而成了默认落点。

**修**：主线只留一个输入框（可加少量范围切换），重功能收进高级页并用一句话说明「什么时候值得用」；用数据看高级页占比，过高说明主线没做够。

## 🧠 用 w 描述符标出候选图宽度  
`IMO-09` · 建议 · image-optimization p.230 / Responsive Images

`srcset` 里全是 `... 1x`（密度描述符）却在为断点准备不同宽度；写了 `w` 却没有配套 `sizes`；同一 `srcset` 混用 `1x` 与 `640w`。

**修**：给每个候选图写实际像素宽度（`640w`、`1280w`），并用 `sizes` 声明它在各断点下占多宽；`1x/2x` 与 `w` 两套描述符不要混用。

## 🧠 填充按钮只给结束流程的那一个动作  
`M3-01` · 建议 · material3 Buttons / Filled button

一屏里三个等宽填充按钮并排（保存 / 取消 / 了解更多），取消和保存一样重；整页所有动作都是主色填充块，眼睛找不到该按哪个；同一个流程里「下一步」和「保存」都是填充。

**修**：每个视图只留一个填充按钮给真正要促成的动作；次重要降为 outlined，最低降为 text；破坏性动作单独一档（如填充 + 危险色），不与主动作共用同一档。五档不必全用，通用界面两三档就够（应用值）。

## 🧠 FAB 是「这个屏幕最重要动作」的位置  
`M3-02` · 建议 · material3 Floating action buttons (FAB) / intro

右下角并排两个 FAB（「新建」和「分享」）；FAB 里放的是「帮助」「反馈」这类边缘动作；列表每一行都挂一个 FAB；或者有 FAB 但页面上真正的主动作是「提交订单」，FAB 却是「联系客服」。

**修**：先给这一屏的动作排序，只让第一名占 FAB；第二、三名退回普通按钮或溢出菜单。没有「最重要动作」的屏幕就不放 FAB。图标要能被读成动作（规范要求 FAB 显示清晰易懂的图标），图标读不出时改用扩展 FAB 带上文字。

## 🧠 图标按钮只做「打开」和「开关」两类事  
`M3-03` · 建议 · material3 Icon button / Usage

图标按钮被用来执行「删除这一行」「立即购买」这类有分量、后果不在眼前的一次性动作；一排图标按钮里混着「打开面板」和「提交订单」；图标本身要配上 tooltip 才有人知道是什么。

**修**：非「打开／切换」类的动作换成带文字的按钮（图标可与文字并列）。打开的动作用图标按钮放在触发处旁；切换类用 toggle 形态，选中时换图标或换容器填充，别只换颜色。成组时保持同一种图标风格与同一线宽。

## 🧠 筛选 chip 是 checkbox 的紧凑替身  
`M3-05` · 建议 · material3 Chips / Filter chip

筛选区做成五行竖排 checkbox 占掉半屏；或者反过来，用 chip 做页面导航（点一个换一页），选中的 chip 还带下划线；chip 上的词是句子而不是并列取值，长短不齐到无法成行。

**修**：并列的多选过滤条件改成 filter chip，横向成组、可换行；选中态用容器填充而不是只加勾。互斥选择用 radio，即时生效的开关用 switch，切页用 tab 或链接，别用 chip。选项词统一取名词短标签，等长视读。

## 🧠 禁用的控件可以留着能聚焦  
`M3-07` · 建议 · material3 Buttons / Accessibility > Focusable and disabled

剪贴板为空时工具栏里的「粘贴」整块消失，Tab 跳不到，用键盘的人根本不知道有粘贴；或者反过来，全站禁用项都可聚焦却没有任何理由，Tab 一路停在灰按钮上，读屏也念不出为什么。

**修**：默认仍让禁用项不可聚焦。只在工具栏、命令区这类「动作集合本身就是信息」的地方用可聚焦的禁用态（aria-disabled，而不是 disabled 属性），并在旁边文字里说清为什么不可用；工具栏之外的单个禁用按钮保持默认。

## 🧠 对话框就三段：标题、内容、动作  
`M3-12` · 建议 · material3 Dialog / Usage

对话框正文里塞一个蓝色链接当「确认」，底部还有一排按钮；标题、正文、按钮之间又加了图标块和分割线；没有标题，靠正文第一行自问自答；关闭 ×、取消、返回三个出口并列。

**修**：只留三段：标题一句话说动作或问题；内容说影响（会不会撤销、影响哪些对象、能不能找回）；底部放动作按钮，用文字按钮成对出现（取消在左、确认在右，顺序按平台习惯）。要用户必须回应的重要消息（删除、报错）才用 alert 型，普通告知不要弹对话框。

## 🧠 新用户先看匿名化的活动样例  
`SOC-11` · 建议 · designing-social-interfaces p.212 / Ch.5 Here We Are Now

空首页只有一句「关注一些人，这里就会有内容」；或者反过来，把真名真头像的近期动态直接摊给陌生人看。

**修**：无关注的新用户登录后，展示最近若干条活动（发帖、回复、被采纳），作者显示为「一位成员」或打码头像，并给一个「去逛逛」入口进公开内容。

## ⚙ 在场自动公开就要给隐身模式  
`SOC-21` · 建议 · designing-social-interfaces p.198 / Ch.5 Here We Are Now

登录即显示在线，没有关闭入口；用户为了不被看见，只好不登录、常年挂着离开，或者开小号。

**修**：在场设置给三档：所有人可见、隐身、只对部分人可见；隐身时仍能正常收发消息；移动端在首屏就能切换，不必翻进设置深处。

## 🧠 推送数量压到最低  
`SOC-22` · 建议 · designing-social-interfaces p.517 / Ch.15 Good Cop, Bad Cop

每个回复都推一条，一天下来十几条，用户第一件事是去系统设置里关掉通知权限；或者活动公告和回复混在同一条通道里推。

**修**：按事件分级：只有「直接对我」的事件（回复我、提到我、私信）才推送；同类事件在时间窗内合并成一条汇总；其余进站内通知中心，按天聚合。

## 🧠 社区内排名通常是坏主意  
`SOC-23` · 建议 · designing-social-interfaces p.242 / Ch.6 Would You Buy a Used Car from This Person?

首页挂着「本周活跃榜」，于是出现刷帖、互刷，以及为保名次写的无价值内容；被挤出榜单的人干脆不来了。

**修**：需要认可时，改用不可比的标识（「本周精选回答者」）而不是名次；确要做榜，给总榜与近期榜两个视图，并允许只看自己与好友的相对位置。

## 🧠 相关性排序有时优于新鲜度  
`SOC-24` · 建议 · designing-social-interfaces p.332 / Ch.9 The Global Soapbox

一个每天进很多条的流仍然只按时间排，昨天真正重要的那几条一早被冲走；或者反过来，纯算法排序把「最新」藏得找不到。

**修**：默认仍是倒序；为高流量流提供「相关」档作为第二排序，切换控件放在列表头可见处，两种排序都要能看出当前是哪一档。

## 🧠 先让它可逆，再谈要不要拦  
`UNDO-01` · 建议 · about-face-4 p.681 / Ch.21 Design Details: Controls and Dialogs

每个删除按钮后面都跟一个「确定要删除吗？」；用户手指已经落在回车键上，对话框还没画完就按了。真出事时这个框也照样被点掉，因为它早就是例行公事。

**修**：把可逆动作的确认框换成「先执行 + 撤销入口」：操作完成后在结果附近出一条「已删除 3 项 · 撤销」，撤销入口保留到下一次同类操作为止；同时配常驻状态（那行变灰淡出，而不是凭空消失）让人看见发生了什么。二次确认只留给真正不可逆且罕见的动作。

## 🧠 确认框只在用户几乎必点否时出现  
`UNDO-02` · 建议 · about-face-4 p.682 / Ch.21 Design Details: Controls and Dialogs

保存、删除、切换页面、离开表单，每一步都要「确定」；用户已经形成肌肉记忆，弹窗刚出现就按回车。于是真正危险的那一次——把整个项目删掉——也被顺手确认掉，用户事后说「我根本没看那个框，它每次都弹」。

**修**：统计这类框的点击分布：点「是」占绝大多数的，直接删掉，改走 UNDO-01 的可逆路径；只保留「点否是常态」的动作（例如离开会丢掉未保存改动），并把按钮写成动词（「丢弃改动」/「返回编辑」），不用「是/否」。

## 👁 撤销覆盖整个应用，不分入口  
`UNDO-04` · 建议 · about-face-4 p.396 / Ch.15 Preventing Errors and Informing Decisions

在设置面板里改了三项并保存，按 Ctrl+Z 撤掉的是面板后面画布上的上一步；表单里刚删掉的一行，撤销毫无反应，因为删除发生在弹层里，弹层自带缓冲。

**修**：全局只维护一个撤销栈（或一个统一的历史服务），所有写操作——弹层内的提交、右键菜单、快捷键命令、内联编辑——都往这个栈推条目；关闭弹层时把这次会话合成一条，标签写「撤销 修改通知设置」。别为每个面板各建一个栈。

## 🧠 撤销按用户的说法建模，不按实现  
`UNDO-06` · 建议 · about-face-4 p.394 / Ch.15 Preventing Errors and Informing Decisions

撤销退掉的是用户没看见的内部步骤——自动重排、自动保存、联动格式化各占一格；菜单永远写「撤销」或「撤销 操作 3」，连按两下才发现退错了地方。末尾再打一个字，撤销只退那一个字，前面整段没动。

**修**：把一个用户动作合并成一条历史：连续输入按停顿或焦点变化聚成一段，一次批量修改聚成一条；撤销单位至少到「词 / 一次操作」；菜单文案写成「撤销 + 动词 + 对象」（「撤销 删除 附件」），标题里带上对象名。

## 👁 撤销项要写明撤掉的是什么  
`UNDO-07` · 建议 · about-face-4 p.397 / Ch.15 Preventing Errors and Informing Decisions

工具栏一个回旋箭头，菜单一项「撤销」；用户点下去才发现撤掉的是三分钟前那次改名，而不是刚刚的删除。连按几下之后，完全不知道还要按几次才到想退的那一步。

**修**：撤销项文案用「撤销 + 动词 + 对象」，如「撤销 删除 附件」「撤销 移动 卡片」；没有可撤的东西时置灰并写「没有可撤销的操作」；工具栏按钮把说明放进 tooltip（AF4 说这是把说明放上工具栏的好折中），并同步到 `aria-label`。

## 👁 保存不等于确认，别清空撤销历史  
`UNDO-08` · 建议 · about-face-4 p.396 / Ch.15 Preventing Errors and Informing Decisions

改完一版点保存，撤销菜单变灰，或者只能撤到保存之后的那几次输入；想退回保存前那版，只能靠另存的文件名或重做一遍。

**修**：保存只写盘、不动历史栈；把撤销栈随草稿一起持久化（`localStorage` / IndexedDB / 服务端草稿），刷新与重开都还能撤。若确实需要在某处截断（发布、结算），把截断做成一个显式动作（点「发布」），而不是藏在保存里。

## 🧠 操作历史跨会话留着  
`UNDO-09` · 建议 · designing-interfaces p.304 / Ch.6 Doing Things: Actions and Commands

刷新页面历史就空了；用户想确认「昨天那批状态是谁改的、改了几条」，只能去翻工单或问同事。

**修**：历史写到服务端（或本地持久化），字段至少含时间、动作、对象、操作者；入口放「活动/历史」面板，默认不占主舞台（DI 说这个显示多数时候是配角）；可撤销的操作才记入历史，与撤销栈共用同一份数据、两种视图。

## 🧠 撤销栈之外再留一份已删数据  
`UNDO-10` · 建议 · about-face-4 p.403 / Ch.15 Preventing Errors and Informing Decisions

删掉的一段内容被后续几步操作压在下面，要连退五步才碰到它，退的过程还会把中间的成果一起撤掉；用户只能凭记忆重打，或去翻历史版本文件。

**修**：把每次删除的内容连同时间与来源（文档 / 页面 / 字段名）存进一张「最近删除」，按时间倒序，每条一行预览加「恢复」；恢复是把内容插回原位置（或复制到剪贴板），不改动撤销栈。原书同页建议条目带日期与文档名，网页里对应「时间 + 来源」。

## 🧠 不可逆的发送留几秒反悔窗口  
`UNDO-13` · 建议 · about-face-4 p.405 / Ch.15 Preventing Errors and Informing Decisions

点「发送」直接跳回列表，没有「已发送 · 撤销」的提示；等收件人收到，才发现称呼写错、附件漏了，只能再补一封。

**修**：发送拆成「入队 + 倒计时」：先显示「正在发送… 5 秒内可撤销」，倒计时结束才真正投递；撤销就把任务从队列摘掉并回到编辑态（应用值，非原书，原书只说 "a few seconds"）。同一手法可用于对外发布与群发通知。

## 🧠 不许撤销时，给调整途径和审计痕迹  
`UNDO-14` · 建议 · about-face-4 p.405 / Ch.15 Preventing Errors and Informing Decisions

开错的发票只能整张作废重开，系统里没有冲正、也没有备注字段；用户于是去找管理员改库，或者干脆不动，让错误留在账上。

**修**：用反向单据代替删除或改值：红冲、更正单、补充记录，一条记录上同时留原值与新值、操作者与时间；界面把这个动作放在原操作旁边，文案写「冲正这笔」「提交更正」，不要叫「撤销」。审计视图要能按记录追到全部反向动作。

## 🧠 只校验用户不确定的字段  
`WFD-10` · 建议 · web-form-design p.251 / Ch.9 Inline Validation

每个字段填完都弹一个绿勾；姓名框也做「已校验」提示；用户对校验提示完全无感，真正的错误提示被忽略。

**修**：只为服务端才有答案的字段（唯一性、强度、可用性）做行内校验；其余字段交给提交时的统一检查与格式提示。

## 🧠 能推断就别问  
`WFD-13` · 建议 · web-form-design p.260 / Ch.10 Unnecessary Inputs

注册就要填公司规模、职位、从哪里听说；地址可以从邮编推断却让用户手填；已经登录了还问姓名。

**修**：逐题问三遍：真的需要吗？现在需要吗？能不能推断或复用已有数据？只有三问都是「是」才保留。

## 🧠 别用自夸形容词代替信息  
`CN-01` · 建议 · wenan-de-jiben-xiuyang p.62 / 013 你以为你能骗倒谁？

- 「一流品质，值得信赖」「极致体验」「未来科技，颠覆想象」
- 卖点列表整列都是形容词，没有一个是数字、材料、时长或次数
- 「让每一个细节都值得被看见」——话很漂亮，但说不出功能是什么

**修**：把形容词换成可核对的事实：材料、尺寸、时长、次数、价格、对比基准。实在没有可说的，宁可不说。

## 🧠 界面文案先写成口语，别写成文件  
`CN-02` · 建议 · wenan-de-jiben-xiuyang p.295 / 081 做个好医生

- 「邮件发送失败，请检查收件人地址格式是否正确」
- 「您的操作已成功完成」
- 「未检测到可用网络连接」
- 用「请」开头、用「已」结尾，句式一律完整，一个口气词都没有

**修**：先问「这话我会怎么跟同事说」，照说的写。然后把「请检查」改成「看看」，「已完成」改成「好了」，「未检测到」改成「找不到」。

## 🧠 文案不许读者猜  
`CN-03` · 建议 · wenan-de-jiben-xiuyang p.316 / 087 “禁止吸烟”是好文案吗？

- 「有些承诺，我们不说，只做」
- 「答案，留给懂的人」
- 靠谐音、双关承载主要信息，去掉梗之后什么都不剩
- 按钮文字是「开启」而不是「免费试用 30 天」

**修**：把要传达的那件事直接写出来；梗可以留，但只能当装饰，不能当载体。

## 🧠 一句里少用几个「的」  
`CN-04` · 建议 · fanyi-nai-dadao p.78 / 025 论的的不休 §一

- 「这是一个可以让你在三十秒内完成设置的非常简单的方法」（三个「的」）
- 「为你准备的、来自团队的、经过验证的模板」
- 名词前面挂着一长串「……的」定语，主语要读完半行才出现

**修**：先做减法：删掉可有可无的「的」和整个定语。删不动的，把定语提成独立短句，或者干脆换个动词句。

## ⚙ 不拿「人们」当主语  
`CN-05` · 建议 · fanyi-nai-dadao p.69 / 023 中文的常态与变态 §二

- 「人们更愿意点开有图的帖子」
- 「这让人们相信……」
- 「人们常说……」

**修**：换「大家」，或换「你」，或把主语去掉直接说事。

## ⚙ 不用「作出」「存在着」这类空壳动词  
`CN-06` · 建议 · fanyi-nai-dadao p.50 / 017 从西而不化到西而化之

- 「对配置作出修改」→ 改配置
- 「存在着兼容性问题」→ 有兼容性问题
- 「进行登录操作」→ 登录
- 「予以删除」→ 删掉

**修**：把空壳动词删掉，把被它吃掉的那个名词还原成动词。

## 🧠 能省就省「你的」「我们的」  
`CN-07` · 建议 · fanyi-nai-dadao p.61 / 019 白而不化的白话文

- 「你的内容会在你保存之后自动同步到你的所有设备」
- 「我们为你准备了全新的你的工作台」
- 冒号前的说明里连着三个「你」

**修**：删。主语不写，读者默认就是自己；归属有歧义的地方才补。

## 🧠 文采不是好文案的判据  
`CN-08` · 建议 · wenan-de-jiben-xiuyang p.135 / 034 向脑白金学习

- 评审会上大家夸「这句写得好」，但没人能说清它想让人做什么
- 一句文案改完更顺口了，信息量却没变
- 用排比、对偶撑起来的句子，抽掉修辞后什么都不剩

**修**：回到两个问题：用户读完知道该做什么吗？他为什么要做？两个都答不上，再漂亮也重写。

## 🧠 不堆金句装态度  
`CN-09` · 建议 · wenan-de-jiben-xiuyang p.147 / 037 跟着感觉走

- 「所有的相遇，都是久别重逢」式句子（结构对仗、语义空转）
- 一句文案必须配上黑底白字竖排才能成立
- 金句和产品之间没有逻辑，只有气氛
- 同一批文案里每句都在抖机灵

**修**：先写清这句要让人知道什么、做什么，再决定要不要一句漂亮话收尾。漂亮话只能收尾，不能承载。

## 🧠 不用大词空话代替想清楚  
`CN-10` · 建议 · wenan-de-jiben-xiuyang p.298 / 082 有头脑的绅士

- 「赋能」「抓手」「闭环」「生态位」出现在用户能看到的文案里
- 「重新定义」「全新范式」「让 XX 更 XX」
- 成语和生僻词用得比正文还多
- 每个词单独看都认识，连起来说不清在讲什么

**修**：把每个大词换成一句「所以具体会发生什么」。换不出来，说明这个词不该在这儿。

## 🧠 改稿的合格线是减字不减义  
`CN-11` · 建议 · wenxin p.60 / 024 推敲

- 删完之后读者要多问一句才能办成事
- 为了凑字数压行而砍掉前提条件（「（限新用户）」被删）
- 把「30 天内可退」删成「可退」

**修**：删之前先列出这句必须传达的信息点，删之后逐条对。少一条就补回来，哪怕句子变长。

## 🧠 词按约定搭配，不按字面拼  
`CN-12` · 建议 · yufa-xiuci-jianghua p.61 / 词的配合

- 「帮助病状更快康复」（主语错位）
- 「我们提出了必胜的决心」（动词选错）
- 「拿起武装保卫家园」（近义词混用）
- 「禁止这种不良现象」（该说「行为」）

**修**：把搭配拆开重配：先问「这件事在中文里通常由哪个词带」，再换词。改不了就换句式，别硬配。

## 🧠 不生造词  
`CN-13` · 建议 · yufa-xiuci-jianghua p.80 / 生造词语

- 把「看」写成「进行查看」、「放」写成「进行放置」
- 四字格堆得像成语：极致流畅、智享未来、一键无忧
- 相邻两个词只取字面拼：「言欢谈笑」「荒功废业」

**修**：先退回原来的单音词或常用双音词。真要造，就造得明显（不装成语），并且全站只用一个说法。

## 🧠 一句话别嵌一串漂亮词  
`CN-14` · 建议 · yufa-xiuci-jianghua p.250 / 堆砌

- 一句里连用三个以上四字格：「匠心打造、丝滑流转、一目了然」
- 一句话里两个比喻，而且第二个解释第一个
- 形容词后面接着形容词，没有一个是能核对的事实
- 首屏一句 slogan，删掉它页面信息一点不少

**修**：留下能核对的那一个词，其余删。删完句子还成立，就说明那些词本来没在做事。要留文采，留一处，别整句铺满。

## 🧠 一句话只留一种读法  
`CN-15` · 建议 · yufa-xiuci-jianghua p.246 / 歧义

- 并列结构挂错层级：「支持导出和导入历史」——支持的是导出，还是「导入历史的用户」？
- 数量词没有明确的范围：「修改后需要重新登录所有设备」
- 代词前面有两个可能的先行词：「把文件移到收藏夹，它会被同步」
- 一句话里两个「的」，让修饰关系挂到错的地方

**修**：拆句，是最省事的办法。书里给的顺序是先别贪简练：为了避免含混，最好分开来说。拆不动就把并列项补齐成两组完整结构，让每组的头尾都看得见。

## 🧠 两面词要配两面句  
`CN-16` · 建议 · yufa-xiuci-jianghua p.235 / 逻辑

- 「能否 X，取决于 Y」，而 Y 只解释得了一种结果
- 「成功与否」后面接「只要努力」，等于把另一面漏掉
- 「是否开启通知」的下文只写了「开启后会怎样」，没写关闭后会怎样（这条同时踩 `HIG-07`）
- 「有无权限」出现在标题，正文只讲有权限的情况

**修**：两种选择就写两行：什么条件下会怎样，不满足时又会怎样。写不出两行，说明这个问句本身没问清。

## 🧠 一句只说一个主语  
`CN-17` · 建议 · yufa-xiuci-jianghua p.219 / 结构混乱

- 「文件可以预览，但不能编辑它」——前半说文件，后半在说你
- 「设置已保存，并且你可以在历史里找到」
- 「消息已发出，但没有收到回复」——发出的是你，没收到的是对方
- 一句里两个「被」或两个「把」，中间换了对象

**修**：拆成两句，或把第二句的主语补出来。拆句之后每个主语各自管一句，读者不用回头找人。

## 🧠 两个词说同一件事，删一个  
`CN-18` · 建议 · yufa-xiuci-jianghua p.267 / 烦冗

- 「发自内心的由衷感谢」
- 「免费赠送一次试用」
- 「提前预览未来七天的安排」——「未来」被说了两遍
- 「再次重复一遍」

**修**：删掉其中一个：留下信息量更大的那个，或者换一个真正说第二件事的词。判据和 `CN-11` 一致：删掉之后意思没少，就说明那个词本来没在做事。

## 🧠 短不是目的，说清才是  
`CN-19` · 建议 · yufa-xiuci-jianghua p.271 / 苟简

- 「已更新」——更新的是哪一项
- 「不可用」——为什么，以及什么时候可用
- 「稍后重试」——稍后是多久，重试还是不是同一个错
- 两句并成一句，第二句的主语和条件被吃掉

**修**：把省掉的成分补回来：谁、什么、什么时候、为什么。补完再删一遍不承担信息的词——这两步方向相反，别混成一步。

## 🧠 搜索按钮写明检索范围  
`FDP-18` · 建议 · form-design-patterns p.271 / Form Design Patterns

全站只有一个「搜索」按钮，用户在里面搜订单号、搜帮助文档，都得到空结果；搜索框的占位符与按钮文案互相矛盾。

**修**：按钮或标签写明范围（搜索商品 / 搜索文档 / 搜索订单）；如果确实全站可搜，就别加限定词，但要在结果页说明覆盖范围。

## 🧠 破折号补正文，括号作注释  
`GBP-11` · 建议 · gb-t-15834-2011 p.23 / 附录 B 易混标点比较（破折号与括号）

- 关键限制写在括号里：「上传（最大 5 MB）」后面再没有别的提示，用户仍会传 20 MB 的文件
- 用破折号塞了三行长注释，正文被插入语切断
- 提示里用括号装转折：「已保存（其实只存了草稿）」，语气已经变了
- 同一条提示里括号与破折号混用，读者分不清哪段可跳

**修**：问一句「这段跳过会不会误解」：会 → 破折号（或直接写进正文）；不会 → 括号。限制条件宁可直接写成正文，别塞进括号。

## 🧠 写用户要做什么，不写机构管它叫什么  
`GDS-02` · 建议 · gds-style-guide A–Z / F / fine

页面标题写「不符合规定的后果」，正文写「将启动行政执法程序」；用户读完不知道下一步是交钱、扣分还是上法庭。或者反过来，正文通篇是机构名目，用户动作被塞进最后一句括号里。

**修**：把句子改成「你会……／你需要……」：写「你会在驾照上扣 3 分」「你需要上法庭」；确需出现官方名时，先写用户动作，再把官方名放在括号里，并确认有搜索数据支持。

## 🧠 法律内容也用平实语言  
`GDS-03` · 建议 · gds-style-guide A–Z / L / Legal content

条款页整段被动语态、多层嵌套从句、「兹」「依据……之规定」；用户在页面上找不到「我要做什么、什么时候做」。一段话里三个「前述」「该等」，指代对象要回读两遍才确定。

**修**：保留条款结构（条、款、项、生效日期），把解释句改成主谓宾短句，一条只讲一件事；「依据 X 之规定，Y 应于 Z 前完成」改成「你必须在 Z 前完成 Y（依据 X）」。期限、金额照抄，不改数。

## 🧠 术语不是行话  
`GDS-06` · 建议 · gds-style-guide A–Z / T / technical terms

面向专业读者的页面把「摊销」「久期」全换成「分摊费用」「还款时间」，句子变长且失真；或者反过来，术语首次出现不做任何解释，默认全站读者都懂。

**修**：保留术语，在首次出现处加一句平实解释（可放括号），后文直接用术语。判断标准是读者是否属于该领域，不是词看起来难不难；面向公众的服务说明另按平实语言处理（GDS-01）。

## 🧠 标签要写明是分类  
`GDS-09` · 建议 · gds-style-guide A–Z / S / Security classifications

卡片上只有「Official」「Secret」一个词当徽标，读者以为是「官方发布」「秘密」的普通形容；同屏还有「Official partner」这种无关用法，两个词长得一样却指两件事。

**修**：给标签加分类谓语：「密级：Official」「被标为 Official 的信息」；或在标签旁补一句「这是政府信息安全等级，不是发布方身份」。分类词单独出现时，加一个类别名（密级／状态／等级）比加解释更省地方。

## 🧠 错误信息复用问题里的词  
`GOVUK-01` · 建议 · govuk-design-system Error message / How it works / Match up error messages to labels

标签写「每周工作多少小时？」，错误写「此字段为必填项」；标签写「地址第一行」，错误写「输入无效」；同一个错误在汇总里换个说法再说一遍。

**修**：把标签里的关键词搬进错误句：「请输入每周工作多少小时」「请输入地址第一行，通常写楼号和街道」；错误开头用命令式动词（输入／选择／填写）；汇总与字段旁用同一句话，不要各写一版。

## 🧠 按钮文字要预告后果  
`GOVUK-02` · 建议 · govuk-design-system Button / How it works

表单底部只有一个「提交」；下一步按钮叫「确定」「OK」；流程走完按钮写「完成」，但数据其实没保存。

**修**：把按钮文字换成「动词＋对象（＋后果）」：保存并继续／不保存，直接继续／提交申请／删除这条记录；同一流程内保持同一套动词，不要这一页「下一步」下一页「继续」。

## 🧠 一种错，一句话  
`GOVUK-03` · 建议 · govuk-design-system Error message / Be specific

所有校验失败都弹「输入有误，请检查后重试」；空值和格式错共用一条；一次提交有三个字段出错，返回三条一模一样的提示。

**修**：按状态各写一条：空「请输入手机号」；过长「收货地址第一行不能超过 40 个字符」；过短「姓名至少 2 个字符」；含不允许的字符「城市名不能包含 è 和 £」。写不出具体原因的，先改校验逻辑，别写万能提示。

## ⚙ 别把内部术语甩给用户  
`GOVUK-04` · 建议 · govuk-design-system Error message / Be clear and concise

「表单提交异常（ERR_403）」「非法参数」「请求被禁止」「validation failed」，或者把英文报错直接抛出来：「Unauthorized」。

**修**：把内部词翻成用户视角：「登录已过期，请重新登录」而不是「401 Unauthorized」；错误码只放进给客服或日志的角落，不进主文案；删掉「非法」「禁止」「无效」这类带指责的技术词。

## ⚙ 标签短、直接、不加冒号  
`GOVUK-05` · 建议 · govuk-design-system Text input / How it works

「请输入您的手机号码：」「姓名（必填）：」「1. 邮箱地址：」；或者标签上写「信息」，下面再补一行「请填写您的信息」。

**修**：去掉标签末尾的冒号和「请输入」；标签写成用户脑子里的那个问题（手机号／收货地址）；一页只问一件事时，让标签直接当页面标题，别再写一个重复的 h1。

## 🧠 按钮和链接写动词，不写气氛  
`HIG-01` · 建议 · apple-hig Writing / Best practices / Be action oriented

主按钮写「立即体验」「开始你的旅程」「一键开启」；链接写「点这里」「了解更多」；同一个动作在流程里换三种叫法（下一步／继续／确认）。

**修**：把每个可点文字改写成「动词＋对象」：保存／保存并继续／删除这条记录；删掉修饰词和感叹号；一个流程内统一用同一批动词，不换同义词。

## 🧠 先说最重要的，一屏一件事  
`HIG-02` · 建议 · apple-hig Writing / Best practices / Consider each screen’s purpose

详情页开头先来一段「关于我们」；表单页既能改手机号又能改地址还能退订；成功或失败压在第三段，第一屏全是背景介绍。

**修**：把这一屏要说的那一句写在第一行（结论、状态、下一步），其余按重要性往后排；发现一屏挂着两个不相关的任务，就拆页，让每一页只回答一件事。

## 🧠 删到删不动为止  
`HIG-03` · 建议 · apple-hig Writing / Getting started / Be clear

「为了给您提供更好的服务体验，我们将于近期对系统进行升级维护，届时可能会对您的使用造成一定影响」——一句话的事拖成三行；按钮文字带句号，提示里塞两个感叹号。

**修**：按顺序删：先删修饰语（非常／十分／一定的／相关的），再删客套（感谢您的支持／敬请谅解），最后把长句拆成两句；删完读出声，读不顺就再改一遍。

## 🧠 错误信息要给一条出路  
`HIG-04` · 建议 · apple-hig Writing / Best practices / Write clear error messages

「输入有误」「操作失败，请重试」「密码太短」；配上「哎呀！」「出错了呢～」；错误只说哪里不对，不说改成什么。

**修**：给每条错误补一个可执行的下一步：「请输入完整的手机号」「请选择开始日期，不能晚于今天」；删掉感叹词、抱歉和责备（你忘了／非法）；把错误放在对应字段旁边，而不是页面顶部。

## 🧠 别用「我们」扛事  
`HIG-05` · 建议 · apple-hig Writing / Best practices / Use possessive pronouns sparingly

错误条写「我们遇到了一个问题」；标题写「我的账户」「我的订单」；空状态写「你还没有添加任何内容哦」；同一条文案里「你」和「您」来回换。

**修**：删掉主语：「无法加载内容」而不是「我们无法加载内容」；标题用名词本身（收藏／订单），不挂「我的」；确实要区分归属时才留所有格，且全站人称统一（要么「你」要么「您」）。

## 🧠 空白页必须给下一步  
`HIG-06` · 建议 · apple-hig Writing / Best practices / Provide clear next steps on any blank screens

列表页只有一行「暂无数据」；搜索无结果只写「没有找到相关内容」，不给清空筛选或换关键词的入口；空收藏夹里没有任何按钮。

**修**：空状态写三件事：为什么空（还没有保存的方案／没有匹配的结果）、下一步做什么、一个按钮（「新建方案」「清空筛选条件」）；别在空态里放「你的积分 3 天后过期」这类会随状态变化的信息。

## 🧠 开关的解释只写打开后会怎样  
`HIG-07` · 建议 · apple-hig Writing / Best practices / Keep settings labels clear and simple

「开启后，计时器会在你洗手时启动。关闭后，计时器不会启动。」；「降低动效（默认关闭）：开启后动画会减少」这种绕口令；要改设置得看一段「点击右上角头像，再点设置……」的说明。

**修**：标签写它实际做什么（洗手计时／自动播放视频），解释只留一句「开启后会在你洗手时开始计时」；把「关闭后……」整句删掉；要指路就给直达按钮或链接。

## 🧠 导航标签最讲一致  
`IA4-10` · 建议 · information-architecture p.169 / Ch.7 Labeling Systems

同一入口在不同页面叫「设置 / 设定 / 偏好」；「我的账户」与「账号管理」并存；面包屑与导航用不同词指同一层。

**修**：把导航标签纳入受控词表：一处定义、全站引用；改动要全局替换，不允许同一时期并存两种写法。

## 🧠 同类标签的具体度要齐平  
`IA4-11` · 建议 · information-architecture p.178 / Ch.7 Labeling Systems

同一列导航里「首页 / 解决方案 / 发票模板 PDF 下载」并列；分类层级忽粗忽细；有的项是名词，有的是整句。

**修**：先定这一层的粒度（「都到功能级」或「都到业务线级」），再把不合格的项上提或下沉一层；跨层级的项不要放在同一列表里。

## 🧠 术语迥异的受众要多套标签  
`IA4-12` · 建议 · information-architecture p.178 / Ch.7 Labeling Systems

同一功能对医生叫「病历」、对患者叫「我的记录」，却合成一个「健康资料」；两套受众都在猜。

**修**：按受众分组呈现，各用各的词表；后台映射到同一概念 ID，而不是在前台折中命名。

## 🧠 同义词环可默认生效，精确优先  
`IA4-20` · 建议 · information-architecture p.297 / Ch.10 Faceted Classification

搜「手机」时「电话」「移动端」的结果混在顶部；用户要找的是自己那个词，却先看到一堆同义扩展。

**修**：检索侧做同义词扩展，展示侧分组或分段：精确命中在前，扩展命中在后并标注「相关词」。

## 🧠 词表的核心是同义词管理  
`IA4-21` · 建议 · information-architecture p.304 / Ch.10 Faceted Classification

「注销 / 取消 / 退订 / 关闭账户」各成一类；搜索任一说法都只命中一部分；标签系统里有近义标签并存。

**修**：建立「首选词 + 同义词/变体」映射表；检索与标签都走这张表；新增说法先进表，不允许在界面里直接长出新词。

## 🧠 字段下的帮助文本写「这会怎么用」  
`M3-14` · 建议 · material3 Text field / Usage > Supporting text

标签「邮箱」，帮助文本「请输入邮箱」；标签「手机号」，帮助文本「手机号」；帮助文本和错误信息同时出现两行，一灰一红，用户不知道该读哪条；帮助文本写的是免责声明或法律条款。

**修**：把帮助文本改成标签答不了的那一句：格式示例、用途、后果、隐私范围。校验失败时用错误文本替换这一段，不要另起一行；错误文本说清怎么改，别只说「格式错误」。字段没有要补充的就留空，不要为了排版凑一行。

## 🧠 表面像对话，不等于对话式  
`VOICE-01` · 建议 · conversational-design p.9 / Ch.1 The Human Interface

页面上有一个聊天入口，点进去仍要填五个字段、再点三层菜单；或者助手回了一句「好的！」然后把人丢回上一页。对话的壳在，路径没变短。

**修**：把聊天入口后面的路径按目标节点数一遍：能一句话完成的，不要再让用户选三层。做不到的对话，把入口收起来，不要先摆一个输入框。

## 🧠 分界在能否回应情境  
`VOICE-02` · 建议 · conversational-design p.39 / Ch.2 Principles of Conversational Design

注册页问「您母亲的娘家姓」；错误页对所有失败情形都说「出错了」；用户在第 3 步改了条件，第 4 步的报价仍按旧条件算。

**修**：为每个可见状态写一句「它比通用版多知道什么」：把「出错了」换成带具体原因的句子；把不同入口进来的人分流到不同措辞。

## 🧠 先问聊天是否真的更省事  
`VOICE-03` · 建议 · conversational-design p.82 / Ch.3 The Principles in Practice

一个三步能选完的套餐被做成一问一答的聊天流，用户要打字描述需求，还要猜助手能听懂什么；同一个任务在网页上两次点击完成，在聊天里要八轮。

**修**：点击能在三步内完成的任务不要上聊天。真要上，先写出「不打字也能完成」的退路，并把它放在显眼处。

## 🧠 界面不是用户的同辈  
`VOICE-04` · 建议 · conversational-design p.90 / Ch.4 The Power of Personality

提交按钮写「冲鸭」；错误提示写「哎，这波没成」；系统自称「小编」，和用户称兄道弟；客服腔和用户腔混在同一屏。

**修**：保留用户的词汇，去掉同辈口吻：把自称改回角色名（系统 / 银行 / 编辑部），把称兄道弟的句子改成直陈句。

## 🧠 只在第一次好笑的俏皮话  
`VOICE-06` · 建议 · conversational-design p.71 / Ch.3 The Principles in Practice

每天要看的空列表写「这里空空如也，像我的钱包」；每次登录都弹同一个谐音梗；同一个按钮每次点击换一句抖机灵。

**修**：把文案按「用户一天见几次」分两栏：一次性的（欢迎页、完成页）留俏皮；重复的（列表空态、加载中、错误）改成直白句。

## 🧠 语气看三样：界面、用户、场景  
`VOICE-07` · 建议 · writing-is-designing p.161 / Ch.7 Tone: Meeting People Where They Are

语气规范只写「友好、专业、有温度」三个形容词；同一句道歉既用在密码输错，也用在用户亲人去世之后。

**修**：给每个高危消息补三行：此刻界面的目标、用户可能的状态、触发它之前刚发生了什么。三行写不出，就先别定形容词。

## 🧠 找角色的真人对应物  
`VOICE-08` · 建议 · conversational-design p.94 / Ch.4 The Power of Personality

语气文档写着「像一个懂行的朋友」；各个页面各写各的，因为没有共同的现实参照；换一个作者就换一种腔调。

**修**：先写下产品在用户生活里的角色，再写一个现实职业名。把这个职业的说话方式转成三条具体规则：用不用行话、句子多长、主不主动给建议。

## 🧠 声音稳定，语气可变  
`VOICE-09` · 建议 · strategic-writing-for-ux p.33 / Ch.2 Voice: They Recognize You

同一个产品里，设置页像公文、营销页像段子手，读不出是同一个人在说话；或者为了「统一」，连报错也用卖货腔。

**修**：先写一页「不变的东西」（用词、称呼、句子长短、标点习惯），再写一栏「可以变的东西」（正式度、热度）。变的那栏只许在不变量之内浮动。

## 🧠 conversational 不是一种口音  
`VOICE-10` · 建议 · strategic-writing-for-ux p.51 / Ch.3 Conversation for Content-First Design

团队把「对话式」执行成「每句都加语气词」；或者反过来，认为严肃产品（报税、医疗）不能对话式，于是写成公文。

**修**：把「对话式」从风格词表里删掉，换成两条可检验的要求：用户知道现在轮到谁说话；每句话都在回应他的上一步。

## 🧠 说得顺，不等于读得顺  
`VOICE-11` · 建议 · strategic-writing-for-ux p.56 / Ch.3 Conversation for Content-First Design

按钮或提示照抄口述稿：「那个，你要是不介意的话，可以先把这个选一下」；一句话里出现三个「那个」；指代在两句之前，读者要回头找。

**修**：把口语稿念一遍再落字：删掉填充词，把插入语挪成第二句，把指代换成名词。

## 🧠 清晰 > 简洁 > 人情味  
`VOICE-13` · 建议 · writing-is-designing p.138 / Ch.6 Voice: Discovering and Developing Identity

为了俏皮把按钮写成双关，用户要猜；为了「有人味」保留一句寒暄，把关键约束挤进折叠区；句子读两遍才懂，但读起来很亲切。

**修**：改稿时按顺序问三遍：读得懂吗？还能删吗？像人吗？前两问答不上，就不要往第三问上加。

## 🧠 褒贬词别用反  
`YW-01` · 建议 · yaowen-jiaozi-2012 PDF p.404 / 2012-07 第 7-16 页 / 一针见血

- 「这次失败堪称典范」
- 「您的请求已被婉拒」——婉拒自带客气，实际是拒绝
- 把故障说成「小插曲」「小惊喜」
- 褒义词（典范、卓越、完善）用在错误、缺陷、失败上

**修**：先定这个事件的性质：好、坏、还是中性。再挑同性质的词。要软化，用说明替代形容：「这次没成功，原因是网络中断」。

## 🧠 类别排序服从论证目标  
`BDV-01` · 建议 · better-data-visualizations p.84 / Part II Chart Types

所有类别图一律按数值降序，要强调的那一类被夹在中间，读图的人得先自己找到它。多见于「Top N」模板直接套到每一个数据集上。

**修**：先写一句这张图要论证什么，再把对应的那一类移到轴的最上端或最下端。没有明确论证重点时，仍用数值排序（那是读者自己找最大最小最省力的顺序）。

## 🧠 零基线是稳妥默许，不是已证实的定律  
`BDV-02` · 建议 · better-data-visualizations p.85 / Part II Chart Types

两种相反做法都声称有依据：一律截断到有数据的区间，或连 1% 的差异也从零画、看不出任何差别。争论时双方都能说「书里这么讲」。

**修**：按「要让读者比较什么」定：要严格可比（对外发布、同一批图横向对照）就从零；要看清同类内部细微差异时截断，**在轴上标出断口范围**，并在标题或注释写明「轴自 40 起」。不要用未标注的截断。

## 🧠 标签太长就转整张图  
`BDV-04` · 建议 · better-data-visualizations p.94 / Part II 图表类型

横轴标签斜 45°；标签被缩写成 `Jan`、`Feb`；词被截断成「用户转化…」。

**修**：类别名较长时直接用横向条形图：类别在纵轴、长度在横轴，标签自然水平。

## 🧠 点少或时间离散就用条形  
`BDV-05` · 建议 · better-data-visualizations p.102 / Part II 图表类型

五个年度数据画成折线，读者以为中间有观测；季度对比用折线，线穿过两个季度之间的空白。

**修**：点位少（约十个以内）或区间离散时用条形；只有在观测密集、且变化连续时才用折线。

## 🧠 类别多用点图省墨  
`BDV-08` · 建议 · better-data-visualizations p.112 / Part II 图表类型

二十个类别的条形图挤成一片；条宽比留白还大；读者找不到组与组之间的分界。

**修**：改用点图：每个类别一个点，必要时按组连线；类别的排序保持稳定（见 `BDV-01`）。

## 🧠 热图色阶按比较目的选  
`BDV-10` · 建议 · better-data-visualizations p.128 / Part II 图表类型

同一张热图里，深色既代表「某列里偏高」又代表「全表最高」；读者问「哪个地区整体最好」却只能看出列内相对值。

**修**：先写下读者要问的问题，再选色阶：全局问题用统一色阶并在图例里标边界值；列内问题用逐列色阶，且在图注里明说「颜色只在列内可比」。

## 🧠 差距是重点就画差值线  
`BDV-12` · 建议 · better-data-visualizations p.155 / Part II 图表类型

两条几乎平行的线被读成「差不多」；读者要拿尺子比划；图上没有任何差值标注。

**修**：把差距单独画成一列：差值折线（零基线）、差值柱，或在关键点上标注差值数值；原图仍保留两条线用来交代走势。

## 🧠 双轴的一条合法例外  
`BDV-14` · 建议 · better-data-visualizations p.164 / Part II 图表类型

左轴「温度℃」右轴「温度℉」，两条曲线完全重合——这是合法用法；左轴「销量」右轴「满意度」，两条曲线交叉——这是被禁止的那种。

**修**：先问「两条轴之间是否有确定换算关系」：有（单位换算）→ 可以共用，并在图注写明换算式；没有（两个不同变量）→ 改成分面小图、指数化或双图。

## 🧠 切片凑成四分之一才用饼图  
`BDV-22` · 建议 · better-data-visualizations p.309 / Part III 设计与重设计

饼图里一片 37%；读者要靠标注才知道占比；两片 33% 与 35% 看不出差别。

**修**：占比接近 25/50/75 时用饼图并标注；否则改用条形（长度编码），或直接写数字。

## 👁 灰底加一个强调色  
`DATA-05` · 建议 · storytelling-with-data p.133 / Ch.4 Focus Your Audience's Attention

一张图里有五六个高饱和色，每根条一个颜色；或者彩色底纹上再加彩色强调，第一眼看不出该看哪。把强调色删掉，图的意思完全不变——说明颜色没在指路。

**修**：把非强调元素（轴、网格、次要系列、注释）统一压到同一套灰阶上；只留一个强调色，只涂在那一个要受众先看的数据上。强调色选对红绿色盲友好的色相，作者常用蓝（p.133）。

## 👁 网格线能去就去  
`DATA-07` · 建议 · storytelling-with-data p.109 / Ch.3 Clutter Is Your Enemy!

深灰网格线比数据线还显眼，折线像画在格子纸上；或者横向、纵向两组网格同时开，图表被切成一格一格。

**修**：先整个关掉网格线（多数图表库默认是开的）；确实需要读数辅助时，只保留值轴方向的网格，颜色用浅灰，线宽比数据线细一档。

## 👁 直接标注替代图例  
`DATA-09` · 建议 · storytelling-with-data p.169 / Ch.6 Dissecting Model Visuals

图例在右上角，六条线颜色相近，读者要用手指顺着颜色找线；或者图例只写「系列 1…系列 6」。

**修**：把系列名放到线的末端或起点旁边，颜色与线一致；线太密时只给强调的那条加标签。标签放不下就先减少系列，而不是把图例做小。

## 🧠 标题位写结论  
`DATA-10` · 建议 · storytelling-with-data p.157 / Ch.5 Think Like a Designer

标题写「各渠道转化率」「第三季度销售」；读完图不知道作者想说什么，要自己总结。多页报告只读标题串不出故事。

**修**：把标题改写成完整句子，主语是结论（例如「移动端结算失败拉低了整体转化率」），而不是指标名。标题放不下就压缩，不要把结论挪到脚注。同一页的图、注释、正文都要支持这句话。

## 🧠 多量纲用表格  
`DATA-12` · 建议 · storytelling-with-data p.56 / Ch.2 Choosing an Effective Visual

一张折线图里塞了收入、人数、满意度三种量纲，纵轴不知道该标哪个；或者受众是十几个部门、每个部门只想看自己那行，却被塞进一张聚合图。

**修**：多量纲、多受众、需要精确查数时改用表格：行是对象，列是度量，每列标单位。表格设计退到背景——边框做浅灰或去掉，数据本身最突出（p.57）。只讲一个结论时再换回图。

## 👁 一次只强调一条线  
`DATA-15` · 建议 · storytelling-with-data p.245 / Ch.9 Case Studies

一张图里十二条线全部彩色的「意大利面图」，没有一条被单独拎出来；或者同时高亮三条线，读者不知道先看哪条。

**修**：一次只给一条线上色并加粗，其余压成浅灰；在强调的那条线端点加数据标记和数值。要讲好几条时按顺序逐次切换（现场讲解配合动画），每次只留一条亮的。强调旁边要有文字或旁白说明为什么强调它（p.246）。

## 👁 去掉图表边框与底纹  
`DATA-16` · 建议 · storytelling-with-data p.94 / Ch.3 Clutter Is Your Enemy!

图表外面一圈深色矩形边框，绘图区有浅灰或蓝底填充；边框与底纹把图切成内外两层，数据线反而在中间显得弱。

**修**：关掉绘图区边框（`grid.borderWidth: 0`）与背景填充（`grid.backgroundColor: transparent`），让图表和页面同色；需要区分区块时，用留白而不是加框。表格同理：边框做浅灰或去掉（p.57）。

## 🧠 正负用蓝与橙  
`DATA-20` · 建议 · storytelling-with-data p.137 / 正负用蓝与橙

涨跌数字一红一绿；正负柱只靠同色相的深浅区分，读者要靠猜判断方向；图例里的正负两项与语义色无关。

**修**：定义两个语义色变量 positive / negative，正向取蓝、负向取橙（例如 #2E75B6 与 #ED7D31，应用值，非原书）；涨跌、盈亏、增减的图都引用它们，不再出现红绿。

## 🧠 品牌色只留一两个当线索  
`DATA-21` · 建议 · storytelling-with-data p.140 / 品牌色只留一两个当线索

每个系列都用品牌色；标题、坐标轴、图例、背景填色全是品牌色系；一眼看过去找不到落点。

**修**：从品牌色里挑一两个当强调色（应用值，非原书），只给结论数据或关键标注；其余系列改用同色相不同明度的灰，或直接用黑与深灰。

## 🧠 高亮别超过一成  
`DATA-22` · 建议 · storytelling-with-data p.145 / 高亮别超过一成

页面上大半数据点带底色或发光；每条结论都加粗变色；图例本身是彩色块，比数据还抢眼。

**修**：圈出真正要读者先看的那一处，只给它高亮，其余回到常态样式；用高亮面积占整幅的比例自查，超过约 10% 就删到只剩一处。

## 🧠 换暗底要重算强调色  
`DATA-23` · 建议 · storytelling-with-data p.225 / 换暗底要重算强调色

深色主题里强调色仍是白底那支深蓝，与背景糊在一起；同一张图切到暗色后重点消失；浅灰文字反而比重点数据更亮。

**修**：把强调色拆成 light / dark 两组值，按底色切换；暗底上取同色相更浅的一档，改完重新检查它与背景的明度差是否仍然最大。

## 🧠 标签用它所描述数据的颜色  
`DATA-24` · 建议 · storytelling-with-data p.113 / 标签用它所描述数据的颜色

所有标签都是同一种深灰，读者靠位置猜它属于哪条线；折线末端标签与线色不一致；图例重复列出标签已经写明的名称。

**修**：把标签颜色绑定到对应的系列色变量，换系列色时自动跟随；多系列时每个标签只取自己那条数据的颜色，不另设一套标签色。

## 👁 图标题用深灰，纯黑留给强调  
`DATA-25` · 建议 · storytelling-with-data p.169

每个图标题都用纯黑加粗，和坐标轴、数据标签抢注意力；图里真正该跳出的那一点反而没有颜色可用。

**修**：把图标题的色值从纯黑改成深灰（应用值，非原书），纯黑只留给标题之外唯一要强调的元素。

## 👁 缺口用空心描边块  
`DATA-27` · 建议 · storytelling-with-data p.175

未满足的需求和已满足部分都用实心填充，只换颜色；读者看到两块实心面积，读不出「缺」。

**修**：把缺口段从实心填充改成透明填充加描边，保留外轮廓、内部不填色；同一张图里不要让空心另有「无数据」的含义。

## 👁 表格用单色饱和度编码大小  
`DATA-28` · 建议 · storytelling-with-data p.58

金额或百分比整列都是同样的黑字，读者要从上到下逐个读数字才能找出最大项。

**修**：给该列单元格加同一色相的底色，按数值映射饱和度（浅到深），并在表头配 LOW–HIGH 色标；不要换成彩虹色相。

## 🧠 强调一个点会压掉其他点  
`DATA-29` · 建议 · storytelling-with-data p.128

探索用的仪表盘每张图都默认高亮一个红点，看每张图都先被那个点拽走，比较不了整张分布。

**修**：探索视图里去掉高亮，所有点用同一中性色；只在对外讲述的那一版里保留一处高亮。

## 👁 底色用灰，黑留给最该跳出的  
`DATA-30` · 建议 · storytelling-with-data p.133

整页底色铺成纯黑，强调色再亮也像普通元素，读者找不到该先看哪一块。

**修**：把页面或图表底色从纯黑改成中灰，黑色只留给标题或那一处要跳出的元素。

## 👁 视口框不必红，只需一眼可见  
`DI-04` · 建议 · designing-interfaces p.325

视口框用细红虚线压在同样偏红的底图上，缩略后找不到框；或框色与底图明度接近，灰度一看就消失。

**修**：把视口框从固定红色改成与底图明度、色相对比足够高的描边，并加粗到缩小后仍能看见。

## 👁 刷选的点在各视图里长得一样  
`DI-05` · 建议 · designing-interfaces p.341

刷选后散点图里是橙色大点，切到柱状图却变成蓝色描边；读者无法确认两边是不是同一批数据。

**修**：为「选中」只定义一套视觉 token（颜色、尺寸、描边），散点、柱状、表格共用；不要每个视图各写一套高亮样式。

## 👁 有序数值用两端点色过渡  
`DI-06` · 建议 · designing-interfaces p.366

每个数值配一个离散色相：1 红、2 橙、3 黄……10 紫，读者读不出 6 和 7 谁大；或者色阶断成几档，中间值没有对应颜色。

**修**：把离散色相换成两端点之间的连续色阶，按数值映射；图例画出色阶与数值的对应，别让读者自己猜。

## 🧠 墨水要用来显示数据  
`VDQI-08` · 建议 · the-visual-display-of-quantitative-information p.88 / Ch.4 Data-Ink and Graphical Redesign

把数据去掉，图还剩下大半——大块填充、粗边框、渐变背景、装饰性阴影；数据线很细，网格和标签很重；鼠标移到数据上时，唯一变化的只有 tooltip。

**修**：先按下「数据」那一层：柱子、线、点用明确的粗细与对比；其余元素降级到灰阶、细线或直接删掉。改完问一句：把这些非数据元素全部去掉，图的结论是否还读得出来？读得出就删。

## 👁 用白色网格线代替刻度  
`VDQI-10` · 建议 · the-visual-display-of-quantitative-information p.122 / Ch.6 Data-Ink Maximization

柱状图只有轴边几道刻线，网格被删干净后读数全靠目测；或者反过来，深灰网格压在柱子上，数据被切成碎片。

**修**：把网格线画在数据层之上、用背景色（通常是白）描：柱子上开着等距白缝，缝的位置就是刻度。深色主题下用背景色而不是 `white`，否则白线会跳出来。

## 👁 框线只到数据的实测边界  
`VDQI-11` · 建议 · the-visual-display-of-quantitative-information p.125 / Ch.6 Data-Ink Maximization

纵轴从 0 到 100，数据只到 87，框线仍画到 100，顶部空着一截；横轴按整年取整，最后一个观测只到 10 月；框线四个角与刻度强绑定，数据永远进不了框角。

**修**：把轴域设成数据的 min/max（`domain: [min(data), max(data)]`——应用值，非原书），框线跟着轴域走；刻度仍可以按整数标注，但要标在数据范围内的整数上。

## 👁 轴端直接标数据极值  
`VDQI-12` · 建议 · the-visual-display-of-quantitative-information p.143 / Ch.7 Multifunctioning Graphical Elements

轴上是 0 / 25 / 50 / 75 / 100 这类圆整数，数据却在 12–87 之间，框线两头各空一截；另外还画了 4–5 道刻线，标着同样的数。

**修**：不用整数轴域，直接用 `min`/`max` 的实测值当轴端标签，把这两处数字标在框的端点；中间的整数刻度按需保留 1–2 道。刻度数字不重复标第二遍。

## 👁 边距里的数字可以替掉框线  
`VDQI-13` · 建议 · the-visual-display-of-quantitative-information p.146 / Ch.7 Multifunctioning Graphical Elements

图上有框、有刻度、旁边还有一张数值标签；同一组数在轴标签与数据标签里各出现一次；框线只是为了「看起来是个图」。

**修**：把要标的值写在该点的正上/正下方（或对角线外），删掉轴与框；数值位置靠自身字号与间距对准数据点。数值多到写不下时，回到框线加少量刻度。

## 👁 线纹填充换成灰阶网点  
`VDQI-15` · 建议 · the-visual-display-of-quantitative-information p.106 / Ch.5 Chartjunk

区域图用 `url(#diag-lines)` 之类的 SVG pattern 填充；图案在 1x 下还行，Retina 或缩放后出现条纹抖动；两三组斜线方向不同，交界处出现莫尔纹。

**修**：把斜线 pattern 换成同色系不同明度的实色或密集网点；需要区分 3 组以上时，用灰阶阶梯而不是更多方向的线纹。SVG 里的 `<pattern>` 优先给点阵，别给交叉线。

## 🧠 数据密度就是条目数除以面积  
`VDQI-17` · 建议 · the-visual-display-of-quantitative-information p.155 / Ch.8 Data Density and Small Multiples

一张卡片里一个巨大的数字配一句解释，占满屏幕；折线图每周只有 4 个点却铺满 1200px 宽；散点图的点大到只能放下 20 个。

**修**：先算再调：条目数 ÷ 面积（px 或 cm² 都行，统一即可）。同一张图缩到一半还读得清，说明密度可以更高——把它缩下来，把空出来的位置给别的数据。

## 🧠 图可以缩到一半还读得清  
`VDQI-20` · 建议 · the-visual-display-of-quantitative-information p.162 / Ch.8 Data Density and Small Multiples

仪表盘里每张图都占满一屏；同一份数据在手机与桌面用同样大小；把图缩到 70% 依然能读出趋势，但没人试过。

**修**：按 50% 面积（线性尺寸约 70%）缩一版，和原图并排看：趋势、极值、排序仍读得出来，就采用小的。缩到读不清再回退一档，别一上来就放大。

## 🧠 图宜横长，不宜竖高  
`VDQI-21` · 建议 · the-visual-display-of-quantitative-information p.179 / Ch.9 Aesthetics and Technique

图表容器是竖高的（高 > 宽），时间轴在窄边；手机端把横向图压成竖版；每张图都占满整列宽度，高度却随内容拉到 800px。

**修**：容器取宽高比 ≥ 1.3（应用值，非原书）；窄屏放不下时优先压缩高度、保持横向，或用横向滚动，而不是把图竖过来。

## 🧠 没有别的依据，就宽出五成  
`VDQI-22` · 建议 · the-visual-display-of-quantitative-information p.183 / Ch.9 Aesthetics and Technique

图表容器是正方形或竖高的，没有任何数据上的理由；同一产品里每张图的宽高比都不一样，因为都是随容器拉伸。

**修**：默认 `aspect-ratio: 3 / 2`（宽比高多 50%）；数据本身有明显形状（长序列、短分类）时按数据改，并把理由写在注释里。

## 🧠 小而杂的标注数据先进表格  
`VDQI-23` · 建议 · the-visual-display-of-quantitative-information p.30 / Ch.1 Graphical Excellence

三行数据做成三根柱子，柱顶还各写一个数字；每个条目都配了长标签与单位，图里塞不下；数据之间没有趋势或比例关系可看。

**修**：先问「有没有要比较的量」：没有就做表。表格里数字右对齐、单位进表头、按数值排序；条目超过十几行再考虑图（见 `VDQI-17`）。

## 🧠 表达量级，灰阶比彩色稳  
`VDQI-24` · 建议 · the-visual-display-of-quantitative-information p.148 / Ch.7 Multifunctioning Graphical Elements

热图用彩虹色阶，同一量级在两端分成两种颜色；地图按数值上五六个色相；分类用的品牌色被拿去连续编码。

**修**：连续量用单色阶（同一色相、明度递进）；要强调某一档，把那一档提亮或加深，其余压灰。分类（无序、有限几类）才用色相区分。

## 🧠 只有图能在一小块地方装下这么多数字  
`VDQI-25` · 建议 · the-visual-display-of-quantitative-information p.13 / Ch.1 Graphical Excellence

把本可以画成图的数据摊成三十行表格；或者反过来，一屏只画 5 个点的图，其余全是留白；用户要在一堆数字里找趋势。

**修**：先看数据量：几十个以上、且要看趋势/分布/异常时画图；几个、且要精确读数时用表（见 `VDQI-23`）。图里把可读的观测数做满，别用大留白把数据稀释掉（见 `VDQI-17`）。

## 👁 静止态不占最高那两档  
`M3-10` · 建议 · material3 Elevation / hero 图注

所有卡片静止时就是最深那档投影，于是 hover 无级可升，交互只能靠换色；或者反过来，hover 时反而降阴影，元素像被按进页面；浮层（下拉、菜单）和页面卡片用同一档，看不出谁浮在谁上面。

**修**：把静止投影压到低档（多数界面 0–2 就够，应用值），hover 升一档、按下或拖动再升一档；升级幅度要小到能察觉，不能像换了个组件。浮层至少比它遮住的卡片高一档，模态再高一层，同一屏不要出现两档以上同时用于同级元素。

## 👁 凸起件上边缘提亮、下方压暗  
`RU-DP-01` · 建议 · refactoring-ui p.176 / Emulate a light source

按钮、卡片只有一层四散的 drop-shadow，没有上边缘的亮线：看起来像贴上去的色块，而不是压在上面的一枚实体。

**修**：加 `inset 0 1px 0` 的顶部亮线（或用 1px 顶部边框），亮色由底色手调、不要叠半透明白；再加 `0 1px 2px` 的小暗影，只落在下方，模糊半径控制在两三像素。（这组阴影数值是应用值，非原书）

## 👁 凹陷件方向与凸起相反  
`RU-DP-02` · 建议 · refactoring-ui p.177 / Emulate a light source

输入框套用了和按钮同方向的阴影（下方暗、上方亮），于是输入框看起来和按钮一样凸起，两类控件抢同一层。

**修**：下边缘用 1px 底部亮线或负垂直偏移的内阴影；顶部加 `inset 0 1px 2px` 的暗内阴影（正垂直偏移）。原书在这类凹陷件上没有用深色外阴影；若要加，别和凹陷方向打架。（这组阴影数值是应用值，非原书）

## 👁 阴影越大 = 抬得越高  
`RU-DP-03` · 建议 · refactoring-ui p.180 / Use shadows to convey elevation

模态对话框与普通标签卡用同一条 `0 2px 4px`；或者一屏里出现七八种互不成比例的阴影，层级读不出来。

**修**：按角色定 3–5 级阴影（按钮、卡片、下拉、模态、拖拽中），级别之间只按偏移与模糊线性加码；交互时升一级，按下时降级或去掉。（级数与应用值是我们的建议，非原书）

## 🧠 分隔先用背景色差与阴影，别先用边框  
`RU-DP-04` · 建议 · refactoring-ui p.239 / Use fewer borders

卡片、表格、侧栏、输入框全都描一条 1px 同色边；一屏数得出十几条线，反而分不出哪块更重要。

**修**：先删边框，把相邻区块换成差一档的背景色；还需要轮廓时用 `0 0 0 1px` 的 box shadow 代替 border。（括号里的 1px 是应用值，非原书）

## 🧠 同色系里浅色显近、深色显远  
`RU-DP-05` · 建议 · refactoring-ui p.191

一排同色卡片里，想让某张退后却把它调浅了，结果它比主内容还抢前；真正浮起的那张反而和背景糊在一起。

**修**：把要后退的层从浅色改到同色系更深一档，把要浮起的层改浅一档；明度差比阴影更早被看见。

## 👁 选中态用填充图标区分  
`FLUENT-27` · 建议 · fluent2 Iconography / Themes

导航里选中项和未选中项长得一样，只有文字加粗；或者反过来，每个条目都用了填充图标，选中态只能靠背景色找；同一个图标在不同页面有时填充、有时描边，含义漂移。

**修**：把「填充 = 选中」固定成一条语义：选中项换 filled 版本，其余保持常规主题（未选中用描边主题是我们的推断，原书未说）。填充分布要能一眼扫出来，别让它在未选中项上出现。

## 👁 不规则形可以占满整格  
`ICON-03` · 建议 · the-icon-handbook p.72 / Ch.5 Drawing for balance and consistency

星形、心形被压到和方形一样大，尖端四周留出一大圈空白；整排看过去它们明显比方形轻。

**修**：把不规则形放大到贴住画布边缘（允许顶格），圆形放大到越过方形参考框；只有方形留在参考框内。

## 👁 尖角走奇数网格  
`ICON-05` · 建议 · the-icon-handbook p.71 / Ch.5 Sizing

小尺寸的箭头、三角、尖角符号放大看，尖端是两像素宽的灰边；缩回原尺寸后像被磨圆了，同套里奇数网格的版本反而更利。

**修**：把尖角图标的画布改成奇数边长，原书用的是 15px（15×15），或把尖端坐标挪到像素中心，让尖端只覆盖一个像素。

## 👁 描边偏重就收到 0.9px  
`ICON-06` · 建议 · the-icon-handbook p.73 / Ch.5 Drawing for balance and consistency

同一套里横线是 1px，45° 斜线和圆角却明显更粗；或者某几笔在缩放后糊成一片。

**修**：逐处看：偏重的描边从 1px 改到 0.9px（原书建议值），仍重再收；不要给整套定一个数值就收工。

## 👁 一套图标只用一种线宽  
`ICON-09` · 建议 · the-icon-handbook p.72 / Ch.5 Drawing for balance and consistency

一套图标里有粗有细、有的圆头有的方头；同排比较时像从两个图标库里各拿了一半。

**修**：定一条描边宽度和端点、转角规则，逐个改成同一套；确实需要粗细变化（例如用线宽暗示体积）时，让变化也在同一条规则里，而不是随手混。

## 👁 图标可以比文字大几像素  
`ICON-10` · 建议 · the-icon-handbook p.71 / Ch.5 Sizing

小字标签旁的图标和字同高，笔画挤成一团；或者反过来，图标明显大过文字，压住了标签。

**修**：先定文字字号，再把图标放大到「够清楚、但不明显大于文字」为止；原书只给方向（just a few pixels larger），常见做法是比字号大 2–4px（应用值，非原书）。

## 👁 校验图标与字段同行  
`ICON-11` · 建议 · the-icon-handbook p.26 / Ch.2 Providing feedback

错误图标漂在两个字段之间，或只在页面顶部出一个叉；用户不知道该改哪一格。

**修**：把图标移到该字段的同一行——字段内右侧，或标签与输入框之间；放进字段时加大右侧内边距，别让图标压住输入内容。

## 🧠 导航只给关键项配图标  
`ICON-13` · 建议 · the-icon-handbook p.35 / Ch.2 Everything in moderation

一级导航六项各配一个图标，图标之间没有语义差别，扫读反而更乱；或者页脚每个链接都挂一个抽象小图标。

**修**：留一到两个关键项带图标，其余只留文字；确实要全配时，先按 ICON-12 把每个图标去掉一次，看哪些是多余的。

## 🧠 需要文字才懂的图标别硬用  
`ICON-14` · 建议 · the-icon-handbook p.35 / Ch.2 Everything in moderation

图标下面永远跟着一行小字解释；把文字去掉，同一个图形能被读成三种意思。

**修**：先写清这个图标要表达的一个动作或对象，再找有没有通行的隐喻；找不到就退回文字，或改用不依赖猜的组合（文字 + 箭头），不要画一个更花的图标。

## 👁 内侧加一道很淡的白描边  
`ICON-17` · 建议 · the-icon-handbook p.87

深色图标压在近黑底上，轮廓和背景糊成一片，得凑近才看出边界在哪；同一枚图标放到浅底上就正常。

**修**：把「外描边或投影」改成「内侧 1px 半透明白」：描边画在图形里侧，透明度低到只在边缘带出一线亮，别加在外面把尺寸撑大。

## 👁 页面像圣诞树就先改单色  
`ICON-18` · 建议 · the-icon-handbook p.35

一屏里每个入口、每个标题旁、每个按钮里都是彩色图标，颜色各不相同；把截图去色后页面结构依然完整——说明这些彩度没在传信息。

**修**：把整套彩色图标先换成单色（继承文字颜色），确认含义仍然清楚，就保留单色；只有含义真的丢了的少数位置，才逐个改回彩色。

## 👁 图形居中、文字左对齐  
`FLUENT-42` · 建议 · fluent2 Layout / Object alignment

图文卡片里图标靠左、文案右对齐，出现两条互相打架的对齐线；标题居中、正文也居中，长句换行后两侧参差；图形与文字各自沿不同的边对齐，卡片重心飘。

**修**：把图形块在容器里居中，文字块左对齐并共用同一条左边界；同一组里只保留一条文字对齐线。多行文字不要居中对齐，除非是标题或短标签这类单行内容。

## 🧠 搜索与浏览要能互相切换  
`IA4-01` · 建议 · information-architecture p.69 / Ch.3 Design for Finding

搜索结果页里没有任何分类路径，用户只能改关键词；分类浏览页里没有搜索框，进到深处才想起要搜；从结果点进分类后，返回键把搜索条件清空。

**修**：结果页保留可点的分类/筛选入口，浏览页常驻搜索框，并把当前条件带进下一步；两个方向共享同一份查询状态。

## 🧠 异质内容别硬套一套分类  
`IA4-02` · 建议 · information-architecture p.123 / Ch.6 Organization Systems

导航里出现「资源」「内容」「资料」这种什么都装得下的分类；点进去之后用户还要自己判断哪些是模板、哪些是文档、哪些是图片。

**修**：先按**类型**分区，再在区内用一套组织方案；跨类型的统一只保留在最浅的一层（顶栏、总入口），不做通到底的通用分类。

## 🧠 模糊组织方案往往更值  
`IA4-03` · 建议 · information-architecture p.131 / Ch.6 Organization Systems

导航只有 A–Z 或按年份，用户讲不清要找什么时无处下手；分类命名机械（「2021 年 3 月」），没有任何按主题的入口。

**修**：为探索型需求建一套主题/任务分类，接受它需要持续维护：命名用用户语言、条目按主要用途归位、定期重整；精确索引作为补充而不是替代。

## 🧠 混合方案只在浅层成立  
`IA4-04` · 建议 · information-architecture p.137 / Ch.6 Organization Systems

三级页面里出现「按年份 / 按部门 / 按类型」三组并列入口；点进任一条后，下一层又是另一套混合维度；用户每次点击前都要猜这次会怎么切。

**修**：浅层（主菜单、首页）可以并置多种方案；从第二层起固定一种，其余维度改成分面筛选或标签，而不是再并列一层入口。

## 🧠 层级压在两三层以内  
`IA4-05` · 建议 · information-architecture p.143 / Ch.6 Organization Systems

面包屑长达五六级；同一个内容在三级和五级各有一个入口；用户在三次点击后开始按返回键。

**修**：把深链改成扁平入口：宽而浅的分类 + 搜索 + 跨级直达链接；深层页面提供同级并列入口，而不是只有上级。

## 🧠 会增长的信息空间要宽而浅  
`IA4-06` · 建议 · information-architecture p.143 / Ch.6 Organization Systems

每次新增内容都要在现有三级目录里硬找位置；分类为了容纳新内容改名；老链接大面积 404。

**修**：顶层多开几个并列分类，每类下只保留必要层级；高频内容从顶层直达，深层只放归档。

## 🧠 精确方案只服务已知项查找  
`IA4-08` · 建议 · information-architecture p.152 / Ch.6 Organization Systems

文档库只按字母排序，没有按用途或场景的入口；人名录之外的内容也塞进 A–Z；新用户第一屏就是字母条。

**修**：精确方案与主题/任务方案并存但各有分工：已知项走精确索引（字母、日期），探索型需求走主题或任务入口；两者的入口分开放、标明适用场景。

## 🧠 结果信息量随确定度调  
`IA4-16` · 建议 · information-architecture p.256 / Ch.9 Search Systems

搜索结果一律是「标题 + 一句截断摘要」；查型号的用户要展开才知道参数，而挑选期的用户看不出两条结果的差别。

**修**：按查询的确定度切换结果模板：精确匹配时压成一行（标题 + 关键标识），模糊查询时展开到对比所需字段；让用户能手动切换。

## 🧠 异质文档慎用相关性排名  
`IA4-17` · 建议 · information-architecture p.266 / Ch.9 Search Systems

结果第一条是一份 200 页 PDF；论坛帖排在官方文档前面；同一查询在不同内容类型间来回跳。

**修**：按类型分区或分组展示（`IA4-14`），组内再按相关性排；对异质来源改用人工规则与权重，而不是单一相似度。

## 🧠 分面问的是怎么描述  
`IA4-22` · 建议 · information-architecture p.325 / Ch.10 Faceted Classification

筛选器只有一条「类型」，其余属性写在正文里；同一条内容既属于 A 又属于 B 时，团队要开会决定「放哪」。

**修**：列出条目的独立属性（受众、地域、价格带、状态…），每个属性成为一维可筛选的值；层级留给「入口」，属性留给「收窄」。

## 👁 移动视口导航排成单列  
`IDP-28` · 建议 · inclusive-design-patterns p.179

手机宽度下，五个导航项挤在一排，第三项折成两行把顶栏撑高，每一项的可点宽度只比文字宽一点。

**修**：把移动端导航从「横向一排链接」改成「展开后的单列列表」：每项占满整行、行高至少 44px（应用值，非原书），整行可点。

## 👁 分隔线的跨度说明分组强度  
`M3-09` · 建议 · material3 Divider / Usage

列表每行之间都是通栏线，和页面大区块之间用同一种线——所有间隙看起来一样重要；或者一段话里的两个相关小节之间插了通栏线，把一段切成两块；再或者清单里既有通栏线又有内缩线，却和内容层级对不上。

**修**：建两档就够：区块之间用通栏线（能不用线时优先用间距或底色差），同一区块的条目之间用两侧内缩的线；只有一侧需要对齐内容时用单边内缩。层级第三层不要再加第三种线，改用间距。

## 🧠 视觉层级是元素之间的重要性排序  
`RU-LY-01` · 建议 · refactoring-ui p.36 / Ch.2 Hierarchy is Everything

眯起眼看（或把缩略图看小），找不到落点：标题、正文、次要说明同字号同灰度；一排卡片每张都同样大、同样重；导航项和页面标题一样抢眼。

**修**：先定这一屏**最重要的那一两个元素**，把其余元素降一档：字号降一级或颜色降一级（更浅的灰），不要靠给主角加装饰来拉开差距。降完再看缩略图，确认视线有明确的落点。

## 🧠 突出不了就削弱竞争者  
`RU-LY-02` · 建议 · refactoring-ui p.46 / Ch.2 Hierarchy is Everything

主按钮已经用上最亮的品牌色，再想加强只能加阴影、发光或渐变；旁边五个次要操作却是同等强度的实心按钮；选中的导航项换成主色后仍不显眼，因为未选中项也是深色。

**修**：把与目标同级的其他元素降一档：实心按钮改描边、深色文字改次要灰、未选中导航项改用更浅的字色；目标元素本身不动。降完只看谁最重，不再看谁被加了什么。

## 👁 内容需要多宽就只给多宽  
`RU-LY-03` · 建议 · refactoring-ui p.76 / Ch.3 Layout and Spacing

1440px 屏上，登录表单、设置项、文章正文被拉满整个宽度；输入框一行 1200px，正文一行超过 150 个字符，换行处要横向追着读。为了填满宽度，标签和输入框之间被拉开几百像素。

**修**：给内容容器一个按内容定的 max-width（例如设置页 600px、文章 720px；720px 为应用值，非原书），去掉 width: 100% 的满宽；多出来的空间留白。宽度值从间距尺度里取，不要现编。

## 👁 侧栏用固定宽度，主内容吃掉剩余  
`RU-LY-04` · 建议 · refactoring-ui p.86 / Ch.3 Layout and Spacing

窗口拉宽时侧栏跟着变宽，导航项之间出现大片空白；窗口收窄到 900px 时侧栏里的文字开始折行，或者被省略号截断。同一套界面在 1280px 和 1920px 下侧栏比例一样、内容密度完全不同。

**修**：侧栏写固定宽 + 不参与伸缩：width: 264px（应用值，非原书；按最长导航项定）、flex: none；主内容 flex: 1 并加 min-width: 0；去掉 3/12 列宽这类比例写法。

## 👁 用 max-width 管上限，别靠栅格列宽  
`RU-LY-06` · 建议 · refactoring-ui p.89 / Ch.3 Layout and Spacing

登录卡片在 1280px 屏上比在 1920px 屏上更宽；同一张卡在三个断点有三种宽度，而内容一直只有 500px 的量；为了迁就断点，卡片里出现过大的内边距。

**修**：卡片/表单容器写 max-width: 500px（应用值，非原书；按内容定）+ width: 100%，页面居中用 margin-inline: auto；删掉按列数切换宽度的断点，只在视口小于 500px 时靠 width: 100% 自动收窄。

## 👁 大元素在小屏要缩得更快  
`RU-LY-07` · 建议 · refactoring-ui p.94 / Ch.3 Layout and Spacing

375px 屏上 H1 仍是 45px、占三到四行；正文从 18px 缩到 14px，标题几乎没变，小屏上的标题/正文比例比桌面更夸张；按钮内边距跟着字号等比缩放，小按钮看起来像缩略图。

**修**：在小屏断点单独给标题字号：桌面 45px 的标题降到 20–24px，正文 18px 只降到 14–16px（45px、18px 取自原书 p.92，20–24px、14px 取自原书 p.93，16px 一档为应用值，非原书）；不要用 em 或百分比让标题跟随正文，按钮内边距也按档位单独调，不随字号等比缩。

## 🧠 窄内容失衡就拆栏，别拉宽  
`RU-LY-08` · 建议 · refactoring-ui p.79 / Ch.3 Layout and Spacing

表单只占左侧三分之一，右侧 800px 一片空白，整页重心明显偏左；或者为了填满右边，把表单拉伸到 900px，标签和输入框之间隔着几百像素。

**修**：改成两列：表单保持 480–600px 占一列（应用值，非原书），填写说明、提示、示例放进第二列；不要靠加大表单宽度来平衡页面。

## 🧠 先做一个功能，不先做外壳  
`RU-ST-01` · 建议 · refactoring-ui p.8 / Ch.1 Starting from Scratch

LLM 的输出常见这样：第一屏就是居中大标题 + 一句口号 + 三个图标卡片 + 顶部导航 + 页脚，没有任何一条真实流程；导航写着 Dashboard / Reports / Settings，页面里却没有对应的数据和操作；三张卡片上是「快速」「安全」「可扩展」这类形容词，而不是一条能操作的流程。

**修**：先只做一条功能：把这条流程需要的字段和按钮列出来，排成一屏。原书举的例子是订机票的搜索（p.9）：出发地、目的地、出发日期、返程日期、搜索按钮。**这一版可以先不搭导航和页脚**——原书说一上来从导航条开始，是最容易卡住的地方。等做出几个功能、有了可依据的信息，再决定外壳。

## 🧠 先做低保真，别一开始就抠细节  
`RU-ST-02` · 建议 · refactoring-ui p.12 / Ch.1 Starting from Scratch

LLM 常见的错法：第一版就同时定了衬线标题字体、两三层 box-shadow、每个区块配一个图标，而信息顺序还是错的；挪一个字段，阴影和图标全要重排；Lorem ipsum 占位文案一直留到交付。

**修**：第一版只写结构和文字：不引入自定义字体（用系统字体栈）、不写 box-shadow、不加图标；分组只用 1px 边框和灰阶底色。等信息顺序和分组确认下来，再统一加字体、阴影、图标。

## 🧠 别把印刷式的控制搬到网页  
`RWD-01` · 建议 · responsive-web-design p.12 / Ch.1 Our Responsive Web

所有版心写死 px；设计稿只出一张桌面图；要求「像素级还原」，然后每个断点都要重做。

**修**：先用比例与相对单位描述布局，只在必要处定上限；把「在多大范围内可读」作为验收标准，而不是「与设计稿一致」。

## 🧠 流式网格里别用固定 px 留白  
`RWD-05` · 建议 · responsive-web-design p.41 / Ch.2 The Flexible Grid

窄屏时内容与容器的左右间距明显不是同一比例；宽屏时那道固定留白显得细得可疑，像排版事故。

**修**：把横向留白也改成按容器计算的百分比（除数是**元素自身宽度**，见 RWD-06），让沟槽随网格一起伸缩。

## 🧠 优先缩放而非裁剪  
`RWD-09` · 建议 · responsive-web-design p.67 / Ch.3 Flexible Images

窄屏把图片右半边裁掉；头像被裁成半个脸；用 `object-fit: cover` + 固定高宽比硬裁。

**修**：图片默认 `max-width: 100%; height: auto`；确实需要固定比例的封面图时，才用裁切，并确认裁掉的部分不重要。

## 🧠 断点按视口宽度，不按设备宽度  
`RWD-13` · 建议 · responsive-web-design p.90 / Ch.4 Media Queries

桌面浏览器窗口拉到半屏，布局仍是三列；手机上横向转屏后栅格不变；用设备像素比的媒体查询来区分「手机」。

**修**：断点一律用 `min-width` / `max-width`（视口），必要时配 `orientation`、`pointer` 等能力查询；不要用设备宽度或 UA 判断。

## 🧠 窄断点只补该区间独有问题  
`RWD-14` · 建议 · responsive-web-design p.102 / Ch.4 Media Queries

每个断点里都重复声明字体、颜色、间距；小屏规则里堆满 `!important`；改一处要改四个断点。

**修**：只在窄断点写差异（列数、可见性、字号档位），通用声明留在基础样式；把断点按「何时必须改变」而不是「设备宽度」来加。

## 🧠 真机测试不可替代  
`RWD-18` · 建议 · responsive-web-design p.124 / Ch.4 Media Queries

只在 DevTools 的设备模式里验过；上线后在真机上发现输入框被键盘遮住；字号在手机上明显偏小。

**修**：按目标设备矩阵做真机抽查（至少各档一台），重点看：软键盘、滚动、触控目标、字体渲染；把真机检查列进发布清单。

## 🧠 样式表以移动优先为默认  
`RWD-19` · 建议 · responsive-web-design p.131 / Ch.5 Becoming Responsive

样式表先有一大段桌面栅格，后半段全是 `max-width` 覆盖；小屏样式里大量 `!important` 与重复声明。

**修**：基础样式按单列写，用 `min-width` 逐级增加列与装饰；把「小屏不需要」的属性当作增强项而不是待覆盖项。

## 🧠 不预设设备能力  
`RWD-20` · 建议 · responsive-web-design p.133 / Ch.5 Becoming Responsive

基础样式依赖 `:hover`、`position: sticky` 或 JS 才有内容；没有 JS 时页面空白；老浏览器里布局解体。

**修**：基础样式用最保守的能力（普通流式布局 + 语义 HTML），增强效果放到 `@supports` 或能力查询里；关键内容不依赖 JS 与悬停。

## 🧠 中心密、边缘稀  
`TDM-02` · 建议 · touch-design-for-mobile-interfaces p.129 / Ch.6 Touch Accuracy

底边排了六七个等宽小图标；右侧贴边一列密集的「更多」按钮；用户抱怨「老是点到旁边那个」。

**修**：中心区承载列表与主操作，边缘区只留少量高频入口（底栏两三个），其余收进菜单或二级页；边缘入口之间拉开间距。

## 🧠 时长区间 200–500ms，不是某一个定值  
`MOTION-01` · 建议 · designing-interface-animation p.74 / Be Quick, Be Readable: Timing

样式表里所有 `transition-duration` 都是同一个数：按钮悬停、下拉展开、页面转场统统 0.2s；或者反过来，所有动效顺手写 1s，用户点完要盯着界面等它自己稳定下来。

**修**：按时长把动效分两档：小元素与小幅状态变化收到 200–350ms，大段位移与复杂回弹收到 400–500ms。逐条看超过 500ms 的，问它是否必须这么久，压得回区间就压回去；压不回去的，在动效说明里写清理由。

## 🧠 小元素偏低段：200–350ms  
`MOTION-02` · 建议 · designing-interface-animation p.74 / Be Quick, Be Readable: Timing

小按钮、勾选框、输入框焦点这类过渡用了 400–500ms 档：点下去先有半秒的等待感，界面像粘住了，用户会怀疑刚才没点中，于是再点一次。

**修**：把按钮、勾选、小图标、焦点环这类小范围变化的 duration 从 400ms 档挪到 200–350ms；同一屏里如果有大位移（抽屉、模态），让两者时长不同，不要为了「统一」把小动效也拖长。

## 🧠 大位移与复杂回弹偏高段：400–500ms  
`MOTION-03` · 建议 · designing-interface-animation p.74 / Be Quick, Be Readable: Timing

整屏切换、模态从屏外飞入这类动效用了 200ms 左右：过程被压成一两帧，用户看到的是「跳过去」，看不出它从哪儿来。反过来，复杂回弹硬塞进 250ms，弹跳的往复被截断成一次抖动。

**修**：把全屏级位移、跨区域飞入、回弹类动效的 duration 从 200ms 档提到 400–500ms；回弹曲线如果读不出往返，先加时长，再考虑调整振幅，不要靠缩短时长来「提神」。

## 🧠 linear 读作机械，不传递物体信息  
`MOTION-06` · 建议 · designing-interface-animation p.39 / Ch.2 Timing and Spacing

下拉菜单、抽屉、模态清一色 `linear`：开合像机械臂平移，到终点硬停；一组元素同时 linear 移动时，整屏像传送带。

**修**：把位移类动效的 `linear` 换成一条慢入慢出型曲线（`ease-in-out` 或同形状的自定义曲线，见 MOTION-07）；确实想保留匀速的地方，先确认它是不是持续/循环类运动，而不是一次性的位置变化。

## 🧠 ease-in-out 是自然的默认  
`MOTION-07` · 建议 · designing-interface-animation p.54 / Slow In and Slow Out

整站动效只有 linear，或者入场用 ease-in 之后突然停住：起步慢悠悠、收尾「啪」一下贴到位。另一种错法是所有动效手搓同一条 cubic-bezier，把缓动退化成一个常量。

**修**：先给项目定一条 ease-in-out 系的默认曲线（CSS 关键字或同形状的自定义曲线），位移与状态切换默认套它；需要性格的地方（警示、活泼）再换成别的族。

## 🧠 入场用 ease-out  
`MOTION-08` · 建议 · designing-interface-animation p.41 / Ch.2 Easing Curves

入场用 ease-in：元素先慢悠悠挪出来，最后猛一下贴到位，看起来像被弹出去而不是滑进来；或者用 linear，出现过程没有起落。

**修**：把离屏进入视野的动效（模态、抽屉、toast、下拉）的缓动从 ease-in / linear 改成 ease-out 系；出场方向是否也用它，按场景另定。

## 🧠 没目的就删或重设计  
`MOTION-11` · 建议 · designing-interface-animation p.179 / Evaluate Your Existing Animation's Purpose

动效清单里堆着「页面加载时元素逐个淡入」「卡片无端浮起」，问到目的只能回答「比较有设计感」；删掉之后没人发现少了什么。

**修**：对每条动效写一句目的；写不出的先标为候选删除，删掉后回看这一屏是否变难懂——没变难懂就保持删除，变难懂了说明它的目的其实是连续性或因果，那就把它重设计到能说出目的。

## 🧠 变幅要能被察觉又不致迷失  
`MOTION-17` · 建议 · animation-at-work p.14

点一下顶栏，整页刷白再出现，用户要重新扫一遍布局找原来那一块；或者只在一个角落抖两像素的小提示，谁都没注意到。两个症状出自同一个原因：幅度没有对准知觉。

**修**：整屏级的变化加过渡，并保留方位线索（标题、当前位置、返回路径）；贴着操作发生处的局部提示，改到变化发生的位置、给够可见的幅度。

## 🧠 消除突变的目的是不切上下文  
`MOTION-18` · 建议 · animation-at-work p.17

保存成功后列表整块重排、页面闪一下；删除一行后下面的行毫无过渡地往上跳；用户的手停住、眼睛回去重找位置。

**修**：把每一处「突然改变」列出来，用同位置、同尺寸的连续变化接住；接不住的（例如整页导航）就换成过渡并保留方位线索。

## 🧠 过渡要一次交代三个方位  
`MOTION-20` · 建议 · animation-at-work p.25

从列表进详情再返回，列表滚回顶部、筛选条件丢了，用户不知道自己是否还在原来那一支；面包屑与动效方向互相矛盾（动画向左、层级却在上）。

**修**：过渡同时带出原位置与目标位置（共享元素或方向一致位移），返回时复原离开时的状态（滚动、筛选、展开）；深度浅的层级只交代去向即可。

## 🧠 补充内容先看用户视线在哪  
`MOTION-21` · 建议 · animation-at-work p.26

光标停在输入框里，校验错误出现在表单顶部；手机键盘弹起后，提示被推到屏外；浮层在屏幕边角出现，用户直到移动鼠标才发现。

**修**：优先就近出现；必须离开焦点位置时，配一个能带动视线的线索（从出现处的方向位移、短暂的对比变化、与触发点的连线），而不是只加一个淡入。

## 🧠 先有动画规则再有单条动效  
`MOTION-22` · 建议 · animation-at-work p.51

同一个产品里，弹窗淡入、抽屉滑入、toast 弹入，三者曲线各写各的；隔两个版本新加的一处动效，时长与全站都不在一条线上。

**修**：先定少数几档时长与曲线，写进 token 与文档；新动效只能从这几档里选，不合用就先改规则再落地。

## 🧠 状态改变前先给预备  
`MOTION-25` · 建议 · the-illusion-of-life p.56 / The Principles of Animation

按钮按下瞬间没有任何前置变化，直接跳成按下态；卡片从无到有地在原位淡出，用户第一眼没反应过来这里多了东西。

**修**：给有明显触发点的变化加一帧反向预备：按下前微抬、弹出前压缩、入场前先反向带一点。预备必须方向明确、幅度可见——书里强调过，微妙的预备等于没有预备（p.99）。

## 🧠 先用占位图给出预览  
`IMO-03` · 建议 · image-optimization p.35 / The Humble img Element

首屏大图加载时一片空白或灰块；LQIP 占位与最终图尺寸/构图不一致，替换时跳动；占位图本身就有几十 KB。

**修**：用内联 SVG（形状/主色）或极小的 LQIP 做占位，尺寸与最终图一致；图片就绪后淡入替换，避免布局位移。

## 🧠 首屏之外才懒加载  
`IMO-06` · 建议 · image-optimization p.106 / Measuring Image Performance

长列表页首屏加载了几十张头像；瀑布流一进页面就把所有图片排队下载；首次加载的图片数远多于可视区。

**修**：首屏外的 `<img>` 加 `loading="lazy"`（原生），或用 Intersection Observer 控制；长列表配合虚拟滚动。

## 🧠 按像素密度供图  
`IMO-08` · 建议 · image-optimization p.228 / Responsive Images

只有一份图源；2x 屏拿到的还是 1x 图（发虚）；或者反过来所有人都拿 2x（多传一倍字节）。

**修**：同一张图给 `1x` 与 `2x` 两档（必要时 `3x`），用 `srcset="a.png 1x, a@2x.png 2x"`；`src` 保留 1x 作为兜底。

## 🧠 版本化的资源才能长缓存  
`IMO-10` · 建议 · image-optimization p.261 / Caching and Preloading

所有资源统一 `max-age=3600`（既不敢长缓存、又频繁回源）；或者反过来 `max-age=31536000` 却没有版本化，改图不生效。

**修**：构建期给静态资源加内容 hash，配 `immutable` 长缓存；HTML 入口本身短缓存或不缓存，让它指向新文件名。

## 🧠 静态图可以离线缓存  
`IMO-12` · 建议 · image-optimization p.272 / Caching and Preloading

每次访问都重新请求同一批 logo 与插图；弱网下首屏图片迟迟不出；PWA 离线打开没有图。

**修**：在 SW 的 `install` 阶段预缓存关键静态图；对内容图用「先缓存后网络」或「网络优先、超时回退缓存」策略；版本变更时清理旧缓存。

## 👁 首屏大图按 LCP 元素对待  
`IMO-17` · 建议 · image-optimization p.469 / Core Web Vitals

首屏 hero 图 2MB 未压缩；同屏还有三张更大的装饰图抢优先级；LCP 元素是一张装饰性插图。

**修**：先测出 LCP 元素是哪一个，再对它单独优化：预加载 + `fetchpriority="high"` + 现代格式 + 正确尺寸；装饰性大图降级或删除。

## 🧠 用 1:1 打印加指纹走查目标大小  
`AF4-03` · 建议 · about-face-4 p.594

1:1 打印稿上按钮边缘盖着指纹印，相邻两个目标的指印叠在一起。

**修**：把该目标放大到指纹能完整落在边界内；相邻目标之间留出净距，避免指印互相压。

## 👁 页边距不塞内容，也别拉满  
`DATA-18` · 建议 · storytelling-with-data p.102 / White space

正文顶到浏览器边缘，只有 8px 呼吸；图表被拉成满宽，横轴分辨率稀释到读不出；页脚上方为了填满硬塞一张装饰图。

**修**：先给页面定一个内容区（`max-width` + 水平内边距），元素在内容区里按需要定宽；空出来的地方让它空着，不要用图形或拉伸补。

## 🧠 留白把注意力推到有内容处  
`DATA-31` · 建议 · storytelling-with-data p.102

单指标仪表盘把数字、说明、图例、导航挤在一起，读者不知道先看哪；核心数字周围没有空。

**修**：把次要元素移出当前视口或压到页脚，让核心数字独占页面中央，四周留出大片空白。

## 🧠 目标周围那圈空白也可以点  
`DI-07` · 建议 · designing-interfaces p.493

小图标按钮只有图形本身能点，手指稍微偏一点就落空；控件之间看着有空隙，点上去却没反应。

**修**：用透明内边距或伪元素把命中区向外扩到紧邻的空白，视觉边界保持不变；多个目标相邻时先定净距，别让命中区重叠。

## 🧠 垂直间距以正文行高为基数  
`IDP-26` · 建议 · inclusive-design-patterns p.103 / Vertical spacing

正文 `line-height: 1.6`（约 26px）而段落间距写 `margin: 12px`，换段几乎看不出来；卡片内边距 15px、20px、24px 混用，没有一个来自行高。

**修**：把行高提成一个变量（如 `--lh: 1.6` → 26px），垂直间距全部取它的倍数；比行高小的间距只用于紧贴的元素（图标与文字）。（倍数为应用值，非原书）

## 👁 触摸目标是独立参数，不跟视觉一起缩  
`M3-08` · 建议 · material3 FAB / Usage > Sizes

24px 的图标按钮就当 24px 的可点区域用，四周没有透明内衬，鼠标差一像素点空；小号 chip 之间只剩 2px 缝隙，手指按下总选错到旁边；行内链接的点击区只有字形高度，行距全给了空白。

**修**：视觉尺寸照设计走，可点区用透明内边距或伪元素撑到不小于常见的最小值（44 与 48 是常见做法，属应用值，非本仓文档给出的数字）；相邻可点区的缝隙算进触摸区，别让两个目标重叠；列表行这种整行可点的，把可点区放到行容器上而不是文字上。

## 🧠 留白从「太多」开始往回删  
`RU-SP-02` · 建议 · refactoring-ui p.68 / Ch.3 Layout and Spacing

调间距的过程是往上加：12→16→20 一路试到「不挤了」就停；结果全站间距都是「刚好不难受」，页面没有一处喘息的地方。

**修**：先把目标间距设成估计值的 2–3 倍（例如想要 16px 就先试 48px），再按现有档位往下降（48 → 32 → 24），降到「再降一档就显挤」的上一档停住，用那一档（倍数与这些具体数值均为应用值，非原书）。

## 🧠 以 16px 为基准长出整条尺度  
`RU-SP-05` · 建议 · refactoring-ui p.72 / Ch.3 Layout and Spacing

尺度表是一串随手值（13 / 18 / 22 / 30），彼此没有倍数关系；组件宽度出现 137px、219px 这类数；间距值是 13px、17px、27px。

**修**：以 16 为基准，只用它的因数和倍数建表：4 / 8 / 16 / 32 / 48 / 64（除 16 外，各档为应用值，非原书）；之后所有 padding、margin、gap、宽高都从这张表里取，不再出现 13、18、30 这类值。

## 🧠 做密要是个决定，不是默认  
`RU-SP-07` · 建议 · refactoring-ui p.69 / Dense interfaces

每一块都紧贴、没有分组留白；同样的密度出现在落地页和后台表格里；问「为什么这么挤」，答不上来是谁定的。

**修**：先写下这一屏的密度理由（一屏要同时看多少行/多少列、用户是扫还是读），再据此定间距与行高；理由写不出来的地方，就是该放松的地方。

## 👁 顶边距只出现在相邻元素之间  
`SPC-01` · 建议 · inclusive-design-patterns p.103 / 顶边距只加在相邻元素间

- 卡片内第一个段落顶部多出半行空白，与卡片内边距叠加。
- 列表最后一项与容器底部的距离明显大于列表内部间距。
- 同一个组件放在页面顶部和页面中间，视觉高度不一样。

**修**：改用 `.el + .el { margin-top: … }` 或 `:not(:first-child)`，容器用 padding 兜底，让首个元素的 top margin 归零；同时检查 flex/grid 容器里的 `gap` 是否已经承担了这份间距，避免两套机制叠加。

## 🧠 标题外边距用 em 贴近下文  
`SPC-02` · 建议 · inclusive-design-patterns p.104 / 标题用 em 贴近下文

- h1 到 h4 的外边距写成同一组 px，大标题显得挤、小标题显得散。
- 换字号或换断点后，标题与正文的间距关系就变样。
- 标题上下等距，看起来漂在前后两段之间，读者读不出它属于下文。

**修**：标题外边距改用 em，并让下边距小于上边距（如 `margin: 2em 0 0.5em`），标题就更靠近它引出的正文。（2em / 0.5em 为应用值，非原书）

## 🧠 疏密不同，情绪不同  
`SPC-03` · 建议 · designing-interfaces p.506 / 疏密不同，情绪不同

- 全站无论产品调性都用同一档留白，密集后台和品牌页看起来一个温度。
- 想表达「高级」「轻松」时只能换配色，密度纹丝不动。
- 同一张页面里，主推区与工具区用同样的空隙，重点只能靠字号硬撑。

**修**：把密度定义成几个档位（紧凑 / 常规 / 疏朗），按页面意图选档，而不是全站一个值；同一页内按信息亲密度分区，主推区用疏朗档、密集列表用紧凑档。（档位划分与倍数均为应用值，非原书）

## 🧠 非段落元素要拉开更大间距  
`SPC-05` · 建议 · inclusive-design-patterns p.105 / 非段落元素加大间距

- 引文块与上下段的间距和普通段间距一样，读者当成正文一路读下去。
- 插图紧贴文字，图注混进段落，分不清哪行属于图。
- 侧栏里的补充说明与主栏正文粘在一起，扫读时被跳读。

**修**：给 `blockquote`、`figure`、`pre`、`aside` 等非段落元素设独立外边距，取段间距的 1.5–2 倍；让段落仍用基础值，用差值制造停顿。（1.5–2 倍为应用值，非原书）

## 🧠 图标之间留呼吸位并按整数步进  
`SPC-06` · 建议 · the-icon-handbook p.106 / 图标之间留 4px 呼吸位并按整数步进

- 图标横坐标出现 13、27 这类值，背景定位差 1px，边缘露出邻图的一条边。
- 精灵图切片后每格宽度不一，图标在按钮里看起来偏左或偏右。
- 高密度工具栏里图标贴在一起，点错相邻图标的概率上升。

**修**：图标尺寸 16px、图标间空隙 4px，槽位按 20px 的倍数定位（`calc(var(--i) * 20px)`）；描边、投影算进 16px 的可视区，不再外扩。图标放大到 24px 时，空隙与步进按同一比例重算并取整。（16/4/20 取自原书示例；放大后的数值为应用值，非原书）

## 🧠 结构与数据分离  
`ATOM-13` · 建议 · atomic-design p.67 / Ch.3 Tools of the Trade

每个实例都复制一份组件再把文字改掉；改一次布局要打开十几个页面文件；文案改动要走一次完整的开发发布。

**修**：组件只描述结构：槽位、可选项、长度上限。内容从数据传入，示例内容单独维护，用真实数据生成变体。改文案的人只碰数据文件，不碰结构。

## 🧠 变体要显式做出来  
`ATOM-14` · 建议 · atomic-design p.42 / Ch.2 Atomic Design Methodology

设计稿里人名永远是 Sara Smith；上线后长名字把卡片撑破；空购物车、零结果、管理员态没有任何一张图；组件用最理想的数据演示，一灌真实内容就散。

**修**：为每个模式列一张变体清单：空、一条、很多条、超长文本、无权限、缺少图片。逐个在系统里做出实例；暂时覆盖不了的，在条目里写明未覆盖，别假装没有。

## 🧠 单模式过载就拆  
`ATOM-16` · 建议 · atomic-design p.37 / Ch.2 Atomic Design Methodology

一个卡片组件带一堆布尔开关：有图、无图、横排、竖排、带角标、可折叠；改一处间距要确认十几种组合；没人敢删任何一个开关。

**修**：按职责拆：容器只管排版，角标、操作区做成独立件，与卡片组合使用。剩下的开关收敛成有限的几种变体，其余交给组合。

## 🧠 功能模式与审美模式分开判  
`DSY-01` · 建议 · design-systems p.90

评审时有人用「圆角更现代」解释一个功能改动；或者「用户找不到入口」被记成视觉问题，解决方案是加大字号。

**修**：分开建两套规则：功能侧写「什么时候用它、用哪一个、点了发生什么」；审美侧写「轻重、节奏、质感、一致感」。两边各用自己的判据，不互相顶账。

## 🧠 用动词定义模式  
`DSY-02` · 建议 · design-systems p.74

模式叫 `Card` / `Panel` / `Banner`，条目只写宽高、圆角、阴影；有人问「能不能用它承载一条警告」时，谁也不敢答。

**修**：标题写成动词短语（「承载一条可选的附加信息」「让用户从一组里挑一个值」），形态描述放正文；名字先回答用途，再回答长相。

## 🧠 先判何时用，再谈视觉一致  
`DSY-04` · 建议 · design-systems p.188

整行可点的列表项右侧还挂一个「更多」按钮；同一屏里链接与次要按钮混用，用户点哪个都能走、都不知道会跳页还是开弹层。

**修**：给每个基础元素写一张使用判据：适用场景、禁止场景、替代方案（按钮 → 链接 → 直接点对象），写完再处理外观。

## 🧠 模块之间也要定关系  
`DSY-10` · 建议 · design-systems p.156

每个组件单看都对，拼起来没有主次；一屏里三块卡片强度相同，用户不知道该先看哪个；跨团队页面里，同一种「次要」元素在不同页面轻重完全相反。

**修**：在模式条目里补一节「关系」：与谁同级、谁更响、在流程里排第几、和谁不能同屏出现。

## 🧠 通用模块过多会让设计平庸  
`DSY-13` · 建议 · design-systems p.197

所有页面都是同一套卡片网格；把「营销活动」「账号安全」「账单」三种用途完全不同的内容塞进同一个通用卡片；空状态、错误态也全都长一样。

**修**：为高频、专用的场景保留专用模块；把复用当手段而不是目标。合并两个模块前先问一句「它们服务的是同一个目的吗」，答不上来就别合。

## 🧠 八成的界面复用平台原生件  
`FLUENT-34` · 建议 · fluent2 Design principles / Platform adaptation

连系统菜单、文件选择器、滚动条都要重画；自绘的下拉与日期选择器在平台升级后逐个坏掉；一屏里每个控件都有定制外观，真正该被记住的首页反而没人打磨。

**修**：先盘点自绘控件，能换回原生组件的换回去（表单控件、菜单、对话框优先）；把省下的预算集中到一两个签名交互上，让它们明显不同于平台默认。

## 🧠 档位故意少，才好逼出决策  
`M3-11` · 建议 · material3 Elevation / 首段

深浅不一的十种阴影满页乱飞，没人说得清第六档和第七档差在哪；新页面随手写一个自己算的阴影值，绕开档位表；圆角同时存在 4、5、6、7、8 五种近似值。

**修**：定一张很小的表（三到五档就够，应用值），每档只回答一个问题「它在谁上面」；组件只许引用这张表，不许就地写阴影、圆角、字号；档位不够用时先问能不能合并两级，而不是加第八档。

## 🧠 新 React 应用从官方推荐框架起步  
`TOOL-03` · 建议 · react-19-docs Installation / Creating a React App

新建项目时从空 HTML 起手，一个个装 `react`、`react-dom`、路由、状态与请求库，再自己拼构建配置；或者反过来，在一个已经能跑的服务端渲染站点里另起一套独立 React 应用，两套路由各管一半。

**修**：新应用：按文档的框架列表选一个，用它的脚手架起。已有站点：走「Add React to an Existing Project」，让 React 只接管局部区域。

## 🧠 页面图片用 `next/image` 的 `<Image>`  
`TOOL-18` · 建议 · next-js-docs Next.js 文档 / Image Optimization

首屏大图写 `<img src="/hero.jpg">`，没有 `width`/`height`，加载后整页往下跳；同一张图在移动端照样下全尺寸；格式只有 JPEG，没有按浏览器能力换格式。

**修**：改成 `<Image src="/hero.jpg" width={1200} height={630} alt="…" />`；远程图在配置里登记允许的域名，不要把图片域名写成通配。

## 🧠 函数组件的 `ref` 当普通 prop 传  
`TOOL-36` · 建议 · react-19-docs React 文档 / ref as a prop

新写的组件仍然为了转个 `ref` 套成 `forwardRef((props, ref) => …)`；`ref` 和其它 props 分成两条路径（`props` 里没有 `ref`，只能从第二个参数拿）；代码评审里还在问「React 19 到底要不要 `forwardRef`」。

**修**：写成普通函数，在参数里解构 `ref`：`function MyInput({ placeholder, ref }) { return <input placeholder={placeholder} ref={ref} /> }`；调用方照旧 `<MyInput ref={ref} />`。存量代码等文档提到的那支 codemod 落地后再批量改写，不用一个个手改。

## 🧠 用例要能单独跑，不靠前一个用例的残留  
`TOOL-41` · 建议 · playwright-docs Playwright 文档 / Parallelism / Parallelize tests in a single file

文件顶层 `let page`，`beforeAll` 里 `browser.newPage()`，各用例接着用同一个页面；用例 B 依赖用例 A 刚建的那条数据，单独跑 B 就红；整片业务流程标成 `test.describe.configure({ mode: 'serial' })`；调整用例顺序或重命名文件后红一片，重跑整个文件才绿。

**修**：把共享页面换回 per-test 的 `page`；跨用例的准备放 fixture（按共享范围选用例级或 worker 级），数据用唯一标识（worker index 或随机后缀）在 `beforeEach` 里自建、`afterEach` 里清；实在拆不开的用例组才标 serial，并单独跑、不进分片。登录这类重准备走 `storageState`，不要在每个用例里重放（见 TOOL-40）。

## 🧠 多环境测试用 test.projects 分项目  
`TOOL-44` · 建议 · vitest-docs Vitest 文档 / Test Projects · Defining Projects

一个 `vitest.config.ts` 只写了一个 `environment`，node 用例与 DOM 用例共用它；靠环境变量或注释在用例里临时切换；配置里还留着旧名字 `workspace`。

**修**：根配置里写 `test.projects`，每项自带 `name`、`environment`、`include`：

```ts
export default defineConfig({
  test: {
    projects: [
      { test: { name: 'node', environment: 'node', include: ['tests/**/*.node.test.ts'] } },
      { test: { name: 'jsdom', environment: 'jsdom', include: ['tests/**/*.dom.test.ts'] } },
    ],
  },
})
```

项目有独立配置文件时用 `defineProject`；要共用选项就自己 `mergeConfig`，别指望根配置自动下发。

## 🧠 多包共用的依赖版本写进 `catalog:`  
`TOOL-47` · 建议 · pnpm-docs pnpm 文档 / Catalogs / Advantages

三个子包分别写 `"react": "^18.2.0"`、`^18.3.1`，锁文件里同一个依赖躺着两个版本；升级时要在十几个 `package.json` 里 grep；改漏一个包，运行时两份 React 打架。

**修**：在 `pnpm-workspace.yaml` 里加 `catalog:` 段，写下共用依赖的范围；各包把依赖值改成 `catalog:`。需要两代共存时用 `catalogs:` 下的命名 catalog，包里写 `catalog:react17`。只在一个包里用的依赖留在那个包的 `package.json` 里更直接——集中也要有边界。

## 🧠 axe 只覆盖可机器判定的那部分  
`TOOL-51` · 建议 · axe-core-docs axe-core 文档 / axe.run / Results Object

把 axe 通过写进验收清单就收工；`incomplete` 从不查看；从来没人打开菜单、对话框、错误提示后再扫一次；设计评审里用「axe 0 violations」回应无障碍质疑；上线后第一次真人用键盘走一遍就撞墙。

**修**：把扫描结果分三桶：`violations` 修，`incomplete` 派人工复核并记录结论，`inapplicable` 说明该规则在这个页面没有场景。人工那部分按 WCAG 成功准则走查（键盘可达、焦点顺序、名称与角色），并补一轮「把隐藏区域打开后再扫」的自动检测。

## 🧠 断言分 `error` 与 `warn` 两档，别全塞 `error`  
`TOOL-55` · 建议 · lighthouse-ci-docs Lighthouse CI 文档 / configuration > assert > Levels

第一次上 CI 就把几十条断言全设 `error`，构建长期红，最后靠重跑过关；为了变绿删掉整个 `assert` 段，而不是把那两条降成 `warn`；日志里的 warning 一屏没人看。

**修**：先只挂 `preset: 'lighthouse:recommended'`，跑一次，看日志里没过的审计；能当场修的修，短期修不了的改成 `warn` 或 `off`，修好一条升回 `error`。文档把这叫 burndown——把失败的审计当待办清掉。留下的 `warn` 不是放水，记录还在，只是不拦。

## 🧠 每个 URL 跑多次，断言按中位数判定  
`TOOL-56` · 建议 · lighthouse-ci-docs Lighthouse CI 文档 / configuration > collect > numberOfRuns

LCP 断言一会儿红一会儿绿，重跑就过；同一个提交两次构建结论不同；阈值一个没改，昨天过今天不过；`numberOfRuns` 被改成 1，或本地调试用的 `lhci collect --numberOfRuns=1` 被原样带进 CI 配置。

**修**：`ci.collect.numberOfRuns` 保持文档默认的多次，需要更稳就往上加；给会抖的数值型断言补 `aggregationMethod: 'median'`，`assertMatrix` 里每条照样写。单次运行留给本地调试。

## 🧠 工作区成员要在 `pnpm-workspace.yaml` 的 `packages` 里声明  
`TOOL-62` · 建议 · pnpm-docs pnpm 文档 / Workspace / 引言

根目录有 `pnpm-workspace.yaml`，打开却只有 `catalog:` 或 `onlyBuiltDependencies:` 这类键；`pnpm ls -r --depth -1` 只列出根包一行；`pnpm --filter web build` 回一句 No projects matched the filters；每个子包目录里各躺着一份自己的 `node_modules`，没有被提升上来的共享依赖。

**修**：给 `pnpm-workspace.yaml` 补 `packages:` 段，用 glob 列成员目录（`apps/*`、`packages/*` 这类），要排除的写否定 glob（`!**/test/**`）。根包不用写进去——文档说根包总是包含在内。改完跑一次 `pnpm install` 让软链与锁文件重算，再用 `pnpm ls -r --depth -1` 数与预期是否一致。

## 🧠 经打包器产出的前端项目把 `moduleResolution` 设成 `"bundler"`  
`TOOL-63` · 建议 · typescript-docs TypeScript 文档 / tsconfig / moduleResolution

`tsconfig.json` 里还是 `"moduleResolution": "node"`（文档里这一档已改名叫 `node10`）；相对导入被迫带 `.js` 后缀，或者装了带 `exports` 字段的包却解析不到子路径；编辑器里 import 报红而运行时正常，或反过来。

**修**：把 `"moduleResolution"` 设成 `"bundler"`。同一份文档还点名了两档不要用：`node10`（旧名 `node`）在现代代码里大概用不上，`classic` 不该再用。注意解析只是「TypeScript 怎么找文件」，产物里的导入路径不由它改写——别名那类映射要另外配（见 `TOOL-64`）。

## 🧠 `paths` 不改变 tsc 的输出，别名必须在打包器里成对配  
`TOOL-64` · 建议 · typescript-docs TypeScript 文档 / tsconfig / paths

`tsconfig.json` 里有 `paths`，`vite.config.ts` / `webpack.config.js` 里没有对应的别名，构建时报 Failed to resolve import；反向也成立——打包器的 `resolve.alias` 配了，tsconfig 没配，编辑器里每个别名导入都是红的。另一种体征是两边都配了但前缀不一致（一个写 `@/`、一个写 `~/`），只有一半生效。

**修**：把同一组前缀写两遍：`tsconfig.json` 的 `paths` 一份，打包器的别名一份，映射到同一个目录。相对基准要一致——`paths` 的基准是 `baseUrl`（设了的话），否则是 tsconfig 文件自己所在的目录；打包器的别名一般相对项目根，两者不在同一层时要把前缀换算过去。改完用 `tsc --noEmit` 和一次真实构建两头验。

## 🧠 为 `paths` 找基准不必设 `baseUrl`  
`TOOL-65` · 建议 · typescript-docs TypeScript 文档 / tsconfig / baseUrl

`tsconfig.json` 里 `"baseUrl": "."` 或 `"./src"` 与 `paths` 一起出现，而项目里没有任何 AMD 加载器；`import 'utils'` 这类裸导入能解析到 `src/utils` 却解析不到同名 npm 包；`baseUrl` 写的是 `"./src"`，于是 `paths` 里又写了一层 `./src/*`，映射看着对、实际叠了一层。

**修**：删掉 `baseUrl`，`paths` 照旧写（基准变成 tsconfig 所在目录）。删之前先确认没有裸导入依赖它——这类导入删了 `baseUrl` 会立刻解析不到，得改写成相对路径或别名。真要设的话，先回答「这里有没有 AMD」；没有就不设。

## 🧠 开 `verbatimModuleSyntax` 后，类型导入必须写 `type` 修饰符  
`TOOL-66` · 建议 · typescript-docs TypeScript 文档 / tsconfig / verbatimModuleSyntax

开了开关后构建报「X is not exported」或运行时读不到导出，而该符号其实只是个类型；或者 `tsc` 报错说某个 ES 导入在 CommonJS 输出里没法用——这类错在开关关着时会被静默改写掩盖。

**修**：开 `"verbatimModuleSyntax": true`，把只用于类型的导入改成 `import type { X } from './x'`；同一句里混着值和类型时写 `import { value, type X } from './x'`。产物要是 CommonJS，就用 `import foo = require('foo')` 那套写法，或者干脆不开这个开关。一次开不全仓时按目录用多份 tsconfig 分批开（`extends` 共享、`include` 分范围），别半开半关。

## 🧠 ESLint 的配置是项目根的 `eslint.config.js`，导出配置对象数组  
`TOOL-67` · 建议 · eslint-docs ESLint 文档 / Configure / Configuration File Resolution

根目录是 `eslint.config.js`，但内容是 `module.exports = { rules: {...} }`（单个对象）；或者写成 `export default { rules: {...} }`，ESLint 报配置不是数组。另一种体征是配置看起来生效了一半——前面的对象把规则关了，后面的对象没再开，因为顺序反了。

**修**：写 `export default [ { files: ['**/*.{js,ts}'], rules: {…} }, { ignores: ['dist/'] } ]`：每个对象一段职责，顺序从通用到具体。文件名从 `eslint.config.js` 起按 `.mjs` → `.cjs` 依次尝试，都没有就往上一级目录找——所以在子目录里跑命令时，生效的可能是父级那份。

## 🧠 旧 `.eslintrc` 在 v9 默认不加载，不是「已删除」  
`TOOL-68` · 建议 · eslint-docs ESLint 文档 / Configure / Migration Guide

仓库根有 `.eslintrc.json` / `.eslintrc.js`，没有 `eslint.config.js`；`npx eslint .` 不报错也不报任何问题（因为它用默认配置在跑）；`eslint --print-config <file>` 出来的规则与 `.eslintrc` 里写的对不上。另一种体征是 CI 里固定了旧版 ESLint，本地却装了 v9，两边行为不一致。

**修**：选一条路走：往上迁——把 `.eslintrc` 的 `extends`/`rules` 拆成 `eslint.config.js` 数组里的对象；或者暂时回退——设环境变量 `ESLINT_USE_FLAT_CONFIG` 为 `false`，让它继续读旧文件，同时把 ESLint 版本钉住。迁移期的混合写法（平配置里再 `extends` 旧配置）需要兼容层，不在 v9 默认能力里。

## 🧠 `ignores` 单独成一个配置对象，才是全局忽略  
`TOOL-69` · 建议 · eslint-docs ESLint 文档 / Configure / Globally ignoring files with ignores

`export default [{ files: ['**/*.js'], rules: {…}, ignores: ['dist/'] }]`——`dist` 还是被 lint；或者两条配置各写一份 `ignores`，改了一条忘了另一条，同一目录在一处被排除、在另一处照样扫。另一种体征是目录排除写成 `'dist/'` 却配在非全局对象上，加不加末尾斜杠都不起作用。

**修**：把整目录排除抽成数组里的一个独立对象 `{ ignores: ['dist/', 'coverage/'] }`，放在靠前的位置；只想对某类文件放宽规则时，那个 `ignores` 留在对应对象里，别指望它也全局生效。新版还提供了 `globalIgnores()` 辅助函数专门表达这件事，语义写在函数名上，读起来不会歧义。

## 🧠 `files`/`ignores` 用 minimatch，相对配置文件所在目录求值  
`TOOL-70` · 建议 · eslint-docs ESLint 文档 / Configure / Specifying files and ignores

pattern 写成 `['./src/**/*.ts']` 或 `['src/*.ts']` 却怎么都不匹配（少了 glob 深度或多了 `./`）；在 `packages/web` 下跑命令，规则套到了仓根的文件上；或者为了排除一类文件写了两条互相打架的 pattern，其中一条用了 `!`、另一条用 `ignores` 数组，语义混着来。

**修**：pattern 从配置文件所在目录起算，写纯相对 glob（`**/*.tsx`、`src/**/*.ts`）；要排除的用 `!` 前缀写进 `ignores`，别在 `files` 里用否定。核对方式：`npx eslint --print-config <目标文件>` 看最终匹配到的配置，比盯 pattern 猜快。用 `--config` 指定了别的配置文件时，记得基准会换成当前工作目录。

## ⚙ 中文正文不做行尾悬挂  
`CLREQ-07` · 建议 · clreq 6.1.3 Hanging punctuation at line end（p.77）

正文右缘探出一个在版心之外的「，」或「。」，其他行都在版心内，右缘出现单点凸起、下一条水平线被戳破。

**修**：不要给正文加 hanging-punctuation: allow-end；行末标点改用挤压处理（text-spacing-trim，落地需确认支持）。

## ⚙ 行距取字高的五成到一倍  
`CLREQ-12` · 建议 · clreq 7.1.1.5 Considerations when designing the type area（p.115）

行与行之间能塞下一整行字（line-height 2.2 以上），段落发飘、眼球回行找不到起点；或行几乎相贴，中文笔画密，扫读时串行。

**修**：正文 line-height 取 1.5 到 2.0（1.5 约对应行距 50%，2.0 对应 100%；应用值，非 clreq）；行短往下取、行长长的桌面正文往上取，别全站一个值。

## 🧠 中文正文混排仍用中文标点  
`CLREQ-14` · 建议 · clreq 4.1 Characters & encoding（p.23）

中文句子以「.」或「,」收尾，间隔只有半个字，整段右缘因此偏紧；长段里的引号是键盘直出的 "，与中文引号混在一篇里。

**修**：中文正文的句号、逗号、顿号、破折号、省略号一律用全角中文标点；与公式、代码并列的科技文本另定体例，但不要在一篇里混两套。

## 🧠 疏排用于标题图说与儿童读物  
`CLREQ-20` · 建议 · clreq p.95

正文段落被加了均匀字距，中文读起来字与字断开，像排字没对齐。

**修**：正文回到密排（letter-spacing: normal）；只在短文本上按固定量加字距。原书列的是印刷场合——字数不同的报头、图表题注、短诗、以儿童为主要读者的出版物（p.95）；对应到网页是短标题、图说、亲子/儿童读物这类短文本，**这层对应是我们的判断，原书没有谈网页**。

## 🧠 强调词不带标点  
`ETS-06` · 建议 · the-elements-of-typographic-style p.60 / Rhythm & Proportion

一段里「注意：」加粗成「**注意：**」；粗体短语末尾的句号也被拉粗；行内强调让整行字重忽轻忽重。

**修**：加粗范围只覆盖实词，标点与空格保持常规字重；用 `font-weight` 只包住文字节点，不让标点进入标签。

## 🧠 以留白而非字号立威  
`ETS-07` · 建议 · the-elements-of-typographic-style p.61 / Structural Forms & Devices

章节封面标题占满整行、上下几乎没有空白；每屏都在用最大的字；正文与标题挤在一起。

**修**：先把标题周围的空白加倍，再考虑是否要放大字号；用位置（留白、居中、缩进）与字重建立层级，字号只做最后一步。

## 🧠 有标题的首段顶格起排  
`ETS-08` · 建议 · the-elements-of-typographic-style p.63 / Structural Forms & Devices

每个小标题下的第一段也缩进两字；全站段落既有缩进又有段间距；读者把缩进读成「另一节」。

**修**：标题后的第一段顶格；只有连续段落之间才用缩进或段间距，两者选一套，不要同时用。

## 🧠 先只用一个字体家族  
`ETS-10` · 建议 · the-elements-of-typographic-style p.102 / Choosing & Combining Type

页面里出现三种以上字族；中英文各用一套且风格打架；标题用展示体、正文用衬线、说明用第三套无衬线，没有任何关联。

**修**：先用一个可变字体或一个有多字重的家族，靠字号、字重、字距、大小写建立 3–5 级层级；确实需要第二家族时，选一个有明确对照关系的（同骨架的衬线/无衬线）。

## 🧠 版心用上下限而非精算  
`ETS-13` · 建议 · the-elements-of-typographic-style p.145 / Shaping the Page

断点表里有七八个精算宽度；相邻断点只差几十像素；为了对齐比例牺牲了内容需要。

**修**：设一个最小宽度与一个最大宽度，中间用流式；只在排版真正崩掉的地方加断点，而不是在比例表好看的地方加。

## 🧠 页面比例如同音程选协和  
`ETS-14` · 建议 · the-elements-of-typographic-style p.160 / Shaping the Page

栏宽、边距、图片高度各自独立取值；改设计时每次都要重新试数；版心宽高比说不出是什么。

**修**：先选一个比例作为基准（可来自内容：文本块、图片尺寸），把栏宽、边距、图文块尺寸都从这一个基准派生；派生关系写进文档，改基准即全局联动。

## 🧠 两端对齐按段落算，不按行算  
`ETS-17` · 建议 · the-elements-of-typographic-style p.192 / The State of the Art

两端对齐的段落里，有的行字距明显松、有的明显紧；改成左对齐后这种「花」立刻消失；换行位置总在最后几个词处被迫调整。

**修**：能用左对齐就用左对齐；必须两端对齐时，选用支持段落级断行优化的排版路径（或手工调整最差的那几行），不要只靠逐行拉伸。

## 🧠 屏幕正文选低对比字体  
`ETS-18` · 建议 · the-elements-of-typographic-style p.193 / The State of the Art

用细体 Didone 做 14px 正文；小字号下反白文字糊成一团；正文里笔画最细处几乎消失。

**修**：正文用 x-height 较大、笔画均匀的字体，字号与字重给足（见 `TYPO-04`）；高反差字体只留给大标题与展示性文字。

## ⚙ 字号阶梯底部密、顶部疏  
`RU-TY-01` · 建议 · refactoring-ui p.103 / Establish a type scale

字号集合是 12 / 16 / 20 / 24 这种等差序列——正文区找不到 14px 这样的中间档，而 h1 位置同时摆着 44px 与 48px 两个几乎一样的值：底部太疏、顶部太密。

**修**：把正文段的档位做密（在 12–18px 区间每 2px 留一档），把标题段的档位做疏（24px 以上每档至少跳开 6px），删掉只差 1–2px 的标题档。（应用值，非原书）

## ⚙ 行高与字号成反比  
`RU-TY-04` · 建议 · refactoring-ui p.125 / Line-height is proportional

全站一条 `line-height: 1.5` 继承到所有字号：48px 标题上下各空出一大片、像两段，而 12px 的说明文字仍然挤在一起。

**修**：按字号分档写行高：正文 1.5–1.6；12–13px 小字 1.6–1.7；30px 以上标题 1.1–1.2；超大标题取 1。（这一组分档数值是应用值，非原书）

## 👁 混排字号按基线对齐  
`RU-TY-05` · 建议 · refactoring-ui p.119 / Baseline, not center

卡片左上大标题配右上小操作链接，容器用 `align-items: center`，小字的视觉重心浮在大字中线附近，两段文字像没坐在同一条线上；字号越接近，这种错位越刺眼。

**修**：把行容器从 `align-items: center` 改成 `align-items: baseline`；行内元素用 `vertical-align: baseline`。图标这类没有基线的元素单独对齐，不要拖累文字行。

## ⚙ 全大写文本要加字距  
`RU-TY-06` · 建议 · refactoring-ui p.134 / Use letter-spacing effectively

12px 的 uppercase 小标签（eyebrow、表头、按钮）字母挤成一团，字母之间的缝隙比小写时还窄，读起来像一长串方块。

**修**：给 `text-transform: uppercase` 的元素单独加 `letter-spacing`（如 .05em–.1em，该区间为应用值，非原书），并且只把它用在一两个词的短标签上，不要用在句子级文本。

## 🧠 相对字号 = 目标 ÷ 上下文  
`RWD-03` · 建议 · responsive-web-design p.27 / Ch.2 The Flexible Grid

设计稿 24px 的标题写成 `24em`；嵌套列表每层字号翻倍；同一个类在不同容器里字号不一致且没人说得清为什么。

**修**：先确认父元素的计算字号，再做除法；标题这类可能被放进不同上下文的元素，改用 `rem`（相对根字号）以避开分母漂移。

## 🧠 行长拉长，行高要跟着加  
`TYPO-01` · 建议 · on-web-typography p.99 / Ch.5 Measure and line-height

双栏博客的正文列被拉得很宽，行高还是从 body 继承来的那一条；读者换行时回头找行首，或者不小心把同一行读了两遍。把窗口缩窄、行长变短之后，同样的行高又显得松散。

**修**：把行长与行高写在同一个决策里：给正文列限宽时顺手调行高——行长在 65 字符附近配 1.5，行长上到 85 字符配 1.6–1.7；窄栏（45 字符以内）可以把行高收到 1.4 以下。（这几组数值为应用值，非原书；原书只给方向。）

## 👁 小屏行短，行高可收到 1.2–1.3  
`TYPO-03` · 建议 · on-web-typography p.120 / Ch.6 Responsive typography

手机上正文还是桌面那条 1.5，一行只放得下二十来个字，段落看起来像被拉开的一串单行；一屏读不到两三句，读者要不停滚动，而桌面同样的行高在长行上刚刚好。

**修**：在窄断点里覆盖行高：`@media (max-width: 40em) { body { line-height: 1.3 } }`，把桌面那条 1.5 收下来。（40em 断点为应用值，非原书。）收完要目视复核上下伸部有没有顶到一起，字体 x-height 大时 1.3 可能已经太紧。

## ⚙ 正文基准 16–18px，别搬印刷点数  
`TYPO-04` · 建议 · on-web-typography p.97 / Ch.5 Type size

正文 13px，一屏塞进五六十行；读者要么凑近屏幕，要么把浏览器缩放调大才看得清，长文读到第三屏开始串行。

**修**：把正文基准提到 16px 或 18px（原书两个值都算对，长文取 18px），并让字号阶梯整体随之上移一档，别只改正文一处；小屏不要因为空间紧张把基准压回 13px。

## ⚙ 基准字号用 em / rem / 百分比  
`TYPO-05` · 建议 · on-web-typography p.97 / Ch.5 Type size

`html { font-size: 16px }` 写死之后，用户把浏览器默认字号从 16 调到 20，全站正文纹丝不动；换成百分比基准后，同一操作会让全站等比放大。

**修**：把 `html` 上写死的 px 基准换成 `html { font-size: 100% }`（跟随浏览器默认字号），阶梯各档仍用 rem 表达；确需钉死的图标按钮字号才保留 px。

## ⚙ 标题字号从正文的 2–3 倍起  
`TYPO-06` · 建议 · on-web-typography p.103 / Ch.5 Headlines

h1 只比正文大一点点，标题与正文挤在同一视觉档位；读者要靠位置和字重才认出这是标题，扫读时先把它跳过去，读完标题还要再回头确认这是不是标题。

**修**：把标题字号从「正文 +4px」改成「正文 ×2 或 ×3」：正文 18px 时 h1 取 36px 或 54px 起跳，副题在两者之间取一档，再按排布收。（18 / 36 / 54 为应用值，非原书；原书举的例是正文 12px、标题 32px。）

## 🧠 大字号撑得住轻字重  
`TYPO-07` · 建议 · on-web-typography p.69 / Ch.4 Choosing and pairing typefaces

32px 的 h1 用了 700，笔画糊成一块，眯眼缩小看只剩三条墨杠；把它降到 500 或 400 后，层级靠尺寸与留白反而更清楚，页面也安静下来。

**修**：大标题把字重往下调一档：700 → 500（或 400），字号差保持不变，正文不动。字体没有中间档时，先在家族里找 500 这类真字重，别让浏览器合成假粗。

## ⚙ 同族两三个字重就够撑层级  
`TYPO-08` · 建议 · on-web-typography p.91 / Ch.4 Start with one and build outward

设计里同时开着五档字重：没人分得清中间两档的差别，组件库把 400 与 500 混用，同一层级的标题在两页里出现两种粗细，评审时被当成 bug 反复提。

**修**：把字重收敛到三档：正文 400、次级信息 500 或 600、标题 700；其余档从系统里删掉，需要更强对比时改字号、颜色或留白，而不是再上一档字重。

## 🧠 层级可以靠字重、字距、对齐  
`TYPO-09` · 建议 · on-web-typography p.102 / Ch.5 Headlines

一页里从 12px 到 64px 有九档字号，相邻两档常常只差 2px，读者分不出相邻层级；全站字重只有一种、行距只有一种，所有层级都靠尺寸顶，版面像被拉伸的目录。

**修**：给某一级标题配一组非字号手段：h3 用 600 字重 + 全大写加字距（或固定的对齐差），字号降一档；同一层级只用同一组手段，别把字重、字距、对齐混着叠。
