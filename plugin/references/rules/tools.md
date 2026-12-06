<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# tools（70 条）

## 新 React 应用从官方推荐框架起步  
`TOOL-03` · suggestion · judgment · react-19-docs Installation / Creating a React App

要开一个新的 React 应用，从官方推荐的框架起步；只有「已有页面要加交互」时，才走「把 React 加进现有项目」那条路。

**体征**：新建项目时从空 HTML 起手，一个个装 `react`、`react-dom`、路由、状态与请求库，再自己拼构建配置；或者反过来，在一个已经能跑的服务端渲染站点里另起一套独立 React 应用，两套路由各管一半。

**修复**：新应用：按文档的框架列表选一个，用它的脚手架起。已有站点：走「Add React to an Existing Project」，让 React 只接管局部区域。


## 页面图片用 `next/image` 的 `<Image>`  
`TOOL-18` · suggestion · judgment · next-js-docs Next.js 文档 / Image Optimization

页面里的内容图片用 `next/image` 的 `<Image>` 渲染，而不是裸 `<img>`。

**体征**：首屏大图写 `<img src="/hero.jpg">`，没有 `width`/`height`，加载后整页往下跳；同一张图在移动端照样下全尺寸；格式只有 JPEG，没有按浏览器能力换格式。

**修复**：改成 `<Image src="/hero.jpg" width={1200} height={630} alt="…" />`；远程图在配置里登记允许的域名，不要把图片域名写成通配。


## 函数组件的 `ref` 当普通 prop 传  
`TOOL-36` · suggestion · judgment · react-19-docs React 文档 / ref as a prop

React 19 起，函数组件的 `ref` 是普通 prop：在参数里声明 `ref` 再透传给内部元素；新写的函数组件不必再用 `forwardRef` 包一层。

**体征**：新写的组件仍然为了转个 `ref` 套成 `forwardRef((props, ref) => …)`；`ref` 和其它 props 分成两条路径（`props` 里没有 `ref`，只能从第二个参数拿）；代码评审里还在问「React 19 到底要不要 `forwardRef`」。

**修复**：写成普通函数，在参数里解构 `ref`：`function MyInput({ placeholder, ref }) { return <input placeholder={placeholder} ref={ref} /> }`；调用方照旧 `<MyInput ref={ref} />`。存量代码等文档提到的那支 codemod 落地后再批量改写，不用一个个手改。


## 用例要能单独跑，不靠前一个用例的残留  
`TOOL-41` · suggestion · judgment · playwright-docs Playwright 文档 / Parallelism / Parallelize tests in a single file

每个 test 自带干净的 context 与自建的数据：页面从 `page` fixture 来，登录态走 `storageState` 或 fixture，数据在 `beforeEach` 里建、在用例结束前清。同一个用例单独跑、乱序跑、分片到别的机器上，结果都该一样。

**体征**：文件顶层 `let page`，`beforeAll` 里 `browser.newPage()`，各用例接着用同一个页面；用例 B 依赖用例 A 刚建的那条数据，单独跑 B 就红；整片业务流程标成 `test.describe.configure({ mode: 'serial' })`；调整用例顺序或重命名文件后红一片，重跑整个文件才绿。

**修复**：把共享页面换回 per-test 的 `page`；跨用例的准备放 fixture（按共享范围选用例级或 worker 级），数据用唯一标识（worker index 或随机后缀）在 `beforeEach` 里自建、`afterEach` 里清；实在拆不开的用例组才标 serial，并单独跑、不进分片。登录这类重准备走 `storageState`，不要在每个用例里重放（见 TOOL-40）。


## 多环境测试用 test.projects 分项目  
`TOOL-44` · suggestion · judgment · vitest-docs Vitest 文档 / Test Projects · Defining Projects

同时要 node 与 jsdom 两套环境时，在根配置的 `test.projects` 里各声明一个 project，并在 project 内写自己的 `environment` 与 `include`。

**体征**：一个 `vitest.config.ts` 只写了一个 `environment`，node 用例与 DOM 用例共用它；靠环境变量或注释在用例里临时切换；配置里还留着旧名字 `workspace`。

**修复**：根配置里写 `test.projects`，每项自带 `name`、`environment`、`include`：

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


## 多包共用的依赖版本写进 `catalog:`  
`TOOL-47` · suggestion · judgment · pnpm-docs pnpm 文档 / Catalogs / Advantages

工作区里被多个包共用的依赖，把版本范围写在 `pnpm-workspace.yaml` 的 `catalog:` 下，各包 `package.json` 的依赖值写 `catalog:`；需要几代版本共存时，用带名字的 `catalog:react17` 那种写法。

**体征**：三个子包分别写 `"react": "^18.2.0"`、`^18.3.1`，锁文件里同一个依赖躺着两个版本；升级时要在十几个 `package.json` 里 grep；改漏一个包，运行时两份 React 打架。

**修复**：在 `pnpm-workspace.yaml` 里加 `catalog:` 段，写下共用依赖的范围；各包把依赖值改成 `catalog:`。需要两代共存时用 `catalogs:` 下的命名 catalog，包里写 `catalog:react17`。只在一个包里用的依赖留在那个包的 `package.json` 里更直接——集中也要有边界。


## axe 只覆盖可机器判定的那部分  
`TOOL-51` · suggestion · judgment · axe-core-docs axe-core 文档 / axe.run / Results Object

别把 axe 全绿当无障碍验收：它只判可机器判定的那部分。结果里落在 `incomplete`（文档也叫 review items）的节点要人去看，未打开的菜单、模态框这类隐藏区域它根本不测。

**体征**：把 axe 通过写进验收清单就收工；`incomplete` 从不查看；从来没人打开菜单、对话框、错误提示后再扫一次；设计评审里用「axe 0 violations」回应无障碍质疑；上线后第一次真人用键盘走一遍就撞墙。

**修复**：把扫描结果分三桶：`violations` 修，`incomplete` 派人工复核并记录结论，`inapplicable` 说明该规则在这个页面没有场景。人工那部分按 WCAG 成功准则走查（键盘可达、焦点顺序、名称与角色），并补一轮「把隐藏区域打开后再扫」的自动检测。


## 断言分 `error` 与 `warn` 两档，别全塞 `error`  
`TOOL-55` · suggestion · judgment · lighthouse-ci-docs Lighthouse CI 文档 / configuration > assert > Levels

断言按审计的稳定性分档：能归因、修得动的审计用 `error` 拦构建，本来就抖的指标先给 `warn`，稳一阵再升上去。

**体征**：第一次上 CI 就把几十条断言全设 `error`，构建长期红，最后靠重跑过关；为了变绿删掉整个 `assert` 段，而不是把那两条降成 `warn`；日志里的 warning 一屏没人看。

**修复**：先只挂 `preset: 'lighthouse:recommended'`，跑一次，看日志里没过的审计；能当场修的修，短期修不了的改成 `warn` 或 `off`，修好一条升回 `error`。文档把这叫 burndown——把失败的审计当待办清掉。留下的 `warn` 不是放水，记录还在，只是不拦。


## 每个 URL 跑多次，断言按中位数判定  
`TOOL-56` · suggestion · judgment · lighthouse-ci-docs Lighthouse CI 文档 / configuration > collect > numberOfRuns

每个 URL 用 `numberOfRuns` 跑多次，数值型断言显式写 `aggregationMethod: 'median'`，不要拿单次运行的结果下结论。

**体征**：LCP 断言一会儿红一会儿绿，重跑就过；同一个提交两次构建结论不同；阈值一个没改，昨天过今天不过；`numberOfRuns` 被改成 1，或本地调试用的 `lhci collect --numberOfRuns=1` 被原样带进 CI 配置。

**修复**：`ci.collect.numberOfRuns` 保持文档默认的多次，需要更稳就往上加；给会抖的数值型断言补 `aggregationMethod: 'median'`，`assertMatrix` 里每条照样写。单次运行留给本地调试。


