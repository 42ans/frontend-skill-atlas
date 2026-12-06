# 复核批次 10/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## RWD-18 · 真机测试不可替代

`layout` · suggestion · `responsive-web-design`

**断言**：要验证页面在某台设备上的真实表现，必须在那台设备上看——缩放浏览器窗口不能替代。

> "If you want to test how your page is going to perform on a given device, there’s no substitute for viewing it on the actual device." —— p.124

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-19 · 样式表以移动优先为默认

`layout` · suggestion · `responsive-web-design`

**断言**：样式表应以「移动优先」为默认：先写小屏的基础样式，再用 `min-width` 查询逐级增强；而不是先做桌面布局、再用查询往下压。

> "A more responsible approach to responsive design would mean building our stylesheet with “mobile first” in mind, rather than defaulting to a desktop layout." —— p.131

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## RWD-20 · 不预设设备能力

`layout` · suggestion · `responsive-web-design`

**断言**：用「移动优先」构建的模板，既保证内容可访问，也不对渲染它的设备或浏览器能力作任何假设。

> "This “mobile first” approach to building responsive templates ensures greater accessibility to our content, but doesn’t make any assumptions about the capabilities of the device or browser rendering our design." —— p.133

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-11 · 新用户先看匿名化的活动样例

`component` · suggestion · `designing-social-interfaces`

**断言**：新用户还没有人际网络时，可以给他看近期活动的样例，但对其中的人物身份要做匿名化处理。

> "For new users it might still be worthwhile to show them examples of recent activities" —— p.212

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-21 · 在场自动公开就要给隐身模式

`component` · suggestion · `designing-social-interfaces`

**断言**：默认自动公开在场信息，会让只想对部分人可见的用户难受；原书因此建议提供隐身模式——以「隐身」登录，不自动暴露自己。

> "provide a stealth mode—the ability to sign in as “Invisible” and hence not reveal oneself automatically" —— p.198

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-22 · 推送数量压到最低

`component` · suggestion · `designing-social-interfaces`

**断言**：推送通知的数量要压到最低限度：能拉回用户，但不该惹人烦。

> "consider a minimal number of push notifications that will draw in but not annoy your users" —— p.517

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-23 · 社区内排名通常是坏主意

`component` · suggestion · `designing-social-interfaces`

**断言**：把社区成员排名并互相比较，多半会带来反效果，是一类通常应当避开的做法。

> "ranking the members of your community—and pitting them one-against-the-other in a competitive fashion—is typically a bad idea" —— p.242

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SOC-24 · 相关性排序有时优于新鲜度

`component` · suggestion · `designing-social-interfaces`

**断言**：按日期倒序不是硬规则；条目量大的流里，按相关性排有时更合理。

> "Sorting by relevance might make more sense at times, especially when having to filter heavy streams" —— p.332

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SPC-01 · 顶边距只出现在相邻元素之间

`space` · suggestion · `inclusive-design-patterns`

**断言**：上边距只加在相邻的兄弟元素之间，容器首尾不产生额外空隙。

> "This ensures that top margins only occur between successive elements." —— p.103

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SPC-02 · 标题外边距用 em 贴近下文

`space` · suggestion · `inclusive-design-patterns`

**断言**：标题的外边距用 em 定，间距随标题自身字号缩放，标题因此更贴近它的下文。

> "a margin set in em on a heading will be relative to its own font size" —— p.104

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SPC-03 · 疏密不同，情绪不同

`space` · suggestion · `designing-interfaces`

**断言**：紧密堆叠与疏朗开阔的布局唤起不同情绪，密度是可以选择的表现手段。

> "Tightly packed layouts evoke a different affective response than sparse, open layouts." —— p.506
> "Spaciousness on a page gives an impression of airiness, openness, quiet, calmness, freedom, or stateliness and dignity" —— p.520

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SPC-05 · 非段落元素要拉开更大间距

`space` · suggestion · `inclusive-design-patterns`

**断言**：引文、插图这类非段落内容，用比段落更大的外边距与正文隔开。

