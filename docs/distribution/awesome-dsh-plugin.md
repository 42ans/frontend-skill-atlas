# 投递 awesome-dsh-plugin

上游：[`awesome-dsh-plugin/awesome-dsh-plugin`](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)。
规则以它的 [`contributing.md`](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md) 为准，本文只记**本仓库这一条**的具体参数。

## 状态：已提交，等合并（2026-12-08）

- PR：<https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/21815>（`42ans:add-frontend-skill-atlas` → `main`，只加一个文件）
- 本地 fork：<https://github.com/42ans/awesome-dsh-plugin>，分支 `add-frontend-skill-atlas`
- CI：`check` 通过（41m56s），`Submission gate` 通过（`dsh.bundle`、仓库年龄都过）
- 无维护者评论、无 `held: author` 标签；合并前维护者会按条目里的数字核对源码
- 合并后两个 README 自动重建，不用再动；若被打回，只改自己那一条再推同一分支

## 历史：为什么最初要等到 2026-12-07

它的 CI 有一道 `MIN_AGE_DAYS = 1`：仓库创建满 1 天才能过。本仓库建于 **2026-12-06 14:35（东八区）**，所以最早 **2026-12-07 14:35 之后** 再提。提前提不会「先排上队」，只会红一天；贡献指南也说没达标就做完再来。

## 提交什么

只加一个文件：`data/plugins/42ans__frontend-skill-atlas--plugin.yml`

```yaml
url: https://github.com/42ans/frontend-skill-atlas/tree/main/plugin
name: 42ans/frontend-skill-atlas#plugin
category: skill
description:
  en: 'Frontend design knowledge base as a DeepSeek Harness plugin: 729 sourced entries, 10 skills, and brief, lookup and check tools.'
  zh: '前端设计知识库（DeepSeek Harness 插件）：729 条可溯源条目、10 个技能，以及 brief / lookup / check 三个工具。'
```

要点：

- **`url` 指到 `plugin/` 子目录**，不是仓库根。CI 会直接读 `plugin/package.json` 的 `dsh.bundle`；指根会报「根 package.json 没有 dsh.bundle」，并让你改成子目录。
- 文件名按 `slugFor(url)` 算：`owner__repo--plugin`。写错文件名 CI 直接红。
- `name` 用 `owner/repo#subname`，`subname` 取子目录路径最后一段，所以是 `#plugin`。
- `category` 选 `skill`（这是技能包，不是 UI 增强或主题）。分类选偏了维护者会改，不会打回。
- `description.en` 必须单行、以句号结尾；含 `: ` 时必须加引号，否则 YAML 解析成嵌套键。数字与命令都是代码里核得出来的：729 条原子、10 个技能（1 启动 + 9 模块）、`atlas_brief` / `atlas_lookup` / `atlas_check` 三个工具。

## 前置条件（都已满足）

- [x] 仓库公开：<https://github.com/42ans/frontend-skill-atlas>
- [x] `plugin/package.json` 声明 `dsh.bundle.patch = ./cordis.patch.yml`（`dsh.client` 不是安装依据，两个都有）
- [x] `dsh-plugin` topic：仓库 topics 已加 `dsh-plugin`
- [x] npm 包 `dsh-skill-frontend-atlas@0.8.0` 已发布，`repository` 指回本仓库（`directory: plugin`），收录后会按 registry 自动关联
- [x] Release `v0.8.0` 附了预构建 tarball（与 npm tarball 逐字节相同）
- [x] 仓库创建满 1 天（2026-12-07 14:35 之后；2026-12-08 提交时约 2.2 天）

## 怎么提

```powershell
$env:Path = 'C:\Program Files\Git\cmd;C:\Program Files\GitHub CLI;' + $env:Path
gh repo fork awesome-dsh-plugin/awesome-dsh-plugin --clone
cd awesome-dsh-plugin
# 从本仓库复制 docs/distribution/awesome-dsh-plugin.md 里的 YAML，存成：
#   data/plugins/42ans__frontend-skill-atlas--plugin.yml
node scripts/generate-readme.mjs     # 本地自查：文件名、url、分类、描述格式
git checkout -b add-frontend-skill-atlas
git add data/plugins/42ans__frontend-skill-atlas--plugin.yml
git commit -m "Add frontend-skill-atlas"
git push -u origin add-frontend-skill-atlas
gh pr create --title "Add frontend-skill-atlas" --body "729 sourced frontend design entries as a DSH skill plugin; npm: dsh-skill-frontend-atlas."
```

CI 跑完再开 PR 最省事；若提前开，它会在满 24 小时后自己转绿（贡献指南明确说不用重提交、不用推空提交）。

## 之后

- 条目合并后网站自动重建，不用再动。
- 想换截图：在**本仓库**根放 `screenshots.json`（1–8 张、GitHub 托管的位图，png/jpg/webp），下一次构建自动读取；不要写进 awesome 仓库。
- npm 每次发版不用改条目：它按 registry 的 `repository` 字段自动关联。
