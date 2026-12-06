# 发布形态（release）

> 目标：这个库要能被别人**装得上、跑得动**，而不只是在本机跑得通。
> 本文只写「发布前必须解决什么」与已定的取舍；插件机制细节见 [`plugin.md`](plugin.md)。

## 1. 阻塞项：全部已解决

| 原阻塞 | 现状 |
| --- | --- |
| 没有 `LICENSE` | ✅ 代码 `LICENSE`（GPL-3.0-or-later）+ 内容 `LICENSE-CONTENT`（CC-BY-SA-4.0）+ 切分表 `LICENSE.md` + 引文豁免 `NOTICE` |
| 根 `package.json` 是 `private: true` | ✅ 保持 private：根是**构建仓**，发布物是 `plugin/`；用不着给构建仓开 npm |
| 没有版本号与变更记录 | ✅ `plugin/package.json` 有 `version 0.8.0`；`CHANGELOG.md` 记变更（库的版本跟它走） |
| `dist/skills/` 没有 `references/`（路径断） | ✅ 不再是发布形态。发布物是 `plugin/`，由 `build-plugin` 生成 `references/` 并改写全部路径 |

## 2. 分发边界（先划清，免得发布即侵权）

**进包**（`plugin/files` 白名单，`license-check` 与 `plugin-test` 双重检查）：`lib/`、`skills/`、`references/`、`scripts/scan.mjs`、`locale/`、`assets/brand/`、`icon.svg`、`cordis.patch.yml`、`README.md`、`LICENSE`、`LICENSE-CONTENT`、`LICENSE.md`、`NOTICE`。`tools/render-check.mjs` 要本机 Chrome，是仓库侧的开发工具，**不进包**。

**不进包**：`sources/`（已购电子书与快照）、`extracts/`（抽取文本与页图）、`vendor/`（上游整仓副本）、`research/`（上游原文摘录）、`eval/`（含书页截图）。前四个已进 `.gitignore`，并都在 `NOT_SHIPPED` 清单里被机器检查。

**引文**：原子里的逐字引文不进本库的许可范围，只在引用/评论目的下使用；出处清单在 `NOTICE`。

## 3. 已定的三种形态

### A. DSH 插件（首发，已完成）

见 [`plugin.md`](plugin.md)。`dsh plugin --profile <p> add link:<repo 的绝对路径>/plugin` 或从 npm 装（`pnpm` 只接受 `file:`/`link:` 后的绝对路径）。

**本机已装（2026-12-03）**：profile `web` 以 `link:<repo>/plugin` 挂上 `0.7.0`，`plugin_manager install_bundle` 返回 `application: applied`；会话里当场多出 10 个技能，`atlas_brief` / `atlas_lookup` / `atlas_check` 实跑通过。

装之前改过一次版本闸：`peerDependencies` 里 `dsh-skill` / `dsh-tools` 原本钉死 `0.2.2-rc.1`（写这条时的 DSH 版本），而当前装的是 `0.2.2-rc.5`——钉死等于每次 rc 升级都装不上。现为 `>=0.2.2-rc.1 <0.3.0-0`，并补了同范围的 `engines.dsh`；上界写到 `0.3.0-0` 是故意的，DSH 进 `0.3` 要先重新验一遍。

**0.8.0 起插件带界面（2026-12-05）**：新增 `lib/client.js`（`Settings → LLM 前端技能图鉴`）。浏览器那一半是**新东西**，安装面因此多了三条硬要求：`package.json` 要有 `exports["./client"]`、`dsh.client`（`platform: web`、`immediately`、`inject` 含 `@deepseek-ai/dsh-client-ui-settings`）与 `exports["./locale/*.json"]`。前两个少任何一个，宿主的模块图里就没有这块插件，设置页不会出现，而且只在启动诊断里说一句；第三个少了，页面照常出现，但插件列表退回显示 npm 包名（`dsh-skill-frontend-atlas`）而不是 `locale/` 里的中文名。三条都由 `plugin-test` 盯着。

热更新是**官方给的两条链路**，不是本仓库自己发明的：浏览器那一半由 `dsh-client-hmr` 按包入口产物的 mtime/ctime/size 推送并原地替换；Host 那一半由 `dsh-hmr` 在下次 profile 重组时替换已变化的模块。仓库里只补了「源码 → `plugin/`」这一段：`pnpm dev:plugin`（`tools/watch-plugin.mjs`）。

### B. npm CLI（第二做，未开始）

`npx frontend-skill-atlas scan <file>` / `pack <name>` / `check`，让 CI 能直接挂。需要 `bin` 字段与一个薄入口；`scan.mjs` 已经是干净的 CLI，主要工作是把它包起来、补退出码文档。
前置条件：`plugin/` 稳定，且 `scan.mjs` 的 `atoms.json` 定位逻辑已经修好（它以前只能从 `cwd/dist/` 读，现在按脚本位置找，缺表会 exit 2 而不是假装干净）。

### C. Claude Code 插件清单（第三，未开始）

`.claude-plugin/plugin.json` + 指向 `skills/`。只服务一个宿主，等 A/B 有人要再加。

## 4. 发布前必过的闸门

一条命令跑完（2026-11-15 起）：

```powershell
node tools/gates.mjs --fix       # 重建 dist/、技能表与 plugin/，再跑 12 道校验（共 15 步）
node tools/gates.mjs --browser   # 再加 render-check --selftest（要本机有 Chrome）
```