## 工作区成员要在 `pnpm-workspace.yaml` 的 `packages` 里声明  
`TOOL-62` · suggestion · judgment · pnpm-docs pnpm 文档 / Workspace / 引言

多包仓库的根目录要有 `pnpm-workspace.yaml`，并在里面用 `packages` 列出成员目录的 glob；只放文件不写 `packages`，工作区里就只剩根包。

**体征**：根目录有 `pnpm-workspace.yaml`，打开却只有 `catalog:` 或 `onlyBuiltDependencies:` 这类键；`pnpm ls -r --depth -1` 只列出根包一行；`pnpm --filter web build` 回一句 No projects matched the filters；每个子包目录里各躺着一份自己的 `node_modules`，没有被提升上来的共享依赖。

**修复**：给 `pnpm-workspace.yaml` 补 `packages:` 段，用 glob 列成员目录（`apps/*`、`packages/*` 这类），要排除的写否定 glob（`!**/test/**`）。根包不用写进去——文档说根包总是包含在内。改完跑一次 `pnpm install` 让软链与锁文件重算，再用 `pnpm ls -r --depth -1` 数与预期是否一致。


## 经打包器产出的前端项目把 `moduleResolution` 设成 `"bundler"`  
`TOOL-63` · suggestion · judgment · typescript-docs TypeScript 文档 / tsconfig / moduleResolution

前端应用由 Vite、Rollup、Webpack 这类打包器产出时，`moduleResolution` 设成 `"bundler"`：它按打包器的方式解析，相对导入不要求写扩展名。

**体征**：`tsconfig.json` 里还是 `"moduleResolution": "node"`（文档里这一档已改名叫 `node10`）；相对导入被迫带 `.js` 后缀，或者装了带 `exports` 字段的包却解析不到子路径；编辑器里 import 报红而运行时正常，或反过来。

**修复**：把 `"moduleResolution"` 设成 `"bundler"`。同一份文档还点名了两档不要用：`node10`（旧名 `node`）在现代代码里大概用不上，`classic` 不该再用。注意解析只是「TypeScript 怎么找文件」，产物里的导入路径不由它改写——别名那类映射要另外配（见 `TOOL-64`）。


## `paths` 不改变 tsc 的输出，别名必须在打包器里成对配  
`TOOL-64` · suggestion · judgment · typescript-docs TypeScript 文档 / tsconfig / paths

`paths` 只告诉 TypeScript 怎么解析导入，不改变输出里的导入路径；所以别名要在打包器里也真的配上，`paths` 的作用是让编辑器和 `tsc` 认同同一套映射。

**体征**：`tsconfig.json` 里有 `paths`，`vite.config.ts` / `webpack.config.js` 里没有对应的别名，构建时报 Failed to resolve import；反向也成立——打包器的 `resolve.alias` 配了，tsconfig 没配，编辑器里每个别名导入都是红的。另一种体征是两边都配了但前缀不一致（一个写 `@/`、一个写 `~/`），只有一半生效。

**修复**：把同一组前缀写两遍：`tsconfig.json` 的 `paths` 一份，打包器的别名一份，映射到同一个目录。相对基准要一致——`paths` 的基准是 `baseUrl`（设了的话），否则是 tsconfig 文件自己所在的目录；打包器的别名一般相对项目根，两者不在同一层时要把前缀换算过去。改完用 `tsc --noEmit` 和一次真实构建两头验。


## 为 `paths` 找基准不必设 `baseUrl`  
`TOOL-65` · suggestion · judgment · typescript-docs TypeScript 文档 / tsconfig / baseUrl

给 `paths` 找基准不需要设 `baseUrl`：文档说它本来是配合浏览器里 AMD 模块加载器用的、其它场景不推荐；TypeScript 4.1 之后 `paths` 也不再需要它。

**体征**：`tsconfig.json` 里 `"baseUrl": "."` 或 `"./src"` 与 `paths` 一起出现，而项目里没有任何 AMD 加载器；`import 'utils'` 这类裸导入能解析到 `src/utils` 却解析不到同名 npm 包；`baseUrl` 写的是 `"./src"`，于是 `paths` 里又写了一层 `./src/*`，映射看着对、实际叠了一层。

**修复**：删掉 `baseUrl`，`paths` 照旧写（基准变成 tsconfig 所在目录）。删之前先确认没有裸导入依赖它——这类导入删了 `baseUrl` 会立刻解析不到，得改写成相对路径或别名。真要设的话，先回答「这里有没有 AMD」；没有就不设。


## 开 `verbatimModuleSyntax` 后，类型导入必须写 `type` 修饰符  
`TOOL-66` · suggestion · judgment · typescript-docs TypeScript 文档 / tsconfig / verbatimModuleSyntax

开 `verbatimModuleSyntax` 后规则变简单：带 `type` 修饰符的导入/导出被整个丢掉，不带的一律原样留在产物里——所以只引类型时写 `import type`，别指望编译器替你判断。

**体征**：开了开关后构建报「X is not exported」或运行时读不到导出，而该符号其实只是个类型；或者 `tsc` 报错说某个 ES 导入在 CommonJS 输出里没法用——这类错在开关关着时会被静默改写掩盖。

**修复**：开 `"verbatimModuleSyntax": true`，把只用于类型的导入改成 `import type { X } from './x'`；同一句里混着值和类型时写 `import { value, type X } from './x'`。产物要是 CommonJS，就用 `import foo = require('foo')` 那套写法，或者干脆不开这个开关。一次开不全仓时按目录用多份 tsconfig 分批开（`extends` 共享、`include` 分范围），别半开半关。


## ESLint 的配置是项目根的 `eslint.config.js`，导出配置对象数组  
`TOOL-67` · suggestion · judgment · eslint-docs ESLint 文档 / Configure / Configuration File Resolution

ESLint 的配置是一份放在项目根的 `eslint.config.js`，导出一个配置对象组成的数组；每个数组元素管一片文件（`files`）、一组规则（`rules`）或一批插件（`plugins`）。

**体征**：根目录是 `eslint.config.js`，但内容是 `module.exports = { rules: {...} }`（单个对象）；或者写成 `export default { rules: {...} }`，ESLint 报配置不是数组。另一种体征是配置看起来生效了一半——前面的对象把规则关了，后面的对象没再开，因为顺序反了。

**修复**：写 `export default [ { files: ['**/*.{js,ts}'], rules: {…} }, { ignores: ['dist/'] } ]`：每个对象一段职责，顺序从通用到具体。文件名从 `eslint.config.js` 起按 `.mjs` → `.cjs` 依次尝试，都没有就往上一级目录找——所以在子目录里跑命令时，生效的可能是父级那份。


## 旧 `.eslintrc` 在 v9 默认不加载，不是「已删除」  
`TOOL-68` · suggestion · judgment · eslint-docs ESLint 文档 / Configure / Migration Guide

v9 起 flat config（`eslint.config.js`）是默认格式，`.eslintrc.*` 那套默认不加载；要临时用回旧格式，得显式把 `ESLINT_USE_FLAT_CONFIG` 设成 `false`。所以「配置写了却没生效」要先查格式切换，而不是先怀疑插件。

**体征**：仓库根有 `.eslintrc.json` / `.eslintrc.js`，没有 `eslint.config.js`；`npx eslint .` 不报错也不报任何问题（因为它用默认配置在跑）；`eslint --print-config <file>` 出来的规则与 `.eslintrc` 里写的对不上。另一种体征是 CI 里固定了旧版 ESLint，本地却装了 v9，两边行为不一致。

**修复**：选一条路走：往上迁——把 `.eslintrc` 的 `extends`/`rules` 拆成 `eslint.config.js` 数组里的对象；或者暂时回退——设环境变量 `ESLINT_USE_FLAT_CONFIG` 为 `false`，让它继续读旧文件，同时把 ESLint 版本钉住。迁移期的混合写法（平配置里再 `extends` 旧配置）需要兼容层，不在 v9 默认能力里。


