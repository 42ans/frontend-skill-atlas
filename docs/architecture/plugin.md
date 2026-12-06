# DSH 插件（plugin/）

> 这份文档回答：为什么插件是这个形状，哪些决定不能随手改，以及升级 DSH 时会坏在哪。

## 1. 结论先说

`plugin/` 是一个**独立的 npm 包**（`dsh-skill-frontend-atlas`），装进 DSH 的 profile 后，会话技能目录里多出 **8 个技能**（1 个启动技能 + 7 个模块导览）与 **3 个工具**（`atlas_brief` / `atlas_lookup` / `atlas_check`）。它同时是：

- **bundle**：`package.json` 里 `dsh.bundle.patch` 指向 `cordis.patch.yml`，安装时向 profile 的配置插一行；
- **plugin**：`lib/index.js` 导出 cordis 插件（`name` / `inject` / `apply` / `Config`），在 `apply` 里注册一个技能提供者与三个工具。

两条腿都是 DSH 官方已有的机制，形状照官方 `@deepseek-ai/dsh-skill-badge`（最小的「技能型插件」样例）与 `@deepseek-ai/dsh-tool-todo`（最小的「工具型插件」样例）。

**`plugin/` 是纯产物**：仓库里的 `core/`（知识服务本体）、`adapters/dsh/`（适配层与包元数据）、数据目录三者拼出整个包。手写的东西在 `adapters/dsh/` 里，不在 `plugin/` 里——这样「代码与配置由人负责」这条规矩仍然成立，而且 `--check` 能覆盖到包的每一个文件。

## 2. 为什么不直接用 `dsh-skill-filesystem` 的 `bundledSkillDir`

`dsh-skill-filesystem` 有一个 `bundledSkillDir` 配置，看起来正好能把本包的 `skills/` 目录指出去。但它要的是**绝对路径**，而 `cordis.patch.yml` 是静态 YAML，不知道包被装在哪里。

自己写 provider 就没有这个问题：`import.meta.url` 就能算出包根。代价是二十几行代码，换来可移植。

## 3. 决定清单

| 决定 | 取值 | 为什么不能随手改 |
| --- | --- | --- |
| provider 名 | `frontend-atlas` | `runtime` 是 DSH 保留名 |
| 候选 rank | `BUNDLED_SKILL_RANK`（600） | 比用户目录（100–500）远，**用户自己写的同名技能必须能盖过本包**；改小就成了覆盖层 |
| `resourceBase` | 包根，`kind: 'directory'` | tool-skill 让模型「按这个基准解析技能里的相对路径」。改错 → 模型点开的全是空文件，而且不报错 |
| 路径形态 | 正文里统一 `references/…`、`scripts/…` | 源仓库里是 `packs/…`、`atlas/…`、`tools/…`，在包里都不存在；由 `build-plugin` 改写并检查 |
| `list()` | 只读 frontmatter | 目录里只要有名字与一句话；读正文会让每次列技能都付全文的 token |
| `get()` 插目录 | `<!-- ATLAS:INDEX -->` 换成**当前开关下**的模块目录 | 安装目录共享、多 profile 配置不同，**不能改写文件**；表必须与开关一致，否则模型按过期地图找路 |
| 关掉的模块 | 技能**不列**在 `list()` 里 | 列出来只会给人一张空目录，比不出现更坏 |
| 工具数 | 3 个 | 少于 10 个，不需要 Tool Search（Anthropic 的判据是定义 >10K tokens 或 10+ 工具）；案例并进 `lookup`（`kind: 'case'`），不单独占一个 |
| 权威闸门 | 在工具，不在表 | 分区卸载后 `lookup` 直接拒绝该分区的 ID，哪怕模型记得。表只是地图 |
| 依赖 | peer：`dsh-skill` / `dsh-tools` 精确 `0.2.2-rc.1`、`cordis ~4.1.0`；依赖：`schemastery ~3.19.0` | 官方工具插件就这么锁；升级 DSH 要跟着改（见 §5） |
| 运行时行为 | 只读文件；不联网、不起进程、不读环境变量 | 插件在宿主进程内执行，权限等于宿主 |

## 4. 生成 vs 手写

`tools/build-plugin.mjs` 把三份源码拼成整包，**`plugin/` 里没有一个手写文件**：

```
源码：core/**                        → lib/core/**（逐字节复制，有闸门断言）
      adapters/dsh/host.mjs          → lib/index.js（只改一行 import：'../../core/' → './core/'）
      adapters/dsh/{package.json,cordis.patch.yml,README.md,icon.svg,locale/}
                                     → 同名文件
      dist/skills/**                 → skills/**（路径改写）
      dist/{packs,rules,tells,AGENTS.md,llms.txt}  → references/**
      atlas/**                       → references/atlas/**（加 SPDX 行，路径改写）
      modules/**、cases/**           → references/{modules,cases}/**
      tools/scan.mjs                 → scripts/scan.mjs（只改一行 import，引擎在 lib/core/scan/）
      dist/atoms.json                → references/atoms.json（裁到运行时字段）
      LICENSE* / NOTICE              → 同名文件
```

