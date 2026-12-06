# vendor/ — 上游库原件（内部研读）

这些仓库**只用于内部研读与对照**，不进入任何分发产物，也不整段复制进 `atlas/`。
每个目录保留原 LICENSE，`VENDOR.json` 记录 commit、许可与文件数，`../_checksums.jsonl` 记录逐文件 sha256。

## 许可矩阵

| 仓库 | SPDX | 约束 |
| --- | --- | --- |
| blader/humanizer | MIT | 保留版权与许可声明 |
| hardikpandya/stop-slop | MIT | 同上 |
| funboy322/avoid-ai-design | MIT | 同上 |
| anthropics/skills | Apache-2.0（各技能自带 LICENSE） | 保留 NOTICE/许可 |
| google-labs-code/design.md | Apache-2.0 | 保留 NOTICE |
| vercel-labs/web-interface-guidelines | MIT | 保留声明 |
| superdesigndev/superdesign-skill | MIT | 保留声明 |
| heydamir/unslop | **CC-BY-4.0** | 任何使用需署名作者 |
| oil-oil/oil-ui | MIT | 保留声明 |
| Cozythecoder/frontend-design-md | MIT | 保留声明 |

## 刷新

```powershell
node tools/vendor.mjs --list vendor/targets.json --force
```

只重新拉取指定仓库：`node tools/vendor.mjs blader/humanizer --force`。

## 使用边界

- 可以：阅读、对照、提取结构与思路、引用其公开结论并注明出处。
- 不可以：把原文整段搬进 `atlas/`、把 `vendor/` 打进发布物、移除许可文件。
- CC-BY-4.0 的 `unslop` 若被引用，产出物中必须署名。