## `ignores` 单独成一个配置对象，才是全局忽略  
`TOOL-69` · suggestion · judgment · eslint-docs ESLint 文档 / Configure / Globally ignoring files with ignores

要整目录排除（`dist`、`coverage` 这类），`ignores` 必须单独写成一个配置对象、除了 `name` 不带别的键——这时它才是全局忽略，对所有配置对象生效；写在带 `rules` 的对象里，它只是那一段的排除。

**体征**：`export default [{ files: ['**/*.js'], rules: {…}, ignores: ['dist/'] }]`——`dist` 还是被 lint；或者两条配置各写一份 `ignores`，改了一条忘了另一条，同一目录在一处被排除、在另一处照样扫。另一种体征是目录排除写成 `'dist/'` 却配在非全局对象上，加不加末尾斜杠都不起作用。

**修复**：把整目录排除抽成数组里的一个独立对象 `{ ignores: ['dist/', 'coverage/'] }`，放在靠前的位置；只想对某类文件放宽规则时，那个 `ignores` 留在对应对象里，别指望它也全局生效。新版还提供了 `globalIgnores()` 辅助函数专门表达这件事，语义写在函数名上，读起来不会歧义。


## `files`/`ignores` 用 minimatch，相对配置文件所在目录求值  
`TOOL-70` · suggestion · judgment · eslint-docs ESLint 文档 / Configure / Specifying files and ignores

`files` 与 `ignores` 里的 pattern 用 minimatch 语法，并且按 `eslint.config.js` 所在目录求值；取反仍然写 `!` 前缀。

**体征**：pattern 写成 `['./src/**/*.ts']` 或 `['src/*.ts']` 却怎么都不匹配（少了 glob 深度或多了 `./`）；在 `packages/web` 下跑命令，规则套到了仓根的文件上；或者为了排除一类文件写了两条互相打架的 pattern，其中一条用了 `!`、另一条用 `ignores` 数组，语义混着来。

**修复**：pattern 从配置文件所在目录起算，写纯相对 glob（`**/*.tsx`、`src/**/*.ts`）；要排除的用 `!` 前缀写进 `ignores`，别在 `files` 里用否定。核对方式：`npx eslint --print-config <目标文件>` 看最终匹配到的配置，比盯 pattern 猜快。用 `--config` 指定了别的配置文件时，记得基准会换成当前工作目录。


## Vite 脚手架用 `--` 转发模板参数  
`TOOL-01` · constraint · judgment · vite-docs Vite 文档 / Scaffolding Your First Vite Project > Using create vite with command line options

用 `npm create vite@latest <项目名> -- --template <模板>` 起项目：模板参数前要写第二个双横线 `--`。

**体征**：命令写成 `npm create vite@latest my-app --template react`，只带一个双横线；随后要么进了交互式提问，要么报「未知参数」，模板没被采纳。Yarn / pnpm / bun 下照抄了 npm 的写法，多出来的 `--` 反而被当成项目名的一部分。

**修复**：npm 下补一个双横线：`npm create vite@latest my-app -- --template vue`。换包管理器就按文档里那张分组命令表改：`yarn create vite my-app --template vue`、`pnpm create vite my-app --template vue`。


## Vue 3 用 `npm create vue@latest` 起项目  
`TOOL-02` · constraint · judgment · vue-3-docs Vue 文档 / Creating a Vue Application > Creating a Vue Application

新建 Vue 3 项目用官方的 `npm create vue@latest`，跟着它的提问选特性，而不是先手写 `package.json` 再一个个装依赖。

**体征**：从一张空目录开始手写 `package.json`、手动装 `vue` 与打包器、手配 `.vue` 的编译；或者用了 Vue 2 时代的脚手架命令去起一个 Vue 3 项目。两种情况都会缺文档里默认给出的那几样（构建配置、类型配置、单元测试的接线）。

**修复**：删掉手搭的一半，用 `npm create vue@latest` 在空目录重起，按提问勾选需要的特性；已有的业务代码再往 `src/` 里搬。


## `index.html` 在 Vite 里是入口，不是静态壳  
`TOOL-04` · constraint · judgment · vite-docs Vite 文档 / `index.html` and Project Root

在 Vite 项目里，`index.html` 放在项目根、当作源码处理：它属于模块图，里面的 `<script type="module">` 会被解析与打包。

**体征**：把 `index.html` 挪进 `public/`、或对模板引擎另写一份入口；项目里所有脚本靠 `main.js` 里 `document.createElement` 注入；`<script type="module">` 的 `src` 写的是构建后路径而不是源码路径。

**修复**：`index.html` 放回根目录，入口脚本写成 `<script type="module" src="/src/main.ts"></script>`；多页应用就多放几个 `.html` 当入口。


## 不要写 `%PUBLIC_URL%` 占位符  
`TOOL-05` · constraint · scanner · vite-docs Vite 文档 / `index.html` and Project Root

Vite 项目的 HTML 里不要写 `%PUBLIC_URL%` 这类占位符：`index.html` 内的 URL 会被自动 rebase。

**体征**：`index.html` 里出现 `%PUBLIC_URL%`、`%ASSET_PATH%` 这类百分号包裹的占位符；或 `href="%PUBLIC_URL%/favicon.ico"`。它们多半是从 CRA 项目整体搬过来的，别的配置（`react-scripts`、`public/manifest.json`）也一起被搬了过来。

**修复**：把占位符直接换成以 `/` 开头的根绝对路径（`/favicon.ico`）。需要部署到子路径时改 `base`，让 rebase 去处理前缀，而不是用占位符补。


## `public/` 里的文件用根绝对路径引用  
`TOOL-06` · constraint · judgment · vite-docs Vite 文档 / The `public` Directory

`public/` 里的文件在源码中一律用根绝对路径引用：`public/icon.png` 写成 `/icon.png`。

**体征**：`<img src="public/logo.png">`、`background: url(public/bg.jpg)`；开发服务器下可能还能看到图（它按文件系统兜底），构建后一律 404，或者路径里多出一层 `public/`。

**修复**：改成以 `/` 开头：`/logo.png`、`url(/bg.jpg)`。反过来，需要被引用、被哈希、被压缩的资源放进 `src/assets/` 用 import 引入。


## 只有 `VITE_` 前缀的变量进客户端  
`TOOL-07` · constraint · scanner · vite-docs Vite 文档 / Env Variables

客户端代码里只能读到以 `VITE_` 为前缀的环境变量；其余变量留在构建进程里，不出现在打包产物中。

**体征**：前端代码里读 `import.meta.env.API_KEY` 得到 `undefined`，却又是「配置没错」；或者反过来，把 `VITE_` 当成命名前缀给私钥加上，构建产物里能搜出密钥明文。两种症状同源：把前缀当风格，而不是当可见性开关。

**修复**：可公开的配置加前缀（`VITE_API_BASE`），在代码里读 `import.meta.env.VITE_API_BASE`；私钥、服务端令牌不加前缀，只在服务端使用，客户端不得读取。


## 部署到子路径要设 `base`  
`TOOL-08` · constraint · judgment · vite-docs Vite 文档 / Build / Public Base Path

部署在嵌套的公开路径下时，在配置里设 `base`；构建时所有资源路径会据此重写。

**体征**：站点部署在 `https://example.com/app/` 下，页面白屏，控制台里一批 `/assets/index-xxxx.js` 请求 404；同一份产物放在域名根下却正常。或者 `index.html` 里资源是 `/assets/…`，而路由跳转后子页面又能加载——典型的「只差一个前缀」。

**修复**：在 `vite.config` 里写 `base: '/app/'`（带首尾斜杠，与部署路径一致），重新构建。用哈希路由、没有服务端重写的静态托管，同样靠 `base` 而不是靠改资源路径。


## 生产构建默认按 Baseline 出包  
`TOOL-09` · constraint · judgment · vite-docs Vite 文档 / Build / Browser Compatibility

生产构建默认按 Baseline Widely Available 的浏览器出包；要覆盖更老的浏览器，显式配置 `build.target` 去调低。

