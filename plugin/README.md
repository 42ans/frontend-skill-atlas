![42ANS Workshop](https://raw.githubusercontent.com/42ans/frontend-skill-atlas/main/assets/brand/logo-horizontal-banner.svg)

# LLM 前端技能图鉴

把本仓库装进 DeepSeek Harness：1 个启动技能、9 个模块导览技能、3 个工具，以及一页设置。npm 包名是 `dsh-skill-frontend-atlas`。

这里的每条建议都能翻回一本人写的书或一份官方规范的页码/条款；约束另可来自业界公开的规则集（Web Interface Guidelines、humanizer 这些），同样逐字引原文。没出处的判断会被明确标成「你的判断」。这个包不提供「风格」——它提供**取舍的依据**。

## 装

```bash
# 从 npm（发布后）
dsh plugin --profile <你的 profile> add dsh-skill-frontend-atlas

# 从本地目录
dsh plugin --profile <你的 profile> add link:<本包绝对路径>
```

装完会话里会多出 10 个技能，都不会自动加载：

- `frontend-design` —— 启动技能：判断这次该装哪个模块、按什么顺序做、交付前怎么验收；
- `ui-design` / `copywriting` / `accessibility-review` / `dataviz` / `design-system` / `ux-design` / `motion-design` / `perf-security` / `tooling` —— 每个模块一个导览技能，正文里有一张**自动维护的目录**（见下）。

## 三个工具

| 工具 | 什么时候用 |
| --- | --- |
| `atlas_brief` | 写第一行 HTML/CSS 之前。给它一句话，回 8–15 条要遵守或要取舍的决定 + 出处 + 本库没有出处的部分 |
| `atlas_lookup` | 要动手改的那 3–5 条，取原文（断言、体征、修复、页码引文），或取 1 个案例 |
| `atlas_check` | 交付前扫源码，报命中与修法，并说明还有多少条只能人看 |

## 目录表是动态的

模块导览技能的「本模块有什么」不是写死的：插件在 `get()` 时按**当前开关**只列启用的分区，合计跟着变。
安装目录是共享的，所以不改写文件，只在交给模型的那一刻渲染。卸载某个分区后，`atlas_lookup` 也会直接拒绝那个分区的 ID——表是地图，工具才是闸门。

## 设置页

装好之后 **Settings → LLM 前端技能图鉴**（侧栏底部那个齿轮）。页面上能改三件事，都是**就地生效**：写进当前 profile 的配置，插件不重启，下一次工具调用就读到新值。

| 项 | 默认 | 作用 |
| --- | --- | --- |
| 知识库目录 | 空 = 用包内 `references/` | 填本仓库克隆的绝对路径，就能跟着仓库更新，不必重装插件 |
| 默认决定条数 | 12（8–15） | `atlas_brief` 没收到 `max` 时给几条 |
| 模块开关 | 全开 | 关掉的模块不再出现在技能列表里，条目也查不到 |

同样的值也可以直接写在 `cordis.patch.yml` 里（没写的都按默认）：

```yaml
# <profile>/cordis.patch.yml 里
- id: frontend-skill-atlas
  config:
    libraryPath: C:/path/to/frontend-skill-atlas
    defaultMax: 10
    modules: { motion: false }
    partitions: { wcag: false }
```

这些字段全部是 schemastery 的 `.volatile()`——DSH 设置面板只投影 volatile 字段，所以这是能被界面编辑的前提（代价是取值必须 `.get()`，`lib/index.js` 里统一走 `readConfig`）。

## 包里有什么

- `skills/<技能>/SKILL.md` —— 技能正文（启动技能 + 9 个模块导览）；
- 9 个模块技能的 `tables/<分区>.md` —— 分区逐条表（ID 字母序，共 96 张）；
- 9 个模块技能的 `index.md` —— 构建期的全量目录（运行时看到的是裁剪版）；启动技能没有表；
- `references/atlas/**` —— 729 条原始条目，每条带页码或章节与逐字引文，这是「可溯源」的底；
- `references/tells/tells.md` —— 729 条的「体征」汇总（怎么看出来违反了），与 `atlas_check` 报的命中互补；
- `references/packs/*.md`、`references/rules/*.md`、`references/AGENTS.md`、`references/llms.txt` —— 没有模块目录时的退路；
- `references/modules/*.json` —— 模块与来源登记（模块 → 域、来源 → 标题与档位）；
- `references/cases/` —— 案例（当前只有登记表，条目还没收）；
- `references/atoms.json` —— 机器可读索引（前端可直接读，不必解析 markdown）；
- `lib/core/**` —— 知识服务本体（纯 Node，与 DSH 无关）；
- `lib/client.js` —— 设置页（浏览器那一半，跑在页面里，走宿主的 React 与主题令牌）；
- `assets/brand/` —— 42ANS WORKSHOP 的标识（设置页与 README 用的是同一份文件；README 用透明底黑色横版 `logo-horizontal-banner.svg`，尺寸只比一级标题大一点）；
- `locale/` —— 插件在 DSH 里的显示名与描述（`meta.title` / `meta.description`，中英各一份）；没导出 `./locale/*.json` 时 DSH 会退回去显示 npm 包名；
- `scripts/scan.mjs` —— 零依赖的源码扫描器，127 条启发式检查（对比度、字号、动效、渐变、`lang`、表单与 ARIA 结构、框架迁移残留等）。

```bash
node <本包目录>/scripts/scan.mjs src/index.html
```

扫描器只读 CSS/HTML 源码，不看渲染像素，**误报率不为零**；它给线索，不下判决。

## 不会带来的副作用

- **`lib/` 不联网、不起子进程、不读环境变量、不写安装目录**；
- 不覆盖你自己的技能：rank 是 bundled 级别，你写的同名 `ui-design` 永远优先；
- 不加载正文就只占一行目录（名字 + 一句话），正文在模型调用时才读。

## 许可

代码（`lib/`、`scripts/`）**GPL-3.0-or-later**；内容（`skills/`、`references/`、`locale/`）**CC-BY-SA-4.0**；`assets/brand/` 里的名称与标识是 **42ANS WORKSHOP** 的品牌资产，不在上面两档内。

两份许可都允许分支用更高版本分发，但依据不同：代码靠 `GPL-3.0-or-later` 的「或更高版本」表述；改编内容靠 CC-BY-SA-4.0 §2(a)(5)(B)（逐字副本仍按 4.0）。条文对照见包内 `LICENSE.md` §1.2。

**引文不属于本包的许可范围**——那些逐字片段属于原书作者，只在引用与评论的目的下使用。出处清单见包内 `NOTICE`，许可切分见 `LICENSE.md`，品牌边界见 `LICENSE.md` §8。
