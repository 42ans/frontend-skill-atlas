# 对照实验记录：论坛帖子页（2026-11-13）

## 1. 条件

| 组 | 拿到什么 | 产出 |
| --- | --- | --- |
| 对照组 | 只有 `BRIEF-forum.md` 的题目，明令不得打开 `skills/`、`atlas/`、`packs/`、`dist/`、`docs/` | `eval/demo/control.html` |
| 实验组 | 题目 + `skills/ui-design/SKILL.md`，按它的路由表读了 `visual-foundation`、`forms-and-actions`、`copy-voice` 三个 pack | `eval/demo/with.html` |

两组题面逐字相同，单文件 HTML、CSS 内联、零外部资源、中文、桌面为主。各跑一次，没有重试，没有人工修图。

## 2. 机器指标（`node tools/structure.mjs`、`node tools/scan.mjs`）

| 指标 | 对照组 | 实验组 |
| --- | --- | --- |
| 字号档位 | 28 | 10 |
| 颜色取值 | 119 | 63 |
| 间距取值 | 111 | 37 |
| 圆角 / 阴影 | 15 / 13 | 11 / 8 |
| `scan.mjs` 命中（≥P2） | 1（代码块 `font-size` 用 `em`） | 0 |
| 体积 | 87 KB / 1,644 行 | 65 KB / 2,312 行 |

对照组散的是**半步值**：11.5px、12.8px、13.5px、14.5px 混排；间距里出现 `-1px`、`3px 5px`、`0 28px`、`0 34px 0 33px` 这类一次性数字。实验组的字号与间距基本走 `--text-*` / `--space-*` 变量（各留 2–3 个裸值）。

## 3. 人看的结论

**对照组不丑。** 面包屑、标签、指标卡、图表、代码块、引用块、作者卡、相关帖，该有的都有，信息完整。它的问题不是「难看」，是**没有节流**：半步字号让每段文字的轻重都差一点，侧栏一条 48/1260/2023 的数字条抢走视线，正文 measure 窄到长文被挤成一条。

**实验组多出来的三件事不是装饰：**

1. 三道层级分得开：小标签 → 大标题 → 元信息行，扫一眼就知道从哪读起。
2. 破坏性动作被隔开：版主工具条用整块底色独立出来，「删除」不和「收藏/订阅/举报」并排。
3. 引用块带出处行、代码块有语言标与复制位——这两处正是长技术帖最容易糊弄的地方。

## 4. 能下的结论与不能下的结论

- **能说**：库没有把页面做坏；它把取值收紧了（字号 28→10、间距 111→37），并让破坏性操作与日常操作分开。这两项都能被脚本复算。
- **不能说**：库让人「做得更好看」。样本 = 1，单次生成，两位作者各自只交了一稿；换个人、换个题目，差距可能反过来。
- **也不能说**：对照组「没有设计」。它明显做到了及格线以上的排版，只是没节流。把对照组说成垃圾，是在给自己找证据。

## 5. 复现

```powershell
node tools/shot.mjs eval/demo/control.html --out=eval/shots/forum-control.png --width=1440 --height=2800
node tools/shot.mjs eval/demo/with.html    --out=eval/shots/forum-with.png    --width=1440 --height=2800
node tools/structure.mjs eval/demo/control.html eval/demo/with.html
node tools/scan.mjs eval/demo/control.html eval/demo/with.html
```

`scan` 只覆盖能静态判定的十几条；`structure` 只数取值，不判好坏。像素与意图这两层必须用眼睛。