**体征**：上线后老设备报语法错误（`Unexpected token`、可选链/空值合并不被识别）；或反过来，为一个已经不支持的浏览器加了一堆无用的 polyfill，把包体积撑大。

**修复**：先写下目标浏览器，再在 `vite.config` 里设 `build.target`；需要覆盖 Baseline 之外的极老浏览器时，按文档指的路另装 `@vitejs/plugin-legacy`，不要靠手写 polyfill 逐个补。


## SFC + 组合式 API 用 `<script setup>`  
`TOOL-10` · constraint · judgment · vue-3-docs Vue 文档 / <script setup>

既用单文件组件、又用组合式 API 时，写 `<script setup>`。

**体征**：SFC 里写 `<script>` + `export default { setup() { …; return { a, b } } }`，同时还在 `components` 里逐个登记；模板里用了某个变量，控制台却说未定义——回头才发现忘了 return。

**修复**：改成 `<script setup>`，删掉 `export default` 与手写 return；需要显式暴露的用 `defineExpose`，需要的 props/emits 用 `defineProps`/`defineEmits` 声明。


## React 19 用 `createRoot` 挂载，不再 `ReactDOM.render`  
`TOOL-11` · constraint · scanner · react-19-docs React 19 Upgrade Guide / Removed: ReactDOM.render

React 19 的单页挂载入口用 `react-dom/client` 的 `createRoot`，不再有 `ReactDOM.render`。

**体征**：入口文件里 `import ReactDOM from 'react-dom'` 之后调 `ReactDOM.render(<App />, el)`；升级到 19 后白屏，控制台报 `ReactDOM.render is not a function`。或混着两套：一处 `createRoot`、另一处仍是旧入口，导致同一容器被挂两次。

**修复**：改成 `import { createRoot } from 'react-dom/client'`，然后 `createRoot(el).render(<App />)`。同一个容器只创建一次 root，重复调用 `createRoot` 于同一节点会给出警告。


## React 19 水合用 `hydrateRoot`  
`TOOL-12` · constraint · judgment · react-19-docs React 19 Upgrade Guide / Removed: ReactDOM.hydrate

服务端渲染的页面在客户端接管时用 `hydrateRoot`，不再用 `ReactDOM.hydrate`。

**体征**：`import ReactDOM from 'react-dom'` 后调 `ReactDOM.hydrate(<App />, el)`；或升级后控制台报 `hydrate is not a function`。另一种症状是「水合了但整页重绘」——用了 `createRoot` 去接管服务端渲染的 HTML。

**修复**：改成 `import { hydrateRoot } from 'react-dom/client'`，然后 `hydrateRoot(el, <App />)`。水合的 HTML 必须是同一次渲染的结果，否则会出现水合不匹配（mismatch）警告。


## 函数组件别用 propTypes 与 defaultProps  
`TOOL-13` · constraint · scanner · react-19-docs React 19 Upgrade Guide / Removed: propTypes and defaultProps for functions

React 19 里函数组件不写 `propTypes`，也不写 `defaultProps`：类型交给 TypeScript 这类编译期检查，默认值写在参数解构上。

**体征**：函数组件上挂 `Comp.propTypes = {...}` 或 `function C({a}) {…}; C.defaultProps = {a: 1}`；升级到 19 后 props 没传时拿到 `undefined`，而不是默认值；控制台没有任何警告。

**修复**：`defaultProps` 改成参数解构里的默认值：`function C({ a = 1 })`。`propTypes` 删掉，改用 TypeScript 的 props 类型；没有类型系统时，在开发环境用显式校验替代。


## 取 DOM 节点用 ref，不用 `findDOMNode`  
`TOOL-14` · constraint · judgment · react-19-docs React 19 Upgrade Guide / Removed: ReactDOM.findDOMNode

需要真实 DOM 节点时用 ref 拿到，不用 `ReactDOM.findDOMNode`。

**体征**：`ReactDOM.findDOMNode(this)` 出现在组件方法里；或为了拿节点用 `document.querySelector('.card')` 从全局找——组件一改样式类名就失联，页面上有两个同类组件时拿到第一个。

**修复**：在要拿节点的元素上写 `ref={boxRef}`，用 `useRef` 创建；需要在挂载后测量或聚焦，就在 `useEffect` 里用 `boxRef.current`。要暴露给父组件时用 `forwardRef`（React 19 里函数组件也能直接接收 `ref`）。


## `app/` 下的页面默认就是 Server Component  
`TOOL-15` · constraint · judgment · next-js-docs Next.js 文档 / Server and Client Components

在 App Router 里，`app/` 下的 layout 与 page 默认就是 Server Component，可以直接取数据、在服务端渲染，不需要额外指令。

**体征**：每个 page 顶部无条件写 `'use client'`；或者在 page 里用 `useEffect` + `fetch` 去取首屏数据，明明可以在服务端直接读。另一种症状是为了用某个 hook，把整页标成 client，连带把不该下发的依赖打进 bundle。

**修复**：默认保持 server：直接在 async page 里取数据、渲染。只有确实需要状态、事件处理或浏览器 API 的那一小块，抽成独立文件加 `'use client'`（见 TOOL-16）。


## `'use client'` 加在具体交互组件上  
`TOOL-16` · constraint · judgment · next-js-docs Next.js 文档 / Server and Client Components > Using Client Components

把 `'use client'` 加在最靠近交互的那个组件文件上，而不是把一大片 UI 整体标成 client。

**体征**：`app/layout.tsx` 或整页组件顶部写 `'use client'`；一个按钮需要状态，结果整张卡片、整个列表都变成 client；bundle 分析里出现只在服务端用得到的库。

**修复**：把需要状态/事件的那一小块抽成独立文件，只在那个文件顶部加 `'use client'`；父组件保持 server，把需要的值当 props 传下去。


## Next.js 只有 `NEXT_PUBLIC_` 进浏览器  
`TOOL-17` · constraint · judgment · next-js-docs Next.js 文档 / Environment Variables > Runtime Environment Variables

在 Next.js 里，只有 `NEXT_PUBLIC_` 前缀的环境变量能被浏览器读到，其余变量只在服务端可用。

**体征**：浏览器代码里读 `process.env.API_KEY` 得到 `undefined`，而服务端同一行却正常；或者反过来，`NEXT_PUBLIC_STRIPE_SECRET` 这类带密钥名字也带公开前缀的变量出现在客户端包里。

**修复**：只在浏览器用的配置加 `NEXT_PUBLIC_`；密钥、服务端令牌不加前缀，只在 Server Component、route handler 或 server action 里读。


## Vitest 装成 devDependency  
`TOOL-19` · constraint · judgment · vitest-docs Vitest 文档 / Adding Vitest to Your Project

把 `vitest` 作为开发依赖装进项目（`npm install -D vitest`），在 `package.json` 里配一个 `test` 脚本。

**体征**：仓库里没有 `vitest` 依赖，测试靠 `npx vitest` 现场下载；或 `package.json` 里没有 `test` 脚本，跑测试要人记完整命令；不同人本地 vitest 版本不一致。

**修复**：`npm install -D vitest`，在 `scripts` 里加 `"test": "vitest run"`（CI 用）与 `"test:watch": "vitest"`（本地用，见 TOOL-23）。


## Vitest 默认只收 `.test.` 与 `.spec.` 文件  
`TOOL-20` · constraint · judgment · vitest-docs Vitest 文档 / Writing Tests

测试文件的文件名里要含 `.test.` 或 `.spec.`；否则默认不会被 Vitest 收集。

**体征**：测试文件叫 `button.spec.tsx` 正常，叫 `button.tests.tsx` 或 `test-button.tsx` 时，`vitest run` 报 0 个文件；CI 的测试步骤「通过」但耗时接近 0。

**修复**：按 `*.test.ts` / `*.spec.ts` 命名；确实要放别处，就在配置里显式写 `test.include`，别靠猜。


## 测 DOM 要显式换测试环境  
`TOOL-21` · constraint · judgment · vitest-docs Vitest 文档 / Test Environment

