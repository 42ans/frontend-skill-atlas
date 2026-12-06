# 复核批次 23/25

> 共 30 条，按风险排序（不确定 → 有冲突 → 建议轨 → 严重度）。判完把勾选留下，回来 跑 `node tools/review-packet.mjs` 重新分批。
> 每条的判法只有三个选项：**通过** / **收窄断言** / **撤下**（撤下写进 `atlas/_inbox/REJECTED-*.md`）。

## SPC-04 · 不为填满空间加数据

`space` · constraint · P2 · `storytelling-with-data`

**断言**：不为填满版面添加数据或元素，每个数据点都要能说出用途。

> "Never add data just for the sake of adding data" —— p.100

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TDM-01 · 边缘与角落的目标要更大

`layout` · constraint · P2 · `touch-design-for-mobile-interfaces`

**断言**：屏幕四角与边缘的触控目标不能和中心区用同一个尺寸：角落与贴边处要大到约 12 毫米，才能稳在 95% 左右的命中率；中心区可以更小。

> "Corner target sizes must be about 12 millimeters to ensure they are accurately touched at least 95% of the time." —— p.125

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TDM-03 · 触控尺寸按物理毫米定

`layout` · constraint · P2 · `touch-design-for-mobile-interfaces`

**断言**：不要用单一的 dp／pt 数值当作触控目标的尺寸依据：同一个像素值在不同分辨率与密度下会被渲染成好几种物理尺寸，实际差异可达三成。要按物理尺寸设计，并把像素缩放因子算进去。

> "There are at least half a dozen physical sizes a single pixel-based size can be rendered as, and real-world sizes can vary by up to 30%." —— p.128

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TDM-07 · 整块可点，别只让图标可点

`layout` · constraint · P2 · `touch-design-for-mobile-interfaces`

**断言**：可点区域必须铺到整个按钮、整行或整块的边界，不能只有里面的图标或文字可点。

> "Even inside buttons, the big box is all too often not clickable, just the word or icon inside it." —— p.186

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TDM-08 · 危险项要远离常用项

`layout` · constraint · P2 · `touch-design-for-mobile-interfaces`

**断言**：不可逆或高风险的操作（发送、删除、取消预订、撤销）必须远离常用与正向操作；不要为了整齐把它们并排放在一起。

> "While there’s no need for every click item to be surrounded by dead space, dangerous items should be placed far away from commonly used items." —— p.192

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TDM-11 · 边界只给真正可点的元素

`component` · constraint · P2 · `touch-design-for-mobile-interfaces`

**断言**：只给真正可点的元素加边框或卡片式边界。纯信息不要框起来——用户会把「有边界」读成「可点」。

> "people generally perceive bound items as selectable, and unbound items as unselectable information." —— p.236

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TDM-12 · 正文内联链接必须加下划线

`component` · constraint · P2 · `touch-design-for-mobile-interfaces`

**断言**：网页正文里的内联链接必须加下划线，不能只靠换颜色或其他样式区分。

> "Inline links in text, especially on the web, should be underlined. Not just change color, nor anything else – but underlined." —— p.239

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TDM-14 · 控件尺寸也要有上限

`layout` · constraint · P2 · `touch-design-for-mobile-interfaces`

**断言**：触控目标不只有下限，也有上限：按钮放大到超常规尺度后会被读成横幅广告，用户反而找不到那个操作。

> "Buttons can be so large that they are not recognized as buttons, for example." —— p.270

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TDM-18 · 看到的点不等于命中的点

`layout` · constraint · P2 · `touch-design-for-mobile-interfaces`

**断言**：不要把视觉位置直接当成触摸命中位置：屏幕玻璃厚度、保护膜与视差会让用户感知到的触点与系统识别点偏移，紧凑相邻与贴边元素必须留缓冲，并优先在真机上验证。

> "recognize how hardware design can influence parallax to impact apparent accuracy." —— p.353

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-01 · Vite 脚手架用 `--` 转发模板参数

`tools` · constraint · P2 · `vite-docs`

