# 复核批次 16/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## MOTION-04 · 短于 100ms 就来不及被看见

`motion` · constraint · P1 · `designing-interface-animation`

**断言**：短于 0.1 秒（100ms）的动效根本来不及被感知——比这更短，就等于没有动画。

> "we can conclude that animations should all be more than 0.1s (100ms) to be perceived at all" —— p.74

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-05 · 界面动效的建议上限是 500ms

`motion` · constraint · P1 · `designing-interface-animation`

**断言**：界面动效的建议上限是 500ms（0.5 秒）；再长，用户就会开始觉得慢。

> "the suggested upper limit for interface animation durations is 500ms (or 0.5s)." —— p.75

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-10 · 动效必须有目的

`motion` · constraint · P1 · `designing-interface-animation`

**断言**：界面动效的第一条规则是：每个动效都必须有一个存在的理由，而且这个理由要能挂到一个设计结果上。

> "The very first rule of interface animation is that all interface animations must have a purpose for being there." —— p.63

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-13 · 大幅位移要能关掉动效

`motion` · constraint · P1 · `designing-interface-animation`

**断言**：位移动效覆盖大片视觉范围时，应当提供一个关闭或减弱动效的选项。

> "large amounts of movement that cover a lot of visual ground" —— p.235
> "consider offering an option to turn off, or reduce, the amount of motion" —— p.235

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-15 · 超过五秒要能暂停

`motion` · constraint · P1 · `designing-interface-animation`

**断言**：任何超过五秒的移动、闪烁或自动滚动，都要提供暂停与播放控制。

> "Add pause controls on animations longer than five seconds." —— p.239

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## MOTION-16 · 只动高性能属性

`motion` · constraint · P1 · `designing-interface-animation`

**断言**：浏览器最擅长动的属性是 opacity、scale、rotation，以及用 transform 做的位移；动效应当尽量只用这几类。

> "Browsers are particularly efficient at animating opacity, scale, rotation, and position (when done with transforms)." —— p.77
> "Stick to these properties to set your animations up for the best performance results from the start." —— p.77

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-CL-06 · 颜色不能是唯一编码

`color` · constraint · P1 · `refactoring-ui`

**断言**：颜色不能是传达信息的唯一手段；它可以用来支持设计已经表达的内容，也可以用来做装饰与氛围，但不能独自承载信息。

> "Always use color to support something that your design is already saying; never use it as the only means of communication." —— p.168
> "The redundant encoding helps a user visually separate the three data groups." —— p.314
> "The key is not to use colour alone to convey the message, but to use it in conjunction with other identifiers." —— p.65

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-SP-01 · 补到不难看为止，只得最低留白

`space` · constraint · P1 · `refactoring-ui`

**断言**：用「看着挤就补一点」的方式加留白，元素只会得到「不至于明显难看」所必需的最低留白量。

> "elements are only given the minimum amount of breathing room necessary to not look actively bad" —— p.67

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-SP-03 · 组外间距要大于组内间距

`space` · constraint · P1 · `refactoring-ui`

**断言**：凡是用间距把一组元素连起来，都要保证组外间距大于组内间距。

> "always make sure there’s more space around the group than there is within it" —— p.99

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-SP-04 · 尺度里任意两档至少差 25%

`space` · constraint · P1 · `refactoring-ui`

**断言**：尺度里任意两个值之间的差距，都不应小于约 25%。

> "make sure no two values in your scale are ever closer than about 25%" —— p.72
> "For a system to be truly useful, it needs to take into consideration the relative difference between adjacent values." —— p.71

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-TY-02 · 字号用 px 或 rem，不用 em

`typography` · constraint · P1 · `refactoring-ui`

**断言**：字号（尤其是字号阶梯里的字号）应该用 px 或 rem 定义，别用 em——em 相对当前字号换算，嵌套元素算出来的字号往往不在阶梯上。

> "Stick to px or rem units — it’s the only way to guarantee you’re actually sticking to the system." —— p.107

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RU-TY-03 · 长文段落每行 45–75 字符

`typography` · constraint · P1 · `refactoring-ui`

**断言**：为获得最好的阅读体验，段落宽度应能容纳每行 45 到 75 个字符。

> "make your paragraphs wide enough to fit between 45 and 75 characters per line" —— p.114
> "A width of 20-35em will get you in the right ballpark" —— p.114

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-01 · 注册墙推到最后一刻

`component` · constraint · P1 · `designing-social-interfaces`

**断言**：只有在用户接下来要做的事必须被保存或归属时才要求注册，例如要保存刚做好的作品；注册发生在探索流程的最后一刻，而不是进门时。

> "Require registration at the last possible moment in the users’ process of exploring the site" —— p.89

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-02 · 资料逐字段设可见范围

`component` · constraint · P1 · `designing-social-interfaces`

**断言**：资料里的每一项都由用户自己决定谁可见——所有人、仅成员还是仅自己，而不是整页只有公开一种状态。

> "Let your users decide who sees what parts of their profiles" —— p.143

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-03 · 署名回显只给名字和头像