要测 DOM 相关的组件，就把 `test.environment` 显式设成 `jsdom` 或 `happy-dom`；默认环境是 `node`，里面没有 `document`。

**体征**：组件测试报 `ReferenceError: document is not defined`；或为了绕过去，在测试里手写一堆 `globalThis.document = …` 的假对象；也可能在配置里设了环境但只对某些文件生效，于是同一套测试里一半能跑一半不能。

**修复**：在 `vitest.config.ts` 里写 `test: { environment: 'jsdom' }`（或 `happy-dom`），并把它装成开发依赖；只在个别文件需要时用文件顶部的 `// @vitest-environment jsdom` 注释。


## 覆盖率不在 Vitest 核心里  
`TOOL-22` · constraint · judgment · vitest-docs Vitest 文档 / Coverage Providers

要出覆盖率，先装 `@vitest/coverage-v8`（默认提供者是 v8），再在命令行加 `--coverage`。

**体征**：`vitest run --coverage` 报找不到 coverage provider / 提示装包；CI 里覆盖率步骤永远 0%；或者装了 istanbul 提供者却没在配置里把 `provider` 切过去。

**修复**：`npm i -D @vitest/coverage-v8`，配置里可显式写 `coverage: { provider: 'v8' }`，命令行加 `--coverage`。要换 istanbul 就装 `@vitest/coverage-istanbul` 并把 provider 改掉。


## CI 里用 `vitest run`，别用裸 `vitest`  
`TOOL-23` · constraint · judgment · vitest-docs Vitest 文档 / CLI > vitest

CI 与脚本里写 `vitest run`；裸 `vitest` 留给本地交互。

**体征**：CI 的测试步骤卡住不结束、直到超时；或者本地 `npm test` 跑完不退出，要按 Ctrl+C；`--watch=false` 这类参数被当成绕法四处补。

**修复**：`package.json` 里分开写：`"test": "vitest run"`（脚本/CI）、`"test:watch": "vitest"`（本地）。CI 里始终调用 `npm test` 这类固定脚本，不要直接写裸命令。


## Playwright 用官方脚手架初始化  
`TOOL-24` · constraint · judgment · playwright-docs Playwright 文档 / Installation > Using npm, yarn or pnpm

新项目用 `npm init playwright@latest` 初始化测试工程，而不是手写依赖与配置文件。

**体征**：`package.json` 里只有 `@playwright/test`，没有 `playwright.config.ts`；跑测试报「Executable doesn't exist」；`tests/` 是空的，示例被删了却没补第一条用例。

**修复**：在仓库根执行 `npm init playwright@latest`，按提示选 TS/JS 与是否加 GitHub Actions；已装过依赖就先删掉手写的半套配置，避免两份配置并存。


## 用 `webServer` 让测试自己起服务  
`TOOL-25` · constraint · judgment · playwright-docs Playwright 文档 / Configuring a web server

在 Playwright 配置里用 `webServer` 让测试运行前自动起开发服务，而不是要求人先手动开 dev server。

**体征**：README 让人「先 `npm run dev`，再 `npx playwright test`」；CI 里用 `sleep 10` 等端口；测试里 `baseURL` 指向一个没人保证活着的服务。

**修复**：在 `playwright.config.ts` 里写 `webServer: { command: 'npm run dev', url: 'http://localhost:3000', reuseExistingServer: !process.env.CI }`，并设 `use.baseURL`。


## 不在测试里等固定时长  
`TOOL-26` · constraint · scanner · playwright-docs Playwright 文档 / Page.waitForTimeout

测试里不要用 `page.waitForTimeout(…)` 这类固定等待；改成会自己等条件的定位器动作与断言。

**体征**：测试里出现 `waitForTimeout(500)`、`sleep(1)`；为了修一个偶发失败，把等待时间从 500 加到 2000；CI 里同一套用例时红时绿，重跑就好。

**修复**：把「先等一会儿再断言」改成直接把断言写出来（断言自带重试，见 TOOL-28）；确实要等状态就等具体条件（可见、可用、URL 变化），不要等时间。


## 定位器优先用用户可见属性  
`TOOL-27` · constraint · judgment · playwright-docs Playwright 文档 / Best Practices > Use locators

定位元素优先用 role、label 这类对用户可见的属性，不要用 `.card > div:nth-child(2)` 这种 CSS 层级。

**体征**：选择器里出现 `div:nth-child`、`>` 链、`[data-testid="a"] > span`；改了样式类名后测试批量失败，产品其实没坏；同一个按钮在不同页用三种选择器抓。

**修复**：用 `getByRole('button', { name: '保存' })`、`getByLabel('邮箱')`；确需测试钩子时加语义化的 `data-testid` 并只在该元素上用它，不要靠层级。


## 失败重试时靠 trace 看现场  
`TOOL-28` · constraint · judgment · playwright-docs Playwright 文档 / Best Practices > Debugging on CI

在配置里打开 trace（`trace: 'on-first-retry'` 或等价设置），让 CI 上失败的用例在首次重试时留下现场。

**体征**：CI 红了一跑，日志只有一行断言失败；没人知道失败前页面长什么样；团队的处理办法是「重跑一次，过了就算了」。

**修复**：配置里开 trace（CI 用 `on-first-retry`，本地按需 `on`），并确认 CI 把 `test-results/` 当产物上传；看报告用 `npx playwright show-trace`。


## 开发依赖用 `pnpm add -D`  
`TOOL-29` · constraint · judgment · pnpm-docs pnpm 文档 / pnpm add > --save-dev, -D

只用于开发与构建的包用 `pnpm add -D` 装，运行时需要的包用 `pnpm add` 装。

**体征**：测试框架、Lint、构建器被写进 `dependencies`；或者反过来，运行时真的 `import` 的库（日期处理、请求库）被塞进 `devDependencies`，部署后报找不到模块。

**修复**：按「生产运行时要不要它」归类：不要的（vitest、playwright、eslint、构建器）用 `-D`；要的（UI 框架、请求库、状态库）用普通 `add`。


## 一次性命令用 `pnpm dlx`  
`TOOL-30` · constraint · judgment · pnpm-docs pnpm 文档 / pnpm dlx

只在这次跑一下的 CLI 用 `pnpm dlx <包>`；要长期用的工具装进项目，别全局装。

**体征**：CI 里 `npx create-xxx`（在多包管理器混用的仓库里，npx 会走 npm 的缓存与版本）；或把一个只在 CI 用一次的 CLI 全局装进基础镜像；或脚本里跑某个 CLI，但 `package.json` 里查不到它。

**修复**：一次性：`pnpm dlx <pkg> <args>`；长期：`pnpm add -D <pkg>` 并在脚本里用 `pnpm exec` 调它。


## CI 用 `--frozen-lockfile`  
`TOOL-31` · constraint · judgment · pnpm-docs pnpm 文档 / pnpm install > --frozen-lockfile

装依赖时用 `--frozen-lockfile`：lockfile 与 `package.json` 不一致就报错，而不是悄悄改掉 lockfile。

**体征**：提交里有莫名其妙的 lockfile 变动（没人改 `package.json`）；CI 与本地 `pnpm install` 装出的版本不同；`pnpm-lock.yaml` 的 conflict 用「重新生成」解决，而不是合并。

**修复**：CI 与部署脚本里用 `pnpm install --frozen-lockfile`；本地只在真的要改依赖时才跑普通 `pnpm install`，改完把 lockfile 一起提交。


## 用到的包必须写进依赖  
`TOOL-32` · constraint · judgment · pnpm-docs pnpm 文档 / Symlinked node_modules structure

源码里 import 的每个包都要写进这个包的 `package.json` 依赖里；不要靠「装的时候碰巧也装上了」来用。

**体征**：删掉 `node_modules` 重装后报 `Cannot find module`；本地（装过一堆东西）能跑、干净 CI 装不上；某个包只出现在 `pnpm-lock.yaml` 的传递依赖里，却在源码里被直接 import。

**修复**：把直接 import 的包显式加进来：`pnpm add <pkg>`。不要为了「先跑起来」去关掉严格设置或手工改 node_modules。


## `app/**/route.ts` 按 HTTP 方法名导出处理函数  
`TOOL-33` · constraint · scanner · next-js-docs Next.js 文档 / route.js / Reference / HTTP Methods

`app/` 下的 `route.ts`（`route.js`）里，为每个要响应的 HTTP 方法导出一个同名处理函数：`export async function GET(request)`、`export async function POST(request)` 等；函数自己返回一个响应对象（文档示例用 Web 的 `Response`，如 `Response.json(...)`、`new Response(...)`），而不是导出一个页面组件。

**体征**：`app/api/orders/route.ts` 里写 `export default async function handler(request)`；或方法函数返回普通对象 `{ ok: true }`，没包成 `Response`；或文件里放了 JSX 组件当接口用；或需要 DELETE 却只导出了 POST。

**修复**：按方法名导出，并显式把响应返回出去。文档第一个示例的形态就是最短写法：`export async function GET() { return Response.json({ message: 'Hello World' }) }`；要自定义状态码与响应头就 `return new Response('Success!', { status: 200 })`。只实现一部分方法就只导出那几项；`OPTIONS` 可以省略，同页注释写明没定义时 Next.js 会自动补一个并带 `Allow` 头。


## `metadata` 只能从 Server Component 的 page/layout 导出  
`TOOL-34` · constraint · scanner · next-js-docs Next.js 文档 / generateMetadata / generateMetadata function

页面元数据用 `layout` / `page` 里的 `export const metadata`（静态）或 `export async function generateMetadata`（动态）声明；这两个导出只在 Server Component 里被支持，所以不要把它们写进标了 `'use client'` 的组件文件。

**体征**：`'use client'` 打头的 `page.tsx` 里还留着 `export const metadata = { title: '…' }`；把 metadata 挂在 `components/` 里某个 client 组件的导出上，指望它给页面加标题；一个文件里同时有 `export const metadata` 和 `export async function generateMetadata`。

**修复**：把元数据挪到该路由段的 `page` 或 `layout`（Server Component）里；要随路由参数或外部数据变化就换成 `generateMetadata`，从 `props` 拿 `params`、`searchParams`。交互仍放在 client 子组件里，由 server 的 page 把它组合进来（见 TOOL-16），不必为了一段交互把 page 整体标成 client。


## `app/**/error.tsx` 必须是 Client Component  
`TOOL-35` · constraint · scanner · next-js-docs Next.js 文档 / error.js / Examples / Global Error

`app/` 下的 `error.tsx`（`error.js`）按错误边界用：文件首行加 `'use client'`，默认导出一个接收 `{ error, reset }` 的组件来渲染回退 UI。根级的 `global-error.tsx` 同样是 Client Component，并且要自带 `<html>` 与 `<body>`。

**体征**：`app/dashboard/error.tsx` 没有 `'use client'`；或 `'use client'` 被写在 import 之后、不再是指令；或默认导出的组件不接 `reset`，回退 UI 只剩一行「出错了」，用户除了刷新没有别的路；或在 `global-error.tsx` 里又写 `export const metadata`。

**修复**：首行写 `'use client'`；默认导出组件，props 取 `{ error, reset }`，把 `reset` 接到「重试」按钮上，把 `error` 交给错误上报（示例在 `useEffect` 里 `console.error(error)`）。要在根 layout / template 这一层也兜住，就另加 `app/global-error.tsx`，它自带 `<html>`、`<body>`。页面元数据仍留在该段的 page / layout 里（见 TOOL-34）。


## 用 `use()` 读 Promise 的前提：缓存、Suspense 边界、不 try/catch  
`TOOL-37` · constraint · judgment · react-19-docs React 文档 / use(promise) 的 Caveats

用 `use()` 读 Promise 时，Promise 必须来自缓存（渲染函数里不能新建），组件要在 Suspense 边界内；错误交给 Error Boundary，不能把 `use` 包进 try/catch。

**体征**：组件里出现 `try { const data = use(promise) } catch (e) { … }`；控制台报「Suspense Exception: This is not a real error!」，或者错误被本地 catch 吃掉、界面停在 loading；`use(fetch('/api/albums'))` 把取数写在渲染里，每渲染一次 fallback 闪一次。

**修复**：Promise 在渲染之外创建（事件处理、路由 loader、Server Component），或由模块级缓存、框架的缓存给出，保证同一份数据拿到同一实例；`use` 直接写在渲染里，外面包 Suspense、再套 Error Boundary；不要为了绕开挂起去读 `promise.status` 这类字段。


## 表单提交写成 Action，pending 与复位交给 React  
`TOOL-38` · constraint · judgment · react-19-docs React 文档 / Actions

表单提交写成一个 Action：`const [state, formAction, isPending] = useActionState(reducerAction, initialState)`，再把 `formAction` 交给 `<form action={formAction}>`；pending 与提交成功后的字段复位都由 React 负责，不要另外手写一份 pending state。

**体征**：组件里有 `const [isPending, setIsPending] = useState(false)`，提交函数里 `setIsPending(true)` 与 `setIsPending(false)` 夹着 await；成功后再手写一句把输入框清空；按钮的 `disabled` 绑在手写的 pending 上；提交串了两个，pending 提前变 false。

**修复**：把提交函数改成 Action（可以 async），用 `useActionState` 取三件套，表单写 `<form action={formAction}>`，按钮 `disabled={isPending}`；失败就从 Action 返回错误值，由 `state` 渲染。要留住输入值，就把它放进 state 再传给字段的 `defaultValue`。


## 截图基线要在生成它的环境里跑  
`TOOL-39` · constraint · judgment · playwright-docs Playwright 文档 / Visual comparisons / Introduction

`toHaveScreenshot()` 的基线图和跑它的环境绑在一起：同一宿主 OS、同一浏览器版本、同样的无头模式与设置；不同浏览器、不同平台各有各的基线。页面有意变了，用 `--update-snapshots` 重新生成基线，并把 `*-snapshots/` 目录连同测试文件一起提交进版本库。

**体征**：本地 `--update-snapshots` 生成基线、提交上去，CI 全红且重跑仍红；同一页面在开发机绿、在 Linux runner 上差异面积很大；仓库里只有一个平台后缀的基线，却在两种 runner 上跑；修红的方式是把 `maxDiffPixels` 一路调大。

**修复**：把跑测试的环境钉死：OS、浏览器版本、无头模式、视口与字体设置都在基线生成时定下来，基线在哪台机器或哪个容器里生成，就在哪里跑；每个平台各生成、各提交自己的基线。页面有意变化时跑 `npx playwright test --update-snapshots`，连同 `*-snapshots/` 目录一起提交，让图片 diff 进 code review；易变区域用 `stylePath` 的样式表盖掉，而不是放宽像素容差。


## 登录只做一次，状态文件不进版本库  
`TOOL-40` · constraint · judgment · playwright-docs Playwright 文档 / Authentication / Introduction

需要登录的用例不要在测试体里重跑登录流程：登录只在 setup project 里做一次，用 `storageState` 把浏览器状态存成文件，各 project 用 `use.storageState` 读回；这个文件里有 cookie 与 header，不能提交进版本库。

**体征**：每个 spec 的 `beforeEach` 里都 `goto('/login')` 再填表单、点提交；`git ls-files` 里能看到 `playwright/.auth/user.json`，review 的 diff 里带 cookie；CI 整套跑时失败集中在登录步骤，像是被限流；多个 project 各自登录一遍，套件时间随用例数线性涨。

**修复**：建 `tests/auth.setup.ts`，登录成功后 `await page.context().storageState({ path: authFile })`；config 里加一个 `{ name: 'setup', testMatch: /.*\.setup\.ts/ }` 的 project，业务 project 用 `use: { storageState: 'playwright/.auth/user.json' }` 并声明 `dependencies: ['setup']`；把 `playwright/.auth` 写进 `.gitignore`，状态过期就删掉重建。多个角色就多跑几个 setup，再按文件或 describe 用 `test.use({ storageState: … })` 各自指定。


