# 复核批次 17/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## TOOL-12 · React 19 水合用 `hydrateRoot`

`tools` · constraint · P1 · `react-19-docs`

**断言**：服务端渲染的页面在客户端接管时用 `hydrateRoot`，不再用 `ReactDOM.hydrate`。

> "`ReactDOM.hydrate` was deprecated in [March 2022 (v18.0.0)](https://react.dev/blog/2022/03/08/react-18-upgrade-guide)." —— Removed: ReactDOM.hydrate
> "In React 19, we're removing `ReactDOM.hydrate` you'll need to migrate to using [`ReactDOM.hydrateRoot`](https://react.dev/reference/react-dom/client/hydrateRoot)," —— Removed: ReactDOM.hydrate

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-17 · Next.js 只有 `NEXT_PUBLIC_` 进浏览器

`tools` · constraint · P1 · `next-js-docs`

**断言**：在 Next.js 里，只有 `NEXT_PUBLIC_` 前缀的环境变量能被浏览器读到，其余变量只在服务端可用。

> "**By default, environment variables are only available on the server**. To expose an environment variable to the browser, it must be prefixed with `NEXT_PUBLIC_`." —— Runtime Environment Variables

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-26 · 不在测试里等固定时长

`tools` · constraint · P1 · `playwright-docs`

**断言**：测试里不要用 `page.waitForTimeout(…)` 这类固定等待；改成会自己等条件的定位器动作与断言。

> "Never wait for timeout in production. Tests that wait for time are inherently flaky. Use [Locator] actions and web assertions that wait automatically." —— Page.waitForTimeout

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-33 · `app/**/route.ts` 按 HTTP 方法名导出处理函数

`tools` · constraint · P1 · `next-js-docs`

**断言**：`app/` 下的 `route.ts`（`route.js`）里，为每个要响应的 HTTP 方法导出一个同名处理函数：`export async function GET(request)`、`export async function POST(request)` 等；函数自己返回一个响应对象（文档示例用 Web 的 `Response`，如 `Response.json(...)`、`new Response(...)`），而不是导出一个页面组件。

> "A **route** file allows you to create custom request handlers for a given route. The following [HTTP methods](https://developer.mozilla.org/docs/Web/HTTP/Methods) are supported:" —— Next.js 文档 / route.js / HTTP Methods
> "You can use Route Handlers to return non-UI content." —— Next.js 文档 / route.js / Non-UI Responses

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-34 · `metadata` 只能从 Server Component 的 page/layout 导出

`tools` · constraint · P1 · `next-js-docs`

**断言**：页面元数据用 `layout` / `page` 里的 `export const metadata`（静态）或 `export async function generateMetadata`（动态）声明；这两个导出只在 Server Component 里被支持，所以不要把它们写进标了 `'use client'` 的组件文件。

> "function exports are **only supported in Server Components**." —— Next.js 文档 / generateMetadata / generateMetadata function

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-35 · `app/**/error.tsx` 必须是 Client Component

`tools` · constraint · P1 · `next-js-docs`

**断言**：`app/` 下的 `error.tsx`（`error.js`）按错误边界用：文件首行加 `'use client'`，默认导出一个接收 `{ error, reset }` 的组件来渲染回退 UI。根级的 `global-error.tsx` 同样是 Client Component，并且要自带 `<html>` 与 `<body>`。

> "Error boundaries must be [Client Components](/docs/app/getting-started/server-and-client-components#using-client-components)" —— Next.js 文档 / error.js / Examples / Global Error

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-37 · 用 `use()` 读 Promise 的前提：缓存、Suspense 边界、不 try/catch

`tools` · constraint · P1 · `react-19-docs`

**断言**：用 `use()` 读 Promise 时，Promise 必须来自缓存（渲染函数里不能新建），组件要在 Suspense 边界内；错误交给 Error Boundary，不能把 `use` 包进 try/catch。

> "Promises passed to `use` must be cached so the same Promise instance is reused across re-renders." —— use(promise) 的 Caveats
> "The component suspends while the Promise is pending, and React displays the nearest Suspense fallback." —— Fetching data with use
> "You are calling `use` inside a try-catch block. `use` throws internally to integrate with Suspense, so it cannot be wrapped in try-catch." —— Troubleshooting: Suspense Exception: This is not a real error!

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-38 · 表单提交写成 Action，pending 与复位交给 React