`component` · constraint · P1 · `designing-social-interfaces`

**断言**：在发布框旁回显「你将以此身份发言」时，只显示展示名与头像；年龄、性别、地点留在公开资料页，不回显。

> "Limit the identity information to the display name and display image" —— p.169

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-04 · 在场状态别用交通灯三色

`color` · constraint · P1 · `designing-social-interfaces`

**断言**：在场状态不要用红、绿、黄三色去区分：可用能对上「行」，而忙、离线、闲置三种都等于「停」，三色四态从一开始就错位。

> "Studies show that traffic-light colors (red, green, amber) don’t map well to these choices" —— p.197

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-05 · 每条内容身边都有举报入口

`component` · constraint · P1 · `designing-social-interfaces`

**断言**：用户生成的内容旁必须有举报通道，把不当内容交到版主或站点负责人手上。

> "Provide a mechanism for users to report (or “flag”) abuse or inappropriate posts to the moderator or site owner" —— p.390

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-06 · 显示出来的数字都会变成绩分

`component` · constraint · P1 · `designing-social-interfaces`

**断言**：任何被追踪并显示出来的数字都会变成绩分——不管是点赞数、浏览量还是等级分。

> "any number you track and display, any metric, becomes a score" —— p.241

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-07 · 开站只开三个话题

`component` · constraint · P1 · `designing-social-interfaces`

**断言**：新讨论区起步只开一个主话题、一个置顶欢迎帖，必要时再加一个帮助帖，其余等有人明确要了再分。

> "Create one main topic, a pinned (permanently on top) welcome topic, and perhaps a separate help topic, but nothing else" —— p.514

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-08 · 帖子默认倒序

`component` · constraint · P1 · `designing-social-interfaces`

**断言**：帖子列表默认按时间倒序呈现，新内容在前。

> "Present posts in reverse chronology" —— p.323

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-09 · 改稿不顶帖

`component` · constraint · P1 · `designing-social-interfaces`

**断言**：编辑旧帖后，只在主屏、索引与归档里标出「已更新」，不把它挪回时间流顶部。

> "the post has been updated without moving the post in the time stream" —— p.324

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-10 · 低分评论默认折叠

`component` · constraint · P1 · `designing-social-interfaces`

**断言**：低于评分阈值的回复在讨论串里默认不展开，但读者仍能手动展开，或调整阈值。

> "only comments above a rating threshold are displayed automatically in the thread" —— p.523

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-13 · 建群说清是「被邀请」还是「已被加入」

`copy` · constraint · P1 · `designing-social-interfaces`

**断言**：一个人拉人建群时，界面要讲清这些人是被邀请，还是已经被直接加进群。

> "alert users that they either are invited or are automatically in the group" —— p.493

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-14 · 删帖要给理由

`copy` · constraint · P1 · `designing-social-interfaces`

**断言**：移除评论时必须说明原因，并确认这个处理落在站规范围之内。

> "When comments are removed, be clear about the reason and make sure it falls within the guidelines for the site" —— p.370

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-16 · 举报回执不许诺具体动作

`copy` · constraint · P1 · `designing-social-interfaces`

**断言**：举报提交后的成功提示不能许诺会采取某一具体措施。

> "Submission of the form should generate a success message that does not promise any specific action" —— p.526

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-17 · 规则页要好找、写得死清

`copy` · constraint · P1 · `designing-social-interfaces`

**断言**：社区界面里必须有一份好找、表述明确的成文规则——原书把它列为社区界面的基础构件之一。

> "a published set of guidelines that is easy to find and crystal-clear" —— p.513

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-19 · 过滤他，但别让他知道

`component` · constraint · P1 · `designing-social-interfaces`

**断言**：过滤某人时，仍让他自己看到自己发的内容，只是别人看不到——这样他不会察觉后另开账号。

> "Allow the “bozo” to still see his message in context even when others won’t see it" —— p.489

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-20 · 公开群要留一块给非成员看

`component` · constraint · P1 · `designing-social-interfaces`

**断言**：公开群应出现在搜索结果里，并开放一部分内容给非成员看，以促成加入。

> "Public groups should show up in search results and have a minimum amount of content that is viewable by the public" —— p.493

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-07 · 只有 `VITE_` 前缀的变量进客户端

`tools` · constraint · P1 · `vite-docs`

**断言**：客户端代码里只能读到以 `VITE_` 为前缀的环境变量；其余变量留在构建进程里，不出现在打包产物中。

> "To prevent accidentally leaking env variables to the client, only variables prefixed with `VITE_` are exposed to your Vite-processed code." —— Env Variables

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-11 · React 19 用 `createRoot` 挂载，不再 `ReactDOM.render`

`tools` · constraint · P1 · `react-19-docs`

**断言**：React 19 的单页挂载入口用 `react-dom/client` 的 `createRoot`，不再有 `ReactDOM.render`。

> "In React 19, we're removing `ReactDOM.render` and you'll need to migrate to using [`ReactDOM.createRoot`](https://react.dev/reference/react-dom/client/createRoot):" —— Removed: ReactDOM.render

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