## vi.mock 工厂里不要引用文件级变量  
`TOOL-42` · constraint · judgment · vitest-docs Vitest 文档 / vi.mock

`vi.mock` 的工厂函数里只碰工厂内部定义的值或 `vi.hoisted` 的返回值，不要直接引用文件级变量。

**体征**：`vi.mock('./api.js', () => ({ fetchUser }))` 里的 `fetchUser` 是文件顶部声明的 `vi.fn()`，跑起来工厂返回 `{ fetchUser: undefined }`，用例报 `fetchUser is not a function`；把 `vi.mock` 挪到文件末尾也不管用；有时报 `Cannot access ... before initialization`。

**修复**：把共享值挪进 `const mocks = vi.hoisted(() => ({ fetchUser: vi.fn() }))`，工厂里写 `mocks.fetchUser`。不要提升行为时用 `vi.doMock`，但它只影响调用之后的动态 import，已经静态导入的模块改不动。


## 假定时器开了要在 afterEach 里还原  
`TOOL-43` · constraint · judgment · vitest-docs Vitest 文档 / vi.useRealTimers

用了 `vi.useFakeTimers()` 的测试文件要在收尾调用 `vi.useRealTimers()`（通常放 `afterEach`），别把假定时器留给下一个用例。

**体征**：单个用例跑是绿的，整文件跑就红；后一个用例里的 `setTimeout` 回调永远不执行；`Date.now()` 返回测试里设死的日期；换一下用例顺序，失败跟着换位置。

**修复**：成对写：`beforeEach(() => { vi.useFakeTimers() })` 配 `afterEach(() => { vi.useRealTimers() })`。`advanceTimersByTime` 只在假定时器生效期间推进时间，别在还原之后调。


## 工作区内部依赖用 `workspace:` 协议  
`TOOL-45` · constraint · judgment · pnpm-docs pnpm 文档 / Workspace protocol (workspace:)

工作区里互相依赖的包，依赖值写 `workspace:` 协议（`"@acme/ui": "workspace:*"`），而不是交给注册表解析的版本范围。

**体征**：子包 `package.json` 里写 `"@acme/ui": "^1.2.0"`，而 `@acme/ui` 就在同一个工作区的 `packages/ui` 下；改完 `ui` 的代码，另一个包里跑起来还是旧行为——装的是注册表上那个版本。发布前才发现某个包依赖着自己还没发出去的内部包。

**修复**：把工作区内部的依赖改成 `"workspace:*"`；要别名时写 `"bar": "workspace:foo@*"`。发布时协议会被替换成目标包的实际版本，不用手工改回去。写死具体版本也能跑，但版本对不上时安装会失败——这是文档设计的失败方式，不是 bug。


## 按包跑脚本用 `--filter` 选包  
`TOOL-46` · constraint · judgment · pnpm-docs pnpm 文档 / Filtering

在工作区里只给一部分包跑脚本时，用 `pnpm --filter <选择器> <命令>` 把命令限定在选中的包上，而不是挨个 `cd` 进目录再跑。

**体征**：CI 脚本里一长串 `cd packages/ui && pnpm build && cd ../../apps/web && pnpm build`；新增一个包就忘加一段；想「跑所有应用」只能手写一遍目录列表，漏掉的包没人发现。

**修复**：换成一个选择器：`pnpm --filter "./apps/**" build`，或按包名 `pnpm --filter "@acme/*" test`；要把依赖一起带上，在选择器后缀 `...`（如 `pnpm --filter "@acme/ui..." test`）。担心名字拼错、一个包都没选中却被当成成功时，加 `--fail-if-no-match`，或在工作区设置里开 `failIfNoMatch`，让零命中直接非零退出。


## 测试里用 AxeBuilder 扫一遍并断言 violations  
`TOOL-48` · constraint · judgment · axe-playwright-docs axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder

Playwright 测试里用 `@axe-core/playwright` 的 `new AxeBuilder({ page }).analyze()` 扫当前页面，并把返回结果的 `violations` 当断言对象：非空就失败。只把 `results` 打进日志不算测过。

**体征**：测试里只有 `console.log(results)` 或 `expect(results).toBeTruthy()`；断言了 `results.passes.length > 0`；页面明显缺 `alt`、缺 `label` 时用例照样绿；`new AxeBuilder({ page }).analyze()` 前面没有 `await`，断言的是一个 Promise 对象。

**修复**：写成 `const results = await new AxeBuilder({ page }).analyze();` 再 `expect(results.violations).toEqual([]);`。失败时想直接看懂原因，就把 `violations` 映射成 `id` 加 `help` 的字符串数组再断言，别只打印整个对象。


## 覆盖 WCAG 层级要显式给两个 tag  
`TOOL-49` · constraint · scanner · axe-playwright-docs axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#withTags

用例里显式声明扫哪一层：`withTags(['wcag2a', 'wcag2aa'])` 两个 tag 一起给。只写 `withTags('wcag2a')` 只覆盖 A 级，AA 的成功准则一条都不会跑。

**体征**：`withTags('wcag2a')` 之后号称「AA 也扫了」；只写 `new AxeBuilder({ page })`，从没声明过层级；评审问「我们按哪一版 WCAG 扫」时答不上来；升级 axe-core 后测试结果不变，但规则条数变了。

**修复**：按项目声明的标准写 tag 数组：WCAG 2.0 A 加 AA 用 `withTags(['wcag2a', 'wcag2aa'])`，要更晚的层级再按文档的 tag 表加上 `wcag21a`、`wcag21aa`（同样是两个一起给）。把这份清单收进一个测试辅助函数，别在每个用例里各抄一遍。


## 排除第三方区域，不要整条关规则  
`TOOL-50` · constraint · judgment · axe-playwright-docs axe-core-npm 文档 / @axe-core/playwright README / AxeBuilder#exclude

不由本页负责的区域（第三方嵌入、广告位、供应商注入的 widget），用 `exclude('.selector')` 缩范围；只有确认整条规则对本项目不适用时才 `disableRules('rule-id')`。两种调用旁边都要写清理由：哪一家、为什么不可控、谁能删。

**体征**：`disableRules('color-contrast')` 后面没有任何注释；exclude 的选择器是 `#app`、`body` 这种整页范围；被排除的组件已换成自有实现，排除还在；排除清单散落在各个用例里。

**修复**：第三方区域写成 `new AxeBuilder({ page }).exclude('.third-party-widget').analyze()`，上一行注释写清「供应商嵌入、DOM 不可控、由谁跟进」。规则级豁免用 `disableRules('rule-id')` 时同样注释，并附豁免记录链接。排除清单集中一处，别散在用例里。


## incomplete 与 violations 分开处理  
`TOOL-52` · constraint · judgment · axe-core-docs axe-core 文档 / axe.run / Results Object

断言 `violations` 之外，把 `incomplete` 单独取出来处理：显式断言并附理由，或者落成一份人工复核清单。不要把它和 `violations` 混成一个数组，也不要只断言 `violations` 为空就收工。

**体征**：测试只读 `results.violations`；`incomplete` 被 `concat` 进 `violations` 一起断言（于是人工项变成红灯，被人顺手加进忽略列表）；CI 日志里从没出现过 `incomplete`；同一页面两次扫描 `incomplete` 数量变了，没人能解释。

**修复**：分两条断言，各给出口：`expect(results.violations).toEqual([]);` 之后单独处理 `results.incomplete`——要么把它映射成 review 清单（规则 id、target、help）写进构建产物或 PR 评论，要么断言为空并在旁边注明「这些节点已人工确认，见某条记录」。让 CI 对 `incomplete` 也红时，理由要写在同一处。


## lighthouserc 的三段：collect / assert / upload  
`TOOL-53` · constraint · judgment · lighthouse-ci-docs Lighthouse CI 文档 / Getting Started > Overview