边界这样划的理由：知识服务（`core/`）要与宿主解耦，所以它不能住在 `plugin/` 里；适配层（`adapters/`）
是可以被别的宿主复用的第一份实现；`plugin/` 只是打包结果。`build-plugin --check` 逐个比内容，
`core-purity` 再独立断言 `plugin/lib/core/` 与 `core/` 逐字节一致——有人偷偷在打包时改逻辑就会被抓住。

路径改写的规则在 `build-plugin.mjs` 的 `REWRITES` 里，顺序有意义（长的先替换），前置断言 `(?<![\w/.-])` 防止把已改好的 `references/packs/` 再改一次。

## 5. 已知会坏的地方

1. **DSH 升版**：`@deepseek-ai/dsh-skill` 与 `dsh-tools` 都是精确锁（现为 `0.2.2-rc.1`），peer 兼容检查会拦下。要么改版本号重发，要么用户侧在 profile 的 `compatibility.json` 里加豁免。这是**预期内的维护成本**，不是 bug。
2. **bundle 自指**：`cordis.patch.yml` 里的 `name` 指向本包自己（官方样例指向一个依赖包）。理论上可解析——包就在 profile 的 `node_modules` 里——但没有先例。若某版 DSH 装不上，退路是照 badge 拆成两个包（bundle + provider），多一次发布，其余不变。
3. **技能名冲突**：别的插件也提供同名技能时，DSH 按 rank 取近的。本包排最后，冲突时**别人赢**，这是刻意选择。模块化之后要留意的冲突面变大了 8 倍（`ui-design` / `copywriting` / `dataviz` 这类通用名很可能被别人也占）——规则不变：别人赢。
4. **正文里的路径断链**：不报错、不提示，只是模型读不到。所以 `plugin-test` 把「正文提到的每个 `references/…` 都存在」当成硬闸门。

## 6. 验证

```powershell
node tools/gates.mjs --fix        # 一条命令：重建 dist/、技能表、plugin/，再跑完所有闸门
node tools/plugin-test.mjs        # 契约 + 目录裁剪 + 三个工具真跑 + 打包面
node tools/core-purity.mjs        # core 零宿主依赖、plugin/lib/core 逐字节一致
```

`plugin-test` 现在**装了 DSH 的三个包**（`dsh-tools` / `dsh-skill` / `schemastery`，都是 devDependencies），
所以它能真的 `import` 插件入口、真的注册三个工具、真的调 `execute()`——用一个假的 `ctx` 提供
`skills.registerProvider` 与 `tools.register`。它验证：`apply` 注册了 provider 与 3 个工具、
`list()` 字段齐全且**随配置变**（关掉一个模块，它的技能要消失）、`get()` 把目录插进正文且
**随分区开关变**（关掉两个分区，合计要从 142 掉到 79）、正文路径都存在、`atlas_brief` 给出带出处的
决定、`atlas_lookup` 取得到原文并拒绝一次要 4 条、`atlas_check` 报得出命中与「只能人看」的条数、
`files` 白名单盖住全部 642 个文件、包里没有研究材料、体积 < 3 MB。

真机验证（不碰正在用的 profile）：

```powershell
dsh plugin --profile atlas-test add link:<本仓库>/plugin
```

## 7. 装出来是什么样

```
<profile>/node_modules/dsh-skill-frontend-atlas/
├── lib/index.js            DSH 适配层：provider + 3 个工具 + Config（由 adapters/dsh/host.mjs 生成）
├── lib/core/               知识服务本体，21 个文件，与仓库 core/ **逐字节一致**
├── skills/frontend-design/SKILL.md        启动技能（路由 + 五条禁令）
├── skills/<模块>/SKILL.md                 9 个模块导览（正文带 <!-- ATLAS:INDEX --> 占位）
├── skills/<模块>/index.md                 构建期全量目录（运行时看到的是裁剪版）
├── skills/<模块>/tables/<来源>.md         94 张分区表（ID 字母序）
├── references/             packs 18 · rules 14 · tells 1 · atlas 729 · modules · cases · AGENTS · llms · atoms.json
├── scripts/scan.mjs        127 条静态检查的 CLI 壳（引擎在 lib/core/scan/）
└── LICENSE / LICENSE-CONTENT / LICENSE.md / NOTICE
```

约 2,465 KB（未压缩，`build-plugin` 每次打印同一个数）：里面 ~1 MB 是 `atlas/` 的 489 条原文——那是「每条都能翻回页码」的兑现方式，
砍掉它这个库就和别的规则清单没区别了；另有 ~90 KB 是 66 张分区表，它们让模型不必一次读完一个模块。