`tools` · constraint · P1 · `react-19-docs`

**断言**：表单提交写成一个 Action：`const [state, formAction, isPending] = useActionState(reducerAction, initialState)`，再把 `formAction` 交给 `<form action={formAction}>`；pending 与提交成功后的字段复位都由 React 负责，不要另外手写一份 pending state。

> "In React 19, we're adding support for using async functions in transitions to handle pending states, errors, forms, and optimistic updates automatically." —— Actions
> "Actions provide a pending state that starts at the beginning of a request and automatically resets when the final state update is committed." —— Actions
> "When a `<form>` Action succeeds, React will automatically reset the form for uncontrolled components." —— React DOM: form Actions
> "The `isPending` flag that tells you if any dispatched Actions for this Hook are pending." —— useActionState 的 Returns

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-40 · 登录只做一次，状态文件不进版本库

`tools` · constraint · P1 · `playwright-docs`

**断言**：需要登录的用例不要在测试体里重跑登录流程：登录只在 setup project 里做一次，用 `storageState` 把浏览器状态存成文件，各 project 用 `use.storageState` 读回；这个文件里有 cookie 与 header，不能提交进版本库。

> "Tests can load existing authenticated state. This eliminates the need to authenticate in every test and speeds up test execution." —— Playwright 文档 / Authentication / Introduction
> "The browser state file may contain sensitive cookies and headers that could be used to impersonate you or your test account. We strongly discourage checking them into private or public repositories." —— Playwright 文档 / Authentication / Core concepts

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-42 · vi.mock 工厂里不要引用文件级变量

`tools` · constraint · P1 · `vitest-docs`

**断言**：`vi.mock` 的工厂函数里只碰工厂内部定义的值或 `vi.hoisted` 的返回值，不要直接引用文件级变量。

> "This also means that you cannot use any variables inside the factory that are defined outside the factory." —— Vitest 文档 / vi.mock
> "Running code before the imports means that you cannot access imported variables because they are not defined yet:" —— Vitest 文档 / vi.hoisted

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-43 · 假定时器开了要在 afterEach 里还原

`tools` · constraint · P1 · `vitest-docs`

**断言**：用了 `vi.useFakeTimers()` 的测试文件要在收尾调用 `vi.useRealTimers()`（通常放 `afterEach`），别把假定时器留给下一个用例。

> "When timers have run out, you may call this method to return mocked timers to its original implementations. All timers that were scheduled before will be discarded." —— Vitest 文档 / vi.useRealTimers
> "To enable mocking timers, you need to call this method. It will wrap all further calls to timers" —— Vitest 文档 / vi.useFakeTimers
> "restoring date after each test run" —— Vitest 文档 / Mocking · Dates

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-48 · 测试里用 AxeBuilder 扫一遍并断言 violations

`tools` · constraint · P1 · `axe-playwright-docs`

**断言**：Playwright 测试里用 `@axe-core/playwright` 的 `new AxeBuilder({ page }).analyze()` 扫当前页面，并把返回结果的 `violations` 当断言对象：非空就失败。只把 `results` 打进日志不算测过。

> "Constructor for the AxeBuilder helper. You must pass an instance of Playwright as the first argument." —— axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder
> "Performs analysis and passes any encountered error and/or the result object." —— axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#analyze()
> "These results indicate what elements failed the rules" —— axe-core 文档 / axe.run / Results Object / result arrays

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-49 · 覆盖 WCAG 层级要显式给两个 tag

`tools` · constraint · P1 · `axe-playwright-docs`

**断言**：用例里显式声明扫哪一层：`withTags(['wcag2a', 'wcag2aa'])` 两个 tag 一起给。只写 `withTags('wcag2a')` 只覆盖 A 级，AA 的成功准则一条都不会跑。

> "Limits analysis to only those with the specified rule IDs. Accepts a String of a single tag or an Array of multiple tags." —— axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#withTags
> "To run both WCAG 2.0 Level A and Level AA rules, you must specify both" —— axe-core 文档 / axe.run / Options Parameter Examples
> "These rules are disabled by default, until WCAG 2.2 is more widely adopted and required." —— axe-core 文档 / Rule Descriptions / WCAG 2.2 Level A & AA Rules

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-52 · incomplete 与 violations 分开处理

`tools` · constraint · P1 · `axe-core-docs`

