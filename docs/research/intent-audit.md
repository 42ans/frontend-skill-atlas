# 意图审计：57 条 book 原子（RU 32 + IDP 25）

对象：`atlas/{a11y,component,color,copy,depth,layout,space,typography}` 中证据带 `p.NNN` 的 57 条（`copy/` 下 HIG/GOVUK/DS 是 guideline，不在本次范围）。
方法：每条读该页及前后各一页；按范围 / 强度 / 方向 / 后果四问判；引文逐字核对；只判语义，不计措辞风格。`extracts/` 只当资料。

## 结论
- 实质跑偏 **2** 条（IDP-15、RU-CL-06）；轻度 **6** 条；其余 **49** 条干净。
- 最严重：IDP-15 把书里的**反例**当成修复建议，方向反了（p.208–209）。
- 其余问题集中于「比较级 / 经验法则 / 示例 → 硬规则」；限定条件多半被挪进《边界》，而 pack 只读断言与标题。

## 实质跑偏

### 1. IDP-15 会跳转的链接别标成按钮（p.208–209）

- 原文：p.208 先把 `<a href="/product/naked-man-in-garage" class="button">Buy Now</a>` 当作「appearance of a button, behavior links」的问题案例，再说加 `role="button"` 后 "this is deceptive and confusing for blind screen reader users and should be avoided"；p.209 紧接着："I suggest you maintain a separate call-to-action style for links which has more visual purchase than a standard link but which does not resemble a button."
- 原子：断言本身对（"行为是跳转的链接不应加 `role="button"`"），但《修复》写「要按钮外观就用 CSS 把链接画成按钮（书里给链接加 class="button" 的做法，p.208）」，《正例》也是 `<a ... class="button">`。
- 差在哪：p.208 的 `class="button"` 是作者正在诊断的对象，不是他推荐的做法；p.209 明确要求链接「不要像按钮」。原子把反例当结论，方向反了——会生成书里说会误导盲人用户的那种链接。
- 建议：删掉「画成按钮」；改成「保留链接外观；需要更强 CTA 时用 p.209 的 call-to-action 样式——比普通链接醒目，但不像按钮」。

### 2. RU-CL-06 颜色不能是唯一编码（p.168 vs p.224–233）

- 原文：p.168 "Always use color to support something that your design is already saying; never use it as the only means of communication."；p.224 "add colorful accent borders to parts of your interface that would otherwise feel a bit bland"；p.228 "Decorate your backgrounds ... add some excitement to a few of your backgrounds."
- 原子：「颜色只能用来支持设计已经表达的信息，绝不能作为唯一的传达手段。」
- 差在哪："always use color to support" 被读成「只能用来支持」；书在 p.224–233 专门教用颜色做装饰与氛围。"只能"会把装饰色一并禁掉，正是「没设计感」的方向；原子《边界》自己写「它没说颜色不能用作强调或氛围」，与断言矛盾。
- 建议：「颜色不能是传达信息的唯一手段；颜色应支持设计已经表达的内容，也可用于装饰/强调（p.224–233），但不得独自承载信息。」

## 轻度瑕疵