它跑的是下面这些；**单独跑时注意 `--fix` 与否**——只跑 `--check` 而没重建，`dist/` 与 `plugin/` 可能还是上一版（2026-11-15 踩过这个坑，所以把重建也写进了闸门）：

```powershell
node tools/verify-atoms.mjs      # 693 条逐字核对（另有 36 条 OCR 快照按 OCR 判，不算 mismatch）
node tools/lint-atlas.mjs        # 0 error / 0 warning
node tools/build-atlas.mjs       # 预算与结构
node tools/build-plugin.mjs --check   # plugin/ 与源同步
node tools/plugin-test.mjs       # 插件契约、路径、打包面、体积（<3.7 MB）、client 半的清单
node tools/license-check.mjs     # 许可边界
node tools/scan-test.mjs         # 127/127 扫描器回归（静态）
node tools/render-check.mjs --selftest   # 7/7 渲染检查回归（要本机有 Chrome）
node tools/detect-coverage.mjs   # scanner 一条都不许悬空
node tools/selfcheck.mjs         # 文档自称的数字
node tools/vendor-licenses.mjs --check   # 上游许可表与原子一致
```

干净克隆里 `verify-atoms` 与 `vendor-licenses --check` 会打印「跳过」并以 0 退出（语料不随仓库分发）；维护者本机走的是完整核对。

## 5. `npm publish` 这一步（2026-12-06 已执行）

公开发布是**不可撤回**的动作，所以它没被包含在自动化里。发的时候：

```powershell
cd plugin
npm pack --dry-run           # 先看清单：934 个文件、tarball 1,292,408 B（展开 3,655,328 B）
npm publish                  # 用带 Bypass 2FA 的 granular token，--userconfig 指到临时 npmrc
```

2026-12-06 实测 `npm pack --dry-run --json`（0.8.0）：**files 934**、**tarball 1,292,408 B**、**unpacked 3,655,328 B**，顶层只有 14 项（`assets/ lib/ locale/ references/ scripts/ skills/ icon.svg cordis.patch.yml package.json README.md LICENSE* NOTICE`），路径里没有 `sources|extracts|vendor|research|_inbox|eval|tools|docs`。

**发布结果（2026-12-06）**：npm `dsh-skill-frontend-atlas@0.8.0`（`dist-tags.latest = 0.8.0`，934 个文件），GitHub Release `v0.8.0` 的附件与 npm tarball **逐字节相同**（sha256 `6f1c9cfee552a3fcc19cd2d270c2030b39536dae3009a667cee65fb33cd34ac1`），homepage `https://www.42ans.com/fsal`，`repository.directory = plugin`。

**新包名第一次发布会先挂一个 `0.0.0-stage` 占位包**（npm 12 的异步处理后端）：`npm publish` 打印 `+ name@version` 不代表装得上，中间几分钟 registry 的 `latest` 会指向空壳。判断只看产物——`dist-tags.latest` 等于你的版本、`dist.tarball` 能下载、解包后的文件数对得上。这次占位持续约 2 分钟，随后 `0.8.0` 自动挂上；用 `npm dist-tag add` 复核时提示「already set」。

`references/atlas/**` 那 729 个文件是**有意进包**的：它是每条原子连同页码与逐字引文的正文，是这个包「可溯源」的底（见 `LICENSE.md` 的切分表）。早先这里把 `atlas` 也列进禁词，是错的——仓库根的 `atlas/` 不发，包内的 `references/atlas/` 要发。

`tools/render-check.mjs` 需要本机 Chrome，是仓库侧的开发工具，**不进包**（0.8.0 起 `files` 只列 `scripts/scan.mjs`）。

发布前必须绿：§4 全部闸门 + `npm pack --dry-run` 的清单里没有 `extracts|sources|vendor|research|_inbox`。

## 6. 已决策，不再讨论

1. **许可**：代码 GPL-3.0-or-later、内容 CC-BY-SA-4.0（理由与兼容性见 `LICENSE.md`）。放弃早先「MIT + CC-BY-4.0」的建议——那是按采用率最大化选的，与「保持开放」的目标冲突。
2. **首发形态**：DSH 插件。
3. **版本节奏**：`0.x` 阶段每次批产原子升 minor；全量人工复核后再谈 `1.0`。
4. **「或更高版本」不额外发明授权**：代码走 `GPL-3.0-or-later` 自带的表述，改编内容走 CC-BY-SA-4.0 §2(a)(5)(B)（逐字副本仍按 4.0）。两条都不是本项目的加码，条文对照在 `LICENSE.md` §1.2。
5. **热更新只接官方的两条链路**：`dsh-client-hmr`（浏览器半）与 `dsh-hmr`（Host 半）。不自己实现 reload、不在插件里塞 watcher 服务；仓库侧只提供 `pnpm dev:plugin` 把源码打成产物。

## 7. 发布检查清单里那条「许可版本复核」

`LICENSE.md` §1.2 把「GPL 现行最新版是 v3、CC-BY-SA 是 4.0」写成**待复核事实**，不是永久承诺。每次公开发布前重核一次：

- GPL：<https://www.gnu.org/licenses/> 上是否出现了 v4；
- CC：<https://creativecommons.org/share-your-work/cclicenses/> 上是否出现了 CC-BY-SA 5.0。

出现更高版本时，**不需要改本库的文件**——`GPL-3.0-or-later` 与 CC 的 §2(a)(5)(B) 自动把它们纳入可选版本；要改的只是 `LICENSE.md` §1.2 里那句「现行最新版本」。没出现时，那半句就是暂时不生效的出口，不是错误。
