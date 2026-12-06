<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# 前端设计规则（自动生成，勿手改）

> 源：`references/atlas/` · 内容指纹 b835db67
> 每条都带出处页码；与你的直觉冲突时，以条目为准，不要自行发挥。

## 使用顺序

1. **先定这一屏要解决的一条流程**（`RU-ST-01`）：用户从哪进、看到什么、点哪个、然后发生什么。先写流程，再定布局；外壳（导航、页脚）可以晚些再画，书里没有指出它们有问题。
2. **再读建议**（下面第一节）：它们决定「做成什么样」，按情境取舍，不是硬性规定。
3. **最后过约束**（第二节）：约束只负责不让你出错，不负责让设计变好。

## 一、建议（决定做成什么样）

共有 **314 条**建议，按任务分组在 `references/packs/`，逐条在 `references/rules/<域>.md`。
**只读本文件就开工是无效的**：本文件只有 P0 清单，不含「做成什么样」。
动手前先读 `skills/frontend-design/SKILL.md`，按它的路由装 1–3 个模块技能，再按模块目录挑条目。

## 二、硬约束（不许出的错）


### 无障碍

- [MUST/P0] 浏览器默认的焦点样式可以被替换，但绝不能只删掉而不提供替代。（`IDP-01`）
- [MUST/P0] 只想隐藏视觉呈现、仍要读屏播报的文字，不能用 display:none、visibility:hidden、height:0 或 width:0 来藏——那会把它在视觉和听觉上一起抹掉。（`IDP-03`）
- [MUST/P0] 所有交互元素都应带有可访问名称，否则辅助技术无法解释并播报它是什么。（`IDP-05`）
- [MUST/P0] 页面上的按钮应当用 `<button>` 元素实现；用 div 或 span 加点击事件拼出来的按钮不可聚焦，也不能用键盘操作。（`IDP-14`）
- [MUST/P0] 每个输入控件都要有关联的 `<label>`：用 `for` 指向控件的 `id`，或把控件包在 `label` 里；`for` 与 `id` 的字符串要一致，id 应当唯一。（`IDP-16`）
- [MUST/P0] 表单控件在 HTML 里的顺序要与屏幕上一致；不要用 CSS 把它们挪到别的位置。（`USWDS-02`）
- [MUST/P0] 页面内容不得包含每秒超过三次的闪烁，除非它同时低于通用闪光阈值（够暗，或闪烁面积够小）；饱和红色闪烁另有更严的判定，必须单独复核。（`WCAG-08`）

### 颜色

- [MUST/P0] 正文（约 18px 以下）与其背景的对比度至少 4.5:1，较大文字的对比度至少 3:1。（`RU-CL-05`）

### 组件

- [MUST/P0] placeholder 不能独自承担字段标签的职责，只能用来提供补充信息。（`IDP-17`）

### 文案

- [MUST/P0] 每个链接的文字应当在脱离上下文后仍然说明它指向哪里——读屏会把链接单独聚成列表，只说「了解更多」「Buy Now」等于没有标签。（`IDP-21`）

### 数据可视化

- [MUST/P0] 条形图的数值轴要从零开始。眼睛比较的是条形的端点，轴不从零起就会得到虚假的视觉对比。（`DATA-01`）

### 动效

- [MUST/P0] 屏幕闪烁不超过每秒三次；超过这个阈值，有可能诱发癫痫。（`MOTION-14`）

### perf

- [MUST/P0] 把 LCP 当硬预算：首屏最大内容必须在页面开始加载后的 2.5 秒内绘制。首屏图片的加载与渲染不能靠「晚点再加载」来赌。（`IMO-18`）

### 排版

- [MUST/P0] 点号（逗号、句号、顿号、分号、冒号、问号、叹号）、结束引号、结束括号、结束书名号、连接号、间隔号、分隔号不应出现在行首；开始引号、开始括号、开始书名号不应出现在行尾。（`CLREQ-04`）

## 三、其余约束（按域查，不常驻）

另有 **181 条 P1** 与 **220 条 P2** 约束，都写在 `references/packs/<域>.md` 里：

- 无障碍（79）→ `references/packs/a11y.md`
- 文案（71）→ `references/packs/copy.md`
- 组件（63）→ `references/packs/component.md`
- tools（52）→ `references/packs/tools.md`
- 排版（39）→ `references/packs/typography.md`
- 数据可视化（32）→ `references/packs/dataviz.md`
- 布局（19）→ `references/packs/layout.md`
- 动效（16）→ `references/packs/motion.md`
- 设计系统（8）→ `references/packs/system.md`
- 图标（7）→ `references/packs/icon.md`
- 颜色（5）→ `references/packs/color.md`
- 间距（5）→ `references/packs/space.md`
- perf（4）→ `references/packs/perf.md`
- 纵深与阴影（1）→ `references/packs/depth.md`

**做哪一屏，就先读对应的 pack；本文件只保证不犯 P0 的错。**

## 四、怎么自查

改完之后逐条对照体征：`references/tells/catalog.md`；能脚本查的先跑 `node scripts/scan.mjs <文件>`。
发现条目里没写的情况，不要自己发明规则，回头查 `references/atlas/<域>/<ID>.md` 的《证据与边界》——那里有原话与页码。