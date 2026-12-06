# 复核批次 06/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## FORM-09 · 必填项越少越好

`component` · suggestion · `designing-interfaces`

**断言**：必填字段本身要尽量少；能留到以后再问的，不要在这一步设成必填。

> "clearly mark the required fields, and don’t make too many of them required" —— p.41

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## FORM-11 · 校验反馈尽量实时

`component` · suggestion · `about-face-4`

**断言**：做校验输入控件，关键是把反馈给得尽量接近实时，让用户当场发现错误、知道错在哪、知道怎么改。

> "The key to successfully designing a validated entry control is to give users generous feedback, as close to real-time as possible" —— p.646

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GBP-11 · 破折号补正文，括号作注释

`copy` · suggestion · `gb-t-15834-2011`

**断言**：插入补充信息时按「该不该读」选符号：破折号引出的是正文的一部分，读者要连着读下去；括号里一般是一般性注释，跳过也不影响理解。界面里补一个条件、范围、单位，通常用括号；改口、转折、解释前因，用破折号。

> "破折号用于表示比较重要的解释说明，这种补充是正文的一部分，可与前后文连读；而括号表示比较一般的解释说明，只是注释而非正文，可不与前后文连读。" —— p.23

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GDS-02 · 写用户要做什么，不写机构管它叫什么

`copy` · suggestion · `gds-style-guide`

**断言**：处罚、状态、审核结果这类事，先说用户要做什么、会遇到什么（扣分、上法庭、交钱），不要用机构内部给这件事起的名字；只有证据显示用户在搜那个官方名时，才把官方名写出来。

> "Describe what the user might need to do, rather than what government calls a thing." —— A–Z 词条：fine / p.5

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GDS-03 · 法律内容也用平实语言

`copy` · suggestion · `gds-style-guide`

**断言**：法律、条款、政策说明不是「必须端着写」的例外，仍然用平实语言，把复杂信息简单呈现出来。

> "Legal content can still be written in plain English." —— A–Z 词条：Legal content / p.7

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GDS-06 · 术语不是行话

`copy` · suggestion · `gds-style-guide`

**断言**：专业术语不等于要删掉的行话：该用就用，要处理的只是它第一次出现时读者还不懂的问题。

> "Use technical terms where you need to. They’re not jargon." —— A–Z 词条：technical terms / p.16

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GDS-09 · 标签要写明是分类

`copy` · suggestion · `gds-style-guide`

**断言**：当一个词既是分类标签又像普通形容词时，把「这是分类」写出来（「被标为 Official 的信息」），别让它读成一般描述。

> "‘information classified as Official’ rather than ‘Official information’" —— A–Z 词条：Security classifications / p.13

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GOVUK-01 · 错误信息复用问题里的词

`copy` · suggestion · `govuk-design-system`

**断言**：错误信息要复述问题（或字段标签）里的词，让人一眼看出它在说哪一栏；页面顶部的错误汇总与字段旁的句子用同一句。

> "Error messages should directly include language from the question or fieldset label." —— GOV.UK / Error message

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GOVUK-02 · 按钮文字要预告后果

`copy` · suggestion · `govuk-design-system`

**断言**：按钮文字不仅写动作，还要让人预知后果：这一下按完，填的东西存不存、下一步去哪，都要能从按钮上读出来。

> "Write button text in sentence case, describing the action it performs." —— GOV.UK / Button

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GOVUK-03 · 一种错，一句话

`copy` · suggestion · `govuk-design-system`

**断言**：错误信息要具体到一种出错状态；「发生错误」「此字段必填」这类万能句不算错误信息。

> "General errors are not helpful to everyone. They do not make sense out of context." —— GOV.UK / Error message

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GOVUK-04 · 别把内部术语甩给用户

`copy` · suggestion · `govuk-design-system`

**断言**：面向用户的文案里不出现内部术语、错误码、系统状态名；把内部的说法翻成用户视角的、他能做的事。

> "technical jargon like ‘form post error’, ‘unspecified error’ and ‘error 0x0000000643’" —— GOV.UK / Error message

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## GOVUK-05 · 标签短、直接、不加冒号

`copy` · suggestion · `govuk-design-system`

**断言**：字段标签要短、直接，结尾不加冒号；标签本身就是那个问题，不必再套「请输入……」的引导语。

> "They should be short, direct and written in sentence case. Do not use colons at the end of labels." —— GOV.UK / Text input

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## HIG-01 · 按钮和链接写动词，不写气氛

`copy` · suggestion · `apple-hig`

**断言**：按钮与链接的文字，几乎总是用动词最好，直接说明按下去会发生什么；主动语态优先，别用氛围词代替动作。

> "When labeling buttons and links, it’s almost always best to use a verb." —— HIG / Writing

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## HIG-02 · 先说最重要的，一屏一件事

`copy` · suggestion · `apple-hig`

**断言**：先想清这一屏的目的是什么，把最重要的信息放最前面；一屏想说的意思不止一个，就拆到多屏去说。

> "Pay attention to the order of elements on a screen, and put the most important information first." —— HIG / Writing

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## HIG-03 · 删到删不动为止

`copy` · suggestion · `apple-hig`

**断言**：界面文案要删到删不动为止：每个词都能说出它为什么在；能少一个词就少一个词，写不清时读出声听一遍。

> "Check each word to be sure it needs to be there. If you can use fewer words, do so." —— HIG / Writing

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## HIG-04 · 错误信息要给一条出路

`copy` · suggestion · `apple-hig`

**断言**：每条错误信息都要说清「怎么改」，并且不指责用户：描述现状不够，要给出下一步动作。

> "avoid blame, and be clear about what someone can do to fix it" —— HIG / Writing

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## HIG-06 · 空白页必须给下一步

`copy` · suggestion · `apple-hig`

**断言**：空白页不能只报「暂无数据」：要说清为什么空、能做什么，并尽量给一个可点的按钮或链接。

> "Provide clear next steps on any blank screens." —— HIG / Writing

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## HIG-07 · 开关的解释只写打开后会怎样

`copy` · suggestion · `apple-hig`

**断言**：开关型设置的说明只写「打开后会怎样」，不必再写「关掉后会怎样」；标签本身要尽量直白，不够清楚时才补一句解释。

> "Describe what it does when turned on, and people can infer the opposite." —— HIG / Writing

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-01 · 搜索与浏览要能互相切换

`layout` · suggestion · `information-architecture`

**断言**：当用户的查找是「摘浆果」式的多轮迭代——搜一点、看看再搜一点——架构必须让搜索与浏览随时互相切换，而不是两条互不相通的路。

> "If the berry-picking model is common to your users, you’ll want to look for ways to support moving easily from search to browse and back again." —— p.69

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-02 · 异质内容别硬套一套分类

`layout` · suggestion · `information-architecture`

**断言**：当内容在粒度、格式、类型上高度混杂时，硬推一套放之四海的分类体系通常是错的——那是简化，不是统一。

> "It is difficult and often misguided to attempt a one-size-fits-all approach to the organization of heterogeneous content." —— p.123

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-03 · 模糊组织方案往往更值

`layout` · suggestion · `information-architecture`

**断言**：主题类的「模糊」组织方案（按概念、任务、话题分）更难设计也难维护，但对用户的价值往往超过精确方案（按字母、日期分），值得付这份成本。

> "While ambiguous organization schemes require more work and introduce a messy element of subjectivity, they often prove more valuable to the user than exact schemes." —— p.131

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-04 · 混合方案只在浅层成立

`layout` · suggestion · `information-architecture`

**断言**：在同一层级里混用多种组织方案（按主题 + 按时间 + 按人群），只有浅层成立；一旦用它组织深层的大量内容，就会失效。

> "In other words, shallow hybrid schemes are fine, but deep hybrid schemes are not." —— p.137

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-05 · 层级压在两三层以内

`layout` · suggestion · `information-architecture`

**断言**：层级深度要压在两到三级以内：需要点三次以上才能到达的内容，用户可能直接放弃并离开。

> "If users are forced to click through more than two or three levels, they may simply give up and leave your website." —— p.143

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-06 · 会增长的信息空间要宽而浅

`layout` · suggestion · `information-architecture`

**断言**：预期会持续增长的信息空间，应优先做成「宽而浅」的层级，而不是「窄而深」。深结构在增长时会逼你重构导航。

> "For new information environments that are expected to grow, you should lean toward a broad-and-shallow rather than a narrow-and-deep hierarchy." —— p.143

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-08 · 精确方案只服务已知项查找

`layout` · suggestion · `information-architecture`

**断言**：字母、时间、地点这类「精确」组织方案只适合已知项查找——用户已经知道要找的那条内容叫什么。用它服务探索型需求，等于让用户先猜名字。

> "Exact schemes are best for known-item searching, when users know precisely what they are looking for." —— p.152

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-10 · 导航标签最讲一致

`copy` · suggestion · `information-architecture`

**断言**：导航标签对一致性的要求高于任何其他类型的标签：它在全站反复出现，且选项数量少，任何一处措辞不同都会立刻被看见。

> "Because navigation systems typically have a small number of options, their labels demand consistent application more than any other type of label." —— p.169

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-11 · 同类标签的具体度要齐平

`copy` · suggestion · `information-architecture`

**断言**：同一套标签系统里，各标签的具体度要大致齐平；不要在同层混入一个特别笼统和一个特别具体的标签。

> "Within a labeling system, it can be helpful to present labels that are roughly equal in their specificity." —— p.178

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-12 · 术语迥异的受众要多套标签

`copy` · suggestion · `information-architecture`

**断言**：同一批内容服务术语习惯迥异的多个受众时，应当为每个受众建独立的标签系统，即使它们描述的是完全相同的内容。

> "If each audience uses a very different terminology, you may have to develop a separate labeling system for each audience, even if these systems are describing exactly the same content." —— p.178

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-13 · 站点地图与索引分工

`component` · suggestion · `information-architecture`

**断言**：站点地图（sitemap）强化层级、鼓励探索；站点索引（site index）绕开层级、服务已知项查找。大型层级站点两者都要配，不能拿一个当另一个。

> "The sitemap reinforces the hierarchy and encourages exploration, while the site index bypasses the hierarchy and facilitates known-item finding." —— p.218

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## IA4-14 · 用分区索引切出同质内容

`component` · suggestion · `information-architecture`

**断言**：把大站切成若干更同质的内容分区，分别建索引与检索入口，可以减少「拿苹果比橘子」的混杂结果，让用户聚焦搜索。

> "The creation of search zones—pockets of more homogeneous content—reduces the apples-and-oranges effect and allows users to focus their searches." —— p.240

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