**断言**：用 `npm create vite@latest <项目名> -- --template <模板>` 起项目：模板参数前要写第二个双横线 `--`。

> "$ npm create vite@latest my-vue-app -- --template vue" —— Scaffolding Your First Vite Project > Using create vite with command line options

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-02 · Vue 3 用 `npm create vue@latest` 起项目

`tools` · constraint · P2 · `vue-3-docs`

**断言**：新建 Vue 3 项目用官方的 `npm create vue@latest`，跟着它的提问选特性，而不是先手写 `package.json` 再一个个装依赖。

> "$ npm create vue@latest" —— Creating a Vue Application

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-04 · `index.html` 在 Vite 里是入口，不是静态壳

`tools` · constraint · P2 · `vite-docs`

**断言**：在 Vite 项目里，`index.html` 放在项目根、当作源码处理：它属于模块图，里面的 `<script type="module">` 会被解析与打包。

> "Vite treats `index.html` as source code and part of the module graph." —— index.html and Project Root

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-05 · 不要写 `%PUBLIC_URL%` 占位符

`tools` · constraint · P2 · `vite-docs`

**断言**：Vite 项目的 HTML 里不要写 `%PUBLIC_URL%` 这类占位符：`index.html` 内的 URL 会被自动 rebase。

> "URLs inside `index.html` are automatically rebased so there's no need for special `%PUBLIC_URL%` placeholders." —— index.html and Project Root

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-06 · `public/` 里的文件用根绝对路径引用

`tools` · constraint · P2 · `vite-docs`

**断言**：`public/` 里的文件在源码中一律用根绝对路径引用：`public/icon.png` 写成 `/icon.png`。

> "Note that you should always reference `public` assets using root absolute path - for example, `public/icon.png` should be referenced in source code as `/icon.png`." —— The public Directory

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-08 · 部署到子路径要设 `base`

`tools` · constraint · P2 · `vite-docs`

**断言**：部署在嵌套的公开路径下时，在配置里设 `base`；构建时所有资源路径会据此重写。

> "If you are deploying your project under a nested public path, simply specify the [`base` config option](/config/shared-options.md#base) and all asset paths will be rewritten accordingly." —— Public Base Path

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-09 · 生产构建默认按 Baseline 出包

`tools` · constraint · P2 · `vite-docs`

**断言**：生产构建默认按 Baseline Widely Available 的浏览器出包；要覆盖更老的浏览器，显式配置 `build.target` 去调低。

> "By default, the production bundle assumes a modern browser that is included in the [Baseline](https://web-platform-dx.github.io/web-features/) Widely Available targets." —— Browser Compatibility

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-10 · SFC + 组合式 API 用 `<script setup>`

`tools` · constraint · P2 · `vue-3-docs`

**断言**：既用单文件组件、又用组合式 API 时，写 `<script setup>`。

> "It is the recommended syntax if you are using both SFCs and Composition API." —— script setup

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-13 · 函数组件别用 propTypes 与 defaultProps

`tools` · constraint · P2 · `react-19-docs`

**断言**：React 19 里函数组件不写 `propTypes`，也不写 `defaultProps`：类型交给 TypeScript 这类编译期检查，默认值写在参数解构上。

> "In React 19, we're removing the `propType` checks from the React package, and using them will be silently ignored." —— Removed: propTypes and defaultProps for functions
> "We're also removing `defaultProps` from function components in place of ES6 default parameters." —— Removed: propTypes and defaultProps for functions

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-14 · 取 DOM 节点用 ref，不用 `findDOMNode`

`tools` · constraint · P2 · `react-19-docs`

**断言**：需要真实 DOM 节点时用 ref 拿到，不用 `ReactDOM.findDOMNode`。

> "You can replace `ReactDOM.findDOMNode` with [DOM refs](/learn/manipulating-the-dom-with-refs):" —— Removed: ReactDOM.findDOMNode

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-15 · `app/` 下的页面默认就是 Server Component

`tools` · constraint · P2 · `next-js-docs`