> "To separate supplementary content such as blockquotes and illustrations from the paragraph text, you can apply a greater margin for anything that isn’t a <p>" —— p.105

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## SPC-06 · 图标之间留呼吸位并按整数步进

`space` · suggestion · `the-icon-handbook`

**断言**：16px 图标之间留 4px 空隙、按 20px 步进排布，图标位置落在整数上。

> "if 16px icons with 4px breathing space between them are placed 20px apart" —— p.106

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TDM-02 · 中心密、边缘稀

`layout` · suggestion · `touch-design-for-mobile-interfaces`

**断言**：按屏幕分区排布：多数条目与主要操作放中心，边缘只留少量功能或标签页。边缘命中率低，密集堆叠会进一步放大误触。

> "At the edges however, we can put just a few functions or tabs, as people cannot touch them as effectively and will suffer more errors because they are too small, too densely placed, or both." —— p.129

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-03 · 新 React 应用从官方推荐框架起步

`tools` · suggestion · `react-19-docs`

**断言**：要开一个新的 React 应用，从官方推荐的框架起步；只有「已有页面要加交互」时，才走「把 React 加进现有项目」那条路。

> "If you want to start a new React app, you can [create a React app](/learn/creating-a-react-app) using a recommended framework." —— Installation > Creating a React App

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-18 · 页面图片用 `next/image` 的 `<Image>`

`tools` · suggestion · `next-js-docs`

**断言**：页面里的内容图片用 `next/image` 的 `<Image>` 渲染，而不是裸 `<img>`。

> "To start using `<Image>`, import it from `next/image` and render it within your component." —— Image Optimization

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-36 · 函数组件的 `ref` 当普通 prop 传

`tools` · suggestion · `react-19-docs`

**断言**：React 19 起，函数组件的 `ref` 是普通 prop：在参数里声明 `ref` 再透传给内部元素；新写的函数组件不必再用 `forwardRef` 包一层。

> "New function components will no longer need `forwardRef`, and we will be publishing a codemod to automatically update your components to use the new `ref` prop. In future versions we will deprecate and remove `forwardRef`." —— ref as a prop
> "`ref`s passed to classes are not passed as props since they reference the component instance." —— ref as a prop

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-41 · 用例要能单独跑，不靠前一个用例的残留

`tools` · suggestion · `playwright-docs`

**断言**：每个 test 自带干净的 context 与自建的数据：页面从 `page` fixture 来，登录态走 `storageState` 或 fixture，数据在 `beforeEach` 里建、在用例结束前清。同一个用例单独跑、乱序跑、分片到别的机器上，结果都该一样。

> "Note that parallel tests are executed in separate worker processes and cannot share any state or global variables." —— Playwright 文档 / Parallelism / Parallelize tests in a single file
> "Using serial is not recommended. It is usually better to make your tests isolated, so they can be run independently." —— Playwright 文档 / Parallelism / Serial mode

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-44 · 多环境测试用 test.projects 分项目

`tools` · suggestion · `vitest-docs`

**断言**：同时要 node 与 jsdom 两套环境时，在根配置的 `test.projects` 里各声明一个 project，并在 project 内写自己的 `environment` 与 `include`。

> "Vitest provides a way to define multiple project configurations within a single Vitest process." —— Vitest 文档 / Test Projects · Defining Projects
> "None of the configuration options are inherited from the root-level config file." —— Vitest 文档 / Test Projects · Configuration
> "All projects must have unique names; otherwise, Vitest will throw an error." —— Vitest 文档 / Test Projects · Defining Projects

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-47 · 多包共用的依赖版本写进 `catalog:`

`tools` · suggestion · `pnpm-docs`

**断言**：工作区里被多个包共用的依赖，把版本范围写在 `pnpm-workspace.yaml` 的 `catalog:` 下，各包 `package.json` 的依赖值写 `catalog:`；需要几代版本共存时，用带名字的 `catalog:react17` 那种写法。

> "In a workspace (i.e. monorepo or multi-package repo) it's common for the same dependency to be used by many packages." —— pnpm 文档 / Catalogs / Advantages
> "It's usually desirable to have only one version of a dependency in a workspace. Catalogs make this easier to maintain." —— pnpm 文档 / Catalogs / Advantages

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-51 · axe 只覆盖可机器判定的那部分

`tools` · suggestion · `axe-core-docs`

**断言**：别把 axe 全绿当无障碍验收：它只判可机器判定的那部分。结果里落在 `incomplete`（文档也叫 review items）的节点要人去看，未打开的菜单、模态框这类隐藏区域它根本不测。

> "indicates which nodes could neither be determined to definitively pass or definitively fail" —— axe-core 文档 / axe.run / Results Object
> "Axe does not test hidden regions, such as inactive menus or modal windows." —— axe-core 文档 / API Notes
> "these results were aborted and require further testing" —— axe-core 文档 / axe.run / Results Object / result arrays

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-55 · 断言分 `error` 与 `warn` 两档，别全塞 `error`

`tools` · suggestion · `lighthouse-ci-docs`

**断言**：断言按审计的稳定性分档：能归因、修得动的审计用 `error` 拦构建，本来就抖的指标先给 `warn`，稳一阵再升上去。

> "The audit result will be checked, and the result will be printed to stderr, but failure will not result in a non-zero exit code." —— Lighthouse CI 文档 / configuration > assert > Levels
> "This is a more realistic base that disables hard failures for flaky audits." —— Lighthouse CI 文档 / configuration > assert > preset
> "There are three presets available to provide a good starting point. Presets can be extended with manual assertions." —— Lighthouse CI 文档 / configuration > assert > preset
> "To get back to passing, inspect the log output of the build and disable the audits that failed. Treat this as a burndown list of your team of issues to fix!" —— Lighthouse CI 文档 / Getting Started > Add Assertions

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-56 · 每个 URL 跑多次，断言按中位数判定

`tools` · suggestion · `lighthouse-ci-docs`

**断言**：每个 URL 用 `numberOfRuns` 跑多次，数值型断言显式写 `aggregationMethod: 'median'`，不要拿单次运行的结果下结论。

> "This option helps mitigate fluctuations due to natural page [variability](https://github.com/GoogleChrome/lighthouse/blob/v6.0.0-beta.0/docs/variability.md)." —— Lighthouse CI 文档 / configuration > collect > numberOfRuns
> "When checking the results of multiple Lighthouse runs, there are multiple strategies for aggregating the results before asserting the threshold." —— Lighthouse CI 文档 / configuration > assert > Aggregation Methods
> "Use the median value from all runs." —— Lighthouse CI 文档 / configuration > assert > Aggregation Methods
> "Use the value that is most likely to pass from all runs." —— Lighthouse CI 文档 / configuration > assert > Aggregation Methods

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-62 · 工作区成员要在 `pnpm-workspace.yaml` 的 `packages` 里声明

`tools` · suggestion · `pnpm-docs`

**断言**：多包仓库的根目录要有 `pnpm-workspace.yaml`，并在里面用 `packages` 列出成员目录的 glob；只放文件不写 `packages`，工作区里就只剩根包。

> "A workspace must have a [`pnpm-workspace.yaml`] file in its root." —— pnpm 文档 / Workspace / 引言
> "If the `packages` field is omitted, only the root package is included in the workspace." —— pnpm 文档 / pnpm-workspace.yaml / 引言

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-63 · 经打包器产出的前端项目把 `moduleResolution` 设成 `"bundler"`

`tools` · suggestion · `typescript-docs`

**断言**：前端应用由 Vite、Rollup、Webpack 这类打包器产出时，`moduleResolution` 设成 `"bundler"`：它按打包器的方式解析，相对导入不要求写扩展名。

> "`'bundler'` for use with bundlers." —— TypeScript 文档 / tsconfig / moduleResolution
> "but unlike the Node.js resolution modes, `bundler` never requires file extensions on relative paths in imports." —— TypeScript 文档 / tsconfig / moduleResolution
> "You probably won't need to use `node10` in modern code." —— TypeScript 文档 / tsconfig / moduleResolution

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-64 · `paths` 不改变 tsc 的输出，别名必须在打包器里成对配