**断言**：断言 `violations` 之外，把 `incomplete` 单独取出来处理：显式断言并附理由，或者落成一份人工复核清单。不要把它和 `violations` 混成一个数组，也不要只断言 `violations` 为空就收工。

> "They are separated out in order that a user interface can display these to the user for manual review" —— axe-core 文档 / axe.run / Results Object
> "these results were aborted and require further testing" —— axe-core 文档 / axe.run / Results Object / result arrays

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-54 · 断言键用审计 ID 或 `categories:<id>`，`error` 档才拦构建

`tools` · constraint · P1 · `lighthouse-ci-docs`

**断言**：断言写成 `"<audit-id>": ["error"|"warn", { 阈值 }]`：守单条审计就按审计 ID 写，守分类总分就按 `categories:<categoryId>` 写，阈值属性写在 options 里。只有 `error` 档的失败会让进程以非零码退出。

> "The result of any audit in Lighthouse can be asserted." —— Lighthouse CI 文档 / configuration > assert > assertions
> "The score of any category in Lighthouse can also be asserted." —— Lighthouse CI 文档 / configuration > assert > Categories
> "Note that this just affects the _category score_ and will not affect any assertions on individual audits within the category." —— Lighthouse CI 文档 / configuration > assert > Categories
> "The audit result will be checked, the result will be printed to stderr, and failure will result in a non-zero exit code." —— Lighthouse CI 文档 / configuration > assert > Levels

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-57 · v4 只写 `@import "tailwindcss"`，三条 `@tailwind` 指令已移除

`tools` · constraint · P1 · `tailwind-docs`

**断言**：v4 的 CSS 入口只写一条 `@import "tailwindcss";`；v3 的 `@tailwind base;`、`@tailwind components;`、`@tailwind utilities;` 三条是已移除的指令，v4 不再按它们引入 Tailwind。

> "In v4 you import Tailwind using a regular CSS `@import` statement, not using the `@tailwind` directives you used in v3:" —— Removed @tailwind directives

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-58 · v4 的主题配置写在 CSS 的 `@theme` 里，旧 JS 配置只能走 `@config`

`tools` · constraint · P1 · `tailwind-docs`

**断言**：v4 的主题与自定义配置写在 CSS 的 `@theme` 块里，作为 `--color-*`、`--font-*`、`--breakpoint-*` 这类主题变量；`tailwind.config.js` 不再被自动读取——要沿用旧 JS 配置，只能在入口 CSS 用 `@config` 显式引入，而 `@config` 是 v3 兼容手段，不是 v4 的常规配置位置。

> "Theme variables are special CSS variables defined using the `@theme` directive that influence which utility classes exist in your project." —— Theme variables / What are theme variables?
> "JavaScript config files are still supported for backward compatibility, but they are no longer detected automatically in v4." —— Using a JavaScript config file
> "The following directives and functions exist solely for compatibility with Tailwind CSS v3.x." —— Compatibility

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-59 · Vite 项目接入 v4 用 `@tailwindcss/vite` 插件，不是 postcss 里的 `tailwindcss`

`tools` · constraint · P1 · `tailwind-docs`

**断言**：Vite 项目接入 v4 用 `@tailwindcss/vite` 插件：`vite.config` 里 `import tailwindcss from "@tailwindcss/vite"`，再放进 `plugins: [tailwindcss()]`；postcss 配置里那行 `tailwindcss` 在 v4 指不到插件——PostCSS 插件搬到了 `@tailwindcss/postcss` 包，v3 那个 `tailwindcss` 包不再是 PostCSS 插件。

> "If you're using Vite, we recommend migrating from the PostCSS plugin to our new dedicated Vite plugin for improved performance and the best developer experience:" —— Using Vite
> "In v3, the `tailwindcss` package was a PostCSS plugin, but in v4 the PostCSS plugin lives in a dedicated `@tailwindcss/postcss` package." —— Using PostCSS
> "Additionally, in v4 imports and vendor prefixing is now handled for you automatically, so you can remove `postcss-import` and `autoprefixer` if they are in your project:" —— Using PostCSS

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-60 · v4 只支持现代浏览器：Safari 16.4 / Chrome 111 / Firefox 128

`tools` · constraint · P1 · `tailwind-docs`

**断言**：v4 的浏览器基线是 Safari 16.4、Chrome 111、Firefox 128；低于这些版本的浏览器不在这条基线内，要覆盖它们就留在 v3.4，别升 v4。