`lighthouserc` 的 `ci` 下三段各管一件事：`collect` 跑 Lighthouse 并把报告落盘，`assert` 按阈值判定并用退出码表态，`upload` 把报告送到目标位置。阈值写在 `assert` 段，不写进 `collect`。

**体征**：只写了 `collect`，构建一片绿但什么都没拦；把 `assertions` 塞进 `collect` 的 `settings`；只配 `upload.target` 就以为上了质量闸门；`upload` 排在 `assert` 前，还没判定就先上传。

**修复**：按段归位：`ci.collect` 放 `url` / `staticDistDir` / `numberOfRuns`，`ci.assert` 放 `assertions` 或 `preset`，`ci.upload` 放 `target`。三段连着跑交给 `lhci autorun`。


## 断言键用审计 ID 或 `categories:<id>`，`error` 档才拦构建  
`TOOL-54` · constraint · judgment · lighthouse-ci-docs Lighthouse CI 文档 / configuration > assert > assertions

断言写成 `"<audit-id>": ["error"|"warn", { 阈值 }]`：守单条审计就按审计 ID 写，守分类总分就按 `categories:<categoryId>` 写，阈值属性写在 options 里。只有 `error` 档的失败会让进程以非零码退出。

**体征**：构建一直绿，日志里却全是断言失败（清一色 `warn`）；写了 `categories:performance` 就以为 LCP、CLS 被一起守住了；只给字符串档位、不给 options，于是拿默认阈值卡所有审计。

**修复**：按要守的对象选键：单条审计用审计 ID（`largest-contentful-paint`、`color-contrast`），分类总分用 `categories:<categoryId>`。按要守的值选属性：分数用 `minScore`，条数用 `maxLength`，毫秒这类数值用 `maxNumericValue`。同一套断言要分 URL 时用 `assertMatrix` 加 `matchingUrlPattern`；每个键都显式给 options，不靠默认值。


## v4 只写 `@import "tailwindcss"`，三条 `@tailwind` 指令已移除  
`TOOL-57` · constraint · judgment · tailwind-docs Tailwind 文档 / Removed @tailwind directives

v4 的 CSS 入口只写一条 `@import "tailwindcss";`；v3 的 `@tailwind base;`、`@tailwind components;`、`@tailwind utilities;` 三条是已移除的指令，v4 不再按它们引入 Tailwind。

**体征**：项目已经装到 v4，入口 CSS 仍是 `@tailwind base;` / `@tailwind components;` / `@tailwind utilities;` 三连；页面看上去完全没样式，但终端没有任何报错；或者为了「保险」把 `@import "tailwindcss";` 追加在三条之后，两套引入叠在一起。

**修复**：把三条整段删掉，换成一条 `@import "tailwindcss";`，放在入口 CSS 顶部；自己的其它 `@import` 放在它后面（v4 会自己打包这些导入，见 `Tailwind 文档 / Build-time imports`）。升级工具 `npx @tailwindcss/upgrade` 会顺带改这一处，但跑完要看 diff。


## v4 的主题配置写在 CSS 的 `@theme` 里，旧 JS 配置只能走 `@config`  
`TOOL-58` · constraint · judgment · tailwind-docs Tailwind 文档 / Theme variables / What are theme variables?

v4 的主题与自定义配置写在 CSS 的 `@theme` 块里，作为 `--color-*`、`--font-*`、`--breakpoint-*` 这类主题变量；`tailwind.config.js` 不再被自动读取——要沿用旧 JS 配置，只能在入口 CSS 用 `@config` 显式引入，而 `@config` 是 v3 兼容手段，不是 v4 的常规配置位置。

**体征**：仓库里还留着 `tailwind.config.js`，刚改过 `theme.extend.colors` 但在 v4 里不生效；`@theme` 与 config 同时存在、只有一半值生效；或者有人「修好」了报错，做法是删掉 config 却没把值搬进 CSS。

**修复**：把 config 里的主题值逐项写成 `@theme` 里的 CSS 变量，命名跟着命名空间走（颜色 `--color-*`、字体 `--font-*`、断点 `--breakpoint-*`），搬完删掉配置文件。确实要整套沿用旧 JS 配置（旧插件、旧预设）时，在入口 CSS 用 `@config "../tailwind.config.js";` 显式引入。另外 `corePlugins`、`safelist`、`separator` 这三个选项 v4 不支持，safelist 改用 `@source inline()`。


## Vite 项目接入 v4 用 `@tailwindcss/vite` 插件，不是 postcss 里的 `tailwindcss`  
`TOOL-59` · constraint · judgment · tailwind-docs Tailwind 文档 / Using Vite

Vite 项目接入 v4 用 `@tailwindcss/vite` 插件：`vite.config` 里 `import tailwindcss from "@tailwindcss/vite"`，再放进 `plugins: [tailwindcss()]`；postcss 配置里那行 `tailwindcss` 在 v4 指不到插件——PostCSS 插件搬到了 `@tailwindcss/postcss` 包，v3 那个 `tailwindcss` 包不再是 PostCSS 插件。

**体征**：`vite.config.ts` 里没有 `tailwindcss()`，样式全靠 `postcss.config.mjs` 的 `tailwindcss: {}`；装的是 v4 的 `tailwindcss`，postcss 配置却一行没改；升级后报 PostCSS 插件解析/加载类错误，或 `app.css` 里写什么都不产出；同时装了 `@tailwindcss/postcss` 但仍写着旧键名。

**修复**：装 `tailwindcss` 与 `@tailwindcss/vite`，在 `vite.config.ts` 里 import 插件并放进 `plugins` 数组（位置没有要求，跟着其它插件即可）；再把 postcss 配置里的 `tailwindcss` 项删掉——如果那个 `postcss.config.mjs` 只为 Tailwind 存在，整个文件可以删。项目里还挂着 `postcss-import`、`autoprefixer` 的，文档说 v4 已自己处理导入与前缀，这两项可以撤。


## v4 只支持现代浏览器：Safari 16.4 / Chrome 111 / Firefox 128  
`TOOL-60` · constraint · judgment · tailwind-docs Tailwind 文档 / Browser requirements

v4 的浏览器基线是 Safari 16.4、Chrome 111、Firefox 128；低于这些版本的浏览器不在这条基线内，要覆盖它们就留在 v3.4，别升 v4。

**体征**：项目升到了 v4，而 `browserslist` 或验收清单还停在 iOS 15 / Safari 15 这一档；需求里写着要兼容旧安卓 WebView 或 IE；真实旧设备上打开是「有 HTML 没样式」，而不是某几个圆角不对。

**修复**：把目标浏览器基线定到 Safari 16.4 / Chrome 111 / Firefox 128 起，再引 v4。覆盖要求比这更旧时，文档给的方案是留在 v3.4 直到浏览器支持要求变化——不要一边升 v4 一边承诺旧浏览器，那部分只能另出一条降级产物。


## 任意值里引用 CSS 变量改用圆括号：`bg-(--brand)`  
`TOOL-61` · constraint · judgment · tailwind-docs Tailwind 文档 / Variables in arbitrary values

任意值里用 CSS 变量的简写改成圆括号：`bg-(--brand)`、`text-(--fg)`；v3 的方括号写法 `bg-[--brand]` 在 v4 里不再是变量简写。

**体征**：类名里成片出现 `bg-[--brand]`、`text-[--fg]`、`border-[--line]`、`p-[--space]`；升级后这些声明对应的颜色或间距全没了，同页其它 utility 正常；`grep` 出来的 `-[--` 在 v3 分支里是能用的老写法。

**修复**：把 `-[--变量名]` 改成 `-(--变量名)`，只动「方括号里以 `--` 开头、且整段就是变量名」的那类类名；`bg-[#123456]`、`bg-[url(./a.png)]`、`w-[calc(100%-2rem)]` 这类真任意值一律不动。升级工具会处理大部分，跑完按 `-[--` 复核一遍残余。