`tools` · suggestion · `typescript-docs`

**断言**：`paths` 只告诉 TypeScript 怎么解析导入，不改变输出里的导入路径；所以别名要在打包器里也真的配上，`paths` 的作用是让编辑器和 `tsc` 认同同一套映射。

> "Note that this feature does not change how import paths are emitted by `tsc`, so `paths` should only be used to inform TypeScript that another tool has this mapping and will use it at runtime or when bundling." —— TypeScript 文档 / tsconfig / paths
> "A series of entries which re-map imports to lookup locations relative to the [`baseUrl`](#baseUrl) if set, or to the tsconfig file itself otherwise." —— TypeScript 文档 / tsconfig / paths

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-65 · 为 `paths` 找基准不必设 `baseUrl`

`tools` · suggestion · `typescript-docs`

**断言**：给 `paths` 找基准不需要设 `baseUrl`：文档说它本来是配合浏览器里 AMD 模块加载器用的、其它场景不推荐；TypeScript 4.1 之后 `paths` 也不再需要它。

> "This feature was designed for use in conjunction with AMD module loaders in the browser, and is not recommended in any other context. As of TypeScript 4.1, `baseUrl` is no longer required to be set when using [`paths`](#paths)." —— TypeScript 文档 / tsconfig / baseUrl
> "This resolution has higher priority than lookups from `node_modules`." —— TypeScript 文档 / tsconfig / baseUrl

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-66 · 开 `verbatimModuleSyntax` 后，类型导入必须写 `type` 修饰符

`tools` · suggestion · `typescript-docs`

**断言**：开 `verbatimModuleSyntax` 后规则变简单：带 `type` 修饰符的导入/导出被整个丢掉，不带的一律原样留在产物里——所以只引类型时写 `import type`，别指望编译器替你判断。

> "The rules are much simpler - any imports or exports without a `type` modifier are left around. Anything that uses the `type` modifier is dropped entirely." —— TypeScript 文档 / tsconfig / verbatimModuleSyntax
> "Under this flag, ECMAScript `import`s and `export`s won't be rewritten to `require` calls when your settings or file extension implied a different module system. Instead, you'll get an error." —— TypeScript 文档 / tsconfig / verbatimModuleSyntax
> "TypeScript detects that you're only using an import for types and drops the import entirely." —— TypeScript 文档 / tsconfig / verbatimModuleSyntax

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-67 · ESLint 的配置是项目根的 `eslint.config.js`，导出配置对象数组

`tools` · suggestion · `eslint-docs`

**断言**：ESLint 的配置是一份放在项目根的 `eslint.config.js`，导出一个配置对象组成的数组；每个数组元素管一片文件（`files`）、一组规则（`rules`）或一批插件（`plugins`）。

> "When ESLint is run on the command line, it first checks the current working directory for `eslint.config.js`." —— ESLint 文档 / Configure / Configuration File Resolution
> "It should be placed in the root directory of your project and export an array of [configuration objects](#configuration-objects)." —— ESLint 文档 / Configure / Configuration File

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-68 · 旧 `.eslintrc` 在 v9 默认不加载，不是「已删除」

`tools` · suggestion · `eslint-docs`

**断言**：v9 起 flat config（`eslint.config.js`）是默认格式，`.eslintrc.*` 那套默认不加载；要临时用回旧格式，得显式把 `ESLINT_USE_FLAT_CONFIG` 设成 `false`。所以「配置写了却没生效」要先查格式切换，而不是先怀疑插件。

> "The flat config file format has been the default configuration file format since ESLint v9.0.0." —— ESLint 文档 / Configure / Migration Guide
> "This config system is deprecated and not enabled by default. To opt-in, set the `ESLINT_USE_FLAT_CONFIG` environment variable to `false`." —— ESLint 文档 / Configure / Configuration Files（deprecated）页首

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