> "Tailwind CSS v4.0 is designed for modern browsers and targets Safari 16.4, Chrome 111, and Firefox 128." —— Browser requirements
> "If you need to support older browsers, we recommend sticking with v3.4 for now." —— Browser requirements
> "Tailwind CSS v4.0 is designed for and tested on modern browsers, and the core functionality of the framework specifically depends on these browser versions:" —— Browser support

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-02 · 行高写成无单位数值

`typography` · constraint · P1 · `on-web-typography`

**断言**：行高写成不带单位的数值。带单位的行高会先按当前元素的字号算成一个长度，再把那个固定长度作为继承值往下传，子元素的行距就跟着级联走样。

> "It’s best to omit units for line-height, as its values can get messy by dint of CSS’s cascading properties" —— p.100

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-10 · 标题字号要跟语义层级走

`typography` · constraint · P1 · `on-web-typography`

**断言**：标题的视觉尺寸要与语义层级对齐：h1 大于 h2、h2 大于 h3。把 h2 设成和 h1 一样大，读者会以为另一篇文章开始了。

> "If you set your h2 the same size as your h1, a reader may rightly think they’ve started a new article" —— p.104

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-11 · 字体加载不得造成布局跳动

`typography` · constraint · P1 · `on-web-typography`

**断言**：字体加载过程不能让版面跳动：文字以回退字体先显示（FOUT）通常可以接受，真正要消除的是 webfont 到位那一刻的版面位移。

> "not FOUT but a jarring shift in the layout when a web font finishes loading" —— p.63

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-12 · 布局不能押在字体的精确尺寸上

`typography` · constraint · P1 · `on-web-typography`

**断言**：排版布局不能押在某款字体精确的字宽或字高上：字体没加载成功、或被回退字体接管时，这类布局会以不可预测的方式坏掉。

> "If your layout depends heavily on the precise size of a font, it may break in unpredictable ways." —— p.36

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TYPO-13 · 别为等字体把正文藏起来

`typography` · constraint · P1 · `on-web-typography`

**断言**：不要为了消除 FOUT 把正文藏到字体加载完成：访客可能因此长时间看不到任何文字，字体最终失败时更糟——内容会一直隐藏到浏览器放弃并超时。

> "hiding your content also means a visitor won’t see any text for a potentially long time" —— p.63

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## UNDO-03 · 会变成永久结果的动作要能撤销

`component` · constraint · P1 · `designing-interfaces`

**断言**：任何可能改动文件或数据库、可能成为永久结果的动作，都应能撤销；短暂状态与纯视图变化不必。

> "Any action that might change a file or database—anything that could be permanent—should be undoable" —— p.300

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-03 · 带分段的号码别拆成多个框

`component` · constraint · P1 · `uswds`

**断言**：电话号码、社保号、卡号这类本身带分段结构的号码，用一个输入框收；不要按段拆成多个框。

> "Avoid breaking numbers with distinct sections (such as phone numbers, Social Security Numbers, or credit card numbers) into separate input fields." —— USWDS / Text input

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-04 · 下拉的标签不能被默认项顶替

`component` · constraint · P1 · `uswds`

**断言**：每个下拉控件都要配一个可见标签；不要用「请选择…」这类默认选项来代替标签。

> "Always use a label on the Select component. Don't replace it with the default menu option" —— USWDS / Date of birth

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-05 · 选择不该顺手提交表单

`component` · constraint · P1 · `uswds`

**断言**：不要用 JavaScript 在某个选项被选中的瞬间提交表单或跳转页面；把它改成一次显式的按钮操作。

> "Don't use JavaScript to automatically submit the form (or do anything else) when an option is selected." —— USWDS / Date picker

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-06 · 别替用户改姓名的大小写

`component` · constraint · P1 · `uswds`

**断言**：收姓名时不要自动转成标题式或全大写，大小写按用户输入的保留。

> "Do not normalize casing in names. In some names, such as McNamara and van der Waals, casing is part of the name." —— USWDS / Name

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## USWDS-08 · 出错时把错误写进页面标题

`a11y` · constraint · P1 · `uswds`

**断言**：提交失败时，除了页内错误汇总，还要把「出错」这件事写进页面的 `<title>`。

> "include an error notification in the page title (`title` element) for screen readers" —— USWDS / Form

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
