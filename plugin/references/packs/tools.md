<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# tools（70 条）

> 自动生成：只列断言与摘要，完整条目（体征、正反例、边界）在 `references/rules/tools.md`。
> 「约束」是不许违反的；「建议」按情境取舍。
> 读完本包再写代码；本包是「没有模块目录时的退路」，有目录时按 `skills/frontend-design/SKILL.md` 的路由走。

## 约束

- **[P1] 只有 `VITE_` 前缀的变量进客户端**（`TOOL-07`）：没前缀读不到；加了前缀的密钥会被打进产物
- **[P1] React 19 用 `createRoot` 挂载，不再 `ReactDOM.render`**（`TOOL-11`）：旧的 render 入口在 19 里被移除，残留就是运行时崩
- **[P1] React 19 水合用 `hydrateRoot`**（`TOOL-12`）：SSR 页面在客户端接管的入口换了，`ReactDOM.hydrate` 已移除
- **[P1] Next.js 只有 `NEXT_PUBLIC_` 进浏览器**（`TOOL-17`）：其余变量只在服务端可读；给密钥加这个前缀等于公开
- **[P1] 不在测试里等固定时长**（`TOOL-26`）：`waitForTimeout` 只买来两个结果：慢，或者偶发红
- **[P1] `app/**/route.ts` 按 HTTP 方法名导出处理函数**（`TOOL-33`）：导出的是 GET/POST 这类方法函数，不是页面组件
- **[P1] `metadata` 只能从 Server Component 的 page/layout 导出**（`TOOL-34`）：Client Component 里导出 metadata 不在支持范围内
- **[P1] `app/**/error.tsx` 必须是 Client Component**（`TOOL-35`）：错误边界文件要 `'use client'`，默认导出回退组件
- **[P1] 用 `use()` 读 Promise 的前提：缓存、Suspense 边界、不 try/catch**（`TOOL-37`）：缓存的 Promise、Suspense 边界、别塞进 try/catch
- **[P1] 表单提交写成 Action，pending 与复位交给 React**（`TOOL-38`）：useActionState 的 formAction，别手写 pending
- **[P1] 登录只做一次，状态文件不进版本库**（`TOOL-40`）：一次登录存成 storageState，比每个用例重登又快又稳
- **[P1] vi.mock 工厂里不要引用文件级变量**（`TOOL-42`）：工厂在 import 之前执行，外面声明的变量那时还没赋值
- **[P1] 假定时器开了要在 afterEach 里还原**（`TOOL-43`）：假定时器一直接管到 useRealTimers 被调用
- **[P1] 测试里用 AxeBuilder 扫一遍并断言 violations**（`TOOL-48`）：`analyze()` 拿结果，不按 violations 断言等于没测
- **[P1] 覆盖 WCAG 层级要显式给两个 tag**（`TOOL-49`）：`withTags` 是限定范围，只给一个 tag 就只扫那一层
- **[P1] incomplete 与 violations 分开处理**（`TOOL-52`）：只断言 violations 为空，等于把待复核项当成通过
- **[P1] 断言键用审计 ID 或 `categories:<id>`，`error` 档才拦构建**（`TOOL-54`）：键分审计与分类两层，档位不为 error 就拦不住
- **[P1] v4 只写 `@import "tailwindcss"`，三条 `@tailwind` 指令已移除**（`TOOL-57`）：留着 `@tailwind base` 三条，在 v4 里等于没引入
- **[P1] v4 的主题配置写在 CSS 的 `@theme` 里，旧 JS 配置只能走 `@config`**（`TOOL-58`）：JS 配置不再自动读取，旧文件要显式 @config 引入
- **[P1] Vite 项目接入 v4 用 `@tailwindcss/vite` 插件，不是 postcss 里的 `tailwindcss`**（`TOOL-59`）：postcss 配置里那行 tailwindcss 在 v4 已不是插件
- **[P1] v4 只支持现代浏览器：Safari 16.4 / Chrome 111 / Firefox 128**（`TOOL-60`）：v4 依赖 @property 与 color-mix，旧浏览器整包不工作
- **[P2] Vite 脚手架用 `--` 转发模板参数**（`TOOL-01`）：npm 7+ 少了第二个双横线，模板参数会被 npm 吃掉
- **[P2] Vue 3 用 `npm create vue@latest` 起项目**（`TOOL-02`）：官方脚手架会依次问 TypeScript、路由、测试等选项，别手搭
- **[P2] `index.html` 在 Vite 里是入口，不是静态壳**（`TOOL-04`）：它被当作源码、进模块图；挪进 public/ 就丢了整套解析
- **[P2] 不要写 `%PUBLIC_URL%` 占位符**（`TOOL-05`）：Vite 里它不会被替换，只会变成字面路径
- **[P2] `public/` 里的文件用根绝对路径引用**（`TOOL-06`）：写 `public/icon.png` 会 404，要写 `/icon.png`
- **[P2] 部署到子路径要设 `base`**（`TOOL-08`）：不设 base，构建产物里的资源路径会指向站点根，整页白屏
- **[P2] 生产构建默认按 Baseline 出包**（`TOOL-09`）：默认目标已经是现代浏览器，要支持更老的得显式调低
- **[P2] SFC + 组合式 API 用 `<script setup>`**（`TOOL-10`）：官方推荐的语法，别手写 setup() 再逐项 return
- **[P2] 函数组件别用 propTypes 与 defaultProps**（`TOOL-13`）：19 里 propTypes 被静默忽略，defaultProps 换成默认参数
- **[P2] 取 DOM 节点用 ref，不用 `findDOMNode`**（`TOOL-14`）：19 里它被移除；ref 也顺带把「跨组件找节点」这个坏习惯断掉
- **[P2] `app/` 下的页面默认就是 Server Component**（`TOOL-15`）：不用加指令；加了 `'use client'` 反而把数据获取推回浏览器
- **[P2] `'use client'` 加在具体交互组件上**（`TOOL-16`）：标在哪个文件，它的全部 import 与子组件都进客户端包
- **[P2] Vitest 装成 devDependency**（`TOOL-19`）：不要全局装，也别每次 npx 现场拉一份
- **[P2] Vitest 默认只收 `.test.` 与 `.spec.` 文件**（`TOOL-20`）：名字不合规的测试不会报错，只会被静默跳过
- **[P2] 测 DOM 要显式换测试环境**（`TOOL-21`）：默认是 node，没有 document；要测组件就显式切环境
- **[P2] 覆盖率不在 Vitest 核心里**（`TOOL-22`）：要另装 coverage-v8，否则 `--coverage` 报缺包
- **[P2] CI 里用 `vitest run`，别用裸 `vitest`**（`TOOL-23`）：裸命令在本地进 watch，在 CI 才自动 run——脚本里别赌
- **[P2] Playwright 用官方脚手架初始化**（`TOOL-24`）：它会把配置、示例与浏览器安装一起建好
- **[P2] 用 `webServer` 让测试自己起服务**（`TOOL-25`）：别要求人先手动开 dev server，再跑测试
- **[P2] 定位器优先用用户可见属性**（`TOOL-27`）：role / label 挂的是契约；CSS 层级挂的是当时的实现
- **[P2] 失败重试时靠 trace 看现场**（`TOOL-28`）：CI 首次重试自动采 trace；没有它就是「重跑一次就好了」
- **[P2] 开发依赖用 `pnpm add -D`**（`TOOL-29`）：装错栏位会让生产镜像带上测试与构建工具
- **[P2] 一次性命令用 `pnpm dlx`**（`TOOL-30`）：与 `npx` 对应；不落依赖、也不污染全局
- **[P2] CI 用 `--frozen-lockfile`**（`TOOL-31`）：CI 里它默认就开；本地要显式加，别让锁文件被静默改写
- **[P2] 用到的包必须写进依赖**（`TOOL-32`）：pnpm 的布局只让声明的包可访问，兜底不是契约
- **[P2] 截图基线要在生成它的环境里跑**（`TOOL-39`）：换机器换浏览器，截图红了不一定是页面坏了
- **[P2] 工作区内部依赖用 `workspace:` 协议**（`TOOL-45`）：内部包写 `workspace:*`，pnpm 只认工作区里的那份
- **[P2] 按包跑脚本用 `--filter` 选包**（`TOOL-46`）：选中的包才跑；多个 `--filter` 叠起来是并集
- **[P2] 排除第三方区域，不要整条关规则**（`TOOL-50`）：误报要缩范围并写理由，否则最后只能整体关掉检测
- **[P2] lighthouserc 的三段：collect / assert / upload**（`TOOL-53`）：采集、判定、上报各归各段，阈值不属于 collect
- **[P2] 任意值里引用 CSS 变量改用圆括号：`bg-(--brand)`**（`TOOL-61`）：`bg-[--brand]` 在 v4 要写成 `bg-(--brand)`