**断言**：在 App Router 里，`app/` 下的 layout 与 page 默认就是 Server Component，可以直接取数据、在服务端渲染，不需要额外指令。

> "By default, layouts and pages are [Server Components](https://react.dev/reference/rsc/server-components), which lets you fetch data and render parts of your UI on the server" —— Server and Client Components

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-16 · `'use client'` 加在具体交互组件上

`tools` · constraint · P2 · `next-js-docs`

**断言**：把 `'use client'` 加在最靠近交互的那个组件文件上，而不是把一大片 UI 整体标成 client。

> "To reduce the size of your client JavaScript bundles, add `'use client'` to specific interactive components instead of marking large parts of your UI as Client Components." —— Using Client Components

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-19 · Vitest 装成 devDependency

`tools` · constraint · P2 · `vitest-docs`

**断言**：把 `vitest` 作为开发依赖装进项目（`npm install -D vitest`），在 `package.json` 里配一个 `test` 脚本。

> "npm install -D vitest" —— Adding Vitest to Your Project

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-20 · Vitest 默认只收 `.test.` 与 `.spec.` 文件

`tools` · constraint · P2 · `vitest-docs`

**断言**：测试文件的文件名里要含 `.test.` 或 `.spec.`；否则默认不会被 Vitest 收集。

> "By default, tests must contain `.test.` or `.spec.` in their file name." —— Writing Tests

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-21 · 测 DOM 要显式换测试环境

`tools` · constraint · P2 · `vitest-docs`

**断言**：要测 DOM 相关的组件，就把 `test.environment` 显式设成 `jsdom` 或 `happy-dom`；默认环境是 `node`，里面没有 `document`。

> "`node` is default environment" —— Test Environment

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-22 · 覆盖率不在 Vitest 核心里

`tools` · constraint · P2 · `vitest-docs`

**断言**：要出覆盖率，先装 `@vitest/coverage-v8`（默认提供者是 v8），再在命令行加 `--coverage`。

> "Both `v8` and `istanbul` support are optional. By default, `v8` will be used." —— Coverage Providers
> "npm i -D @vitest/coverage-v8" —— Coverage Providers

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-23 · CI 里用 `vitest run`，别用裸 `vitest`

`tools` · constraint · P2 · `vitest-docs`

**断言**：CI 与脚本里写 `vitest run`；裸 `vitest` 留给本地交互。

> "Start Vitest in the current directory. Will enter the watch mode in development environment and run mode in CI (or non-interactive terminal) automatically." —— vitest (CLI)

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-24 · Playwright 用官方脚手架初始化

`tools` · constraint · P2 · `playwright-docs`

**断言**：新项目用 `npm init playwright@latest` 初始化测试工程，而不是手写依赖与配置文件。

> "npm init playwright@latest" —— Installation > Using npm, yarn or pnpm

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-25 · 用 `webServer` 让测试自己起服务

`tools` · constraint · P2 · `playwright-docs`

**断言**：在 Playwright 配置里用 `webServer` 让测试运行前自动起开发服务，而不是要求人先手动开 dev server。

> "Use the `webserver` property in your Playwright config to launch a development web server during the tests." —— Configuring a web server

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-27 · 定位器优先用用户可见属性

`tools` · constraint · P2 · `playwright-docs`

**断言**：定位元素优先用 role、label 这类对用户可见的属性，不要用 `.card > div:nth-child(2)` 这种 CSS 层级。

> "To make tests resilient, we recommend prioritizing user-facing attributes and explicit contracts." —— Best Practices > Use locators

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下

## TOOL-28 · 失败重试时靠 trace 看现场

`tools` · constraint · P2 · `playwright-docs`

**断言**：在配置里打开 trace（`trace: 'on-first-retry'` 或等价设置），让 CI 上失败的用例在首次重试时留下现场。

> "Traces are configured in the Playwright config file and are set to run on CI on the first retry of a failed test." —— Best Practices > Debugging on CI

- [ ] 通过　- [ ] 收窄断言　- [ ] 撤下