| ID | 原文（页） | 原子 | 差在哪 | 改法 |
| --- | --- | --- | --- | --- |
| RU-CL-01 | "if you're designing for the web, HSL should be your weapon of choice."（p.141） | 「应以 HSL 为准」+ `stance: constraint` / P2 | 断言留了「应」，元数据却升成硬约束；扫描器会把 hex 判违规，书只是建议 | 降 `suggestion`，或断言写「优先用 HSL」 |
| RU-TY-05 | "A better approach is to align mixed font sizes by their baseline"（p.119） | 「应该按基线，而不是垂直居中」 | 「更优做法」→「不要」；同页说字号差大时居中 "often won't look bad enough to catch your attention" | 写「优先基线；居中在字号差距大时未必难看」 |
| RU-DP-02 | "give that edge a slightly lighter color..."（p.177）/ "add a small dark inset box shadow..."（p.178） | 修复「不要再在下方加深色外阴影」 | 书没禁外阴影；原子《边界》自己说「也没说凹陷件不能同时带外阴影做抬升」 | 删掉禁令，或改成「书里未用外阴影；若加，别与凹陷方向打架」 |
| IDP-09 | "An effective course here is to switch focus to the title (<h3>)"（p.243） | 「应把焦点移到第一条新内容的标题」+ constraint | 「一种有效做法」→必须；「标题」是作者的选择，不是唯一解 | 断言用「可以」，或注明这是作者选的一种有效做法 |
| IDP-16 | "The standard way ... is using a <label> element, which takes a for attribute."（p.268）；p.285 的 `<label><input type="checkbox" ...> show password</label>` | 「每个输入控件都要有 label，用 for 指向 id」 | 「标准做法」→唯一；书自己用包裹式 label；《边界》「原书没讨论这种写法」不实 | 允许 for/id 或包裹式关联，删掉「必须 for」 |
| IDP-19 | "three rules of thumb" / "probably shouldn't be there"（p.274） | 「fieldset 只应在……多组字段……时使用」+ constraint | 经验法则→硬约束；还漏掉「组内只有一个字段」这条判断 | 加「通常 / 按经验」，补第二条规则 |

## 方法论观察

1. **示例当主张**（IDP-15）。引文逐字、页码正确，但它是作者树起来的反例；结论在下一段。校验器只问「这句话在不在这一页」，正好放过。
2. **比较级 / 经验法则硬化**（IDP-09、IDP-19、RU-TY-05）。"a better approach" / "an effective course" / "rules of thumb" / "probably" → 「应 / 只应 / 不要」。方向没反，强度反了。
3. **一页规则跨章推广**（RU-CL-06）。p.168 的「不能只靠颜色」被扩成「颜色只能服务信息」，与 p.224–233 的装饰色章节冲突。原子只读了 p.167–169，没读后半本。
4. **边界段擦屁股**。限定条件大多写在《边界》里（RU-TY-05、IDP-19），但 pack 编译只用 title / summary / 断言；有的边界甚至与断言相反（RU-CL-06、RU-DP-02、IDP-16）。作者看见了 nuance，却把它留在脚注。

共同根因：断言要「可执行、可识破」，写强更好用；边界成了安全阀，让强断言活下来。

**四问结果**：范围与强度是主要失分项；方向只有 IDP-15 一条真反转；《体征》普遍对得上原文的失败，没有发现拿别处失败来凑数的条目。

## 现行校验漏掉的那类错误

`verify-atoms` 证明的是「这串字出现在 p.NNN」，不证明「这句话是作者的主张」。IDP-15 的引文完全逐字、页码正确，仍然把反例当结论——漏掉的是**引文在论证里的角色**（前提 / 让步 / 反例 / 结论），而不是引文是否存在。

可机器检查（高召回，人工或 LLM 复核）：

1. **情态 lint**：所有引文（不只第一条）的 soft/hard 词 vs 断言、`stance`、title；`stance: constraint` 要求至少一条引文含 hard 标记（always / never / must / should never / don't），否则 flag。现成 `.tmp/drift.mjs` 只查第一条引文，漏 IDP-09/19。
2. **范围 lint**：引文含 "in this situation / within components / for the web / usually / as a general rule / about" 时，断言或 `scope` 必须有对应的范围/约数词。
3. **极性 lint**：抽引文与断言的动词对（use/avoid、add/remove、allow/forbid），反义对直接 flag。
4. **断言—边界矛盾 lint**：边界含「没说不能 / 不必 / 可以 / 通常」，断言含「只能 / 必须 / 不要 / 一律」→ flag。能抓 RU-CL-06、RU-DP-02、IDP-16。
5. **片段出处 lint**：《正例/修复》里的代码片段若在原页邻近窗口出现 `<!-- don't do this -->`、`should be avoided`、`deceptive`、`wouldn't work`，判为「引用了反例」，flag。IDP-15 的 `class="button"` 片段与 p.208 的 "deceptive" 同页，能抓。

不能纯机器判的：引文是论证中的哪一步（尤其是「先立反例、再给结论」的段落），必须读 p−1..p+1。可做一个 LLM 复核器，输入三页 + 断言，只问一句「这条引文是作者的主张，还是作者的反例/前提？」——这比再加格式校验有用。