## 建议

- **新 React 应用从官方推荐框架起步**（`TOOL-03`）：自己拼 React + 路由 + 数据层，等于绕开了文档给的路
- **页面图片用 `next/image` 的 `<Image>`**（`TOOL-18`）：裸 `<img>` 拿不到尺寸、格式与懒加载那套优化
- **函数组件的 `ref` 当普通 prop 传**（`TOOL-36`）：ref 在 19 里是普通 prop，不必再包 forwardRef
- **用例要能单独跑，不靠前一个用例的残留**（`TOOL-41`）：顺序一换就红，说明状态藏在用例之间
- **多环境测试用 test.projects 分项目**（`TOOL-44`）：node 与 jsdom 各成一个项目，环境各写各的
- **多包共用的依赖版本写进 `catalog:`**（`TOOL-47`）：版本只写一处：工作区的 catalog 定值，包里引用
- **axe 只覆盖可机器判定的那部分**（`TOOL-51`）：剩下的进 needs review，得人工复核，不是通过
- **断言分 `error` 与 `warn` 两档，别全塞 `error`**（`TOOL-55`）：全 error 把抖动审计变成天天红的噪音
- **每个 URL 跑多次，断言按中位数判定**（`TOOL-56`）：单次跑分天生会抖，多次加 median 才守得住阈值
- **工作区成员要在 `pnpm-workspace.yaml` 的 `packages` 里声明**（`TOOL-62`）：光有文件不够，不写 `packages` 工作区只剩根包
- **经打包器产出的前端项目把 `moduleResolution` 设成 `"bundler"`**（`TOOL-63`）：打包器解析要用 bundler 模式，相对导入不写扩展名
- **`paths` 不改变 tsc 的输出，别名必须在打包器里成对配**（`TOOL-64`）：`paths` 只影响解析，运行时映射得由打包器提供
- **为 `paths` 找基准不必设 `baseUrl`**（`TOOL-65`）：`baseUrl` 是给 AMD 的，paths 已不再需要它
- **开 `verbatimModuleSyntax` 后，类型导入必须写 `type` 修饰符**（`TOOL-66`）：带 type 的被整个丢掉，不带的一律留在产物里
- **ESLint 的配置是项目根的 `eslint.config.js`，导出配置对象数组**（`TOOL-67`）：一份数组，不是过去那种单个带 extends 的对象
- **旧 `.eslintrc` 在 v9 默认不加载，不是「已删除」**（`TOOL-68`）：flat config 是默认格式，旧格式要显式开启才读
- **`ignores` 单独成一个配置对象，才是全局忽略**（`TOOL-69`）：带 rules 的对象里写 ignores 只是那一段的排除
- **`files`/`ignores` 用 minimatch，相对配置文件所在目录求值**（`TOOL-70`）：相对基准是配置文件，不是当前目录；取反仍写 `!`
