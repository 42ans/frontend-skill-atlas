# 欠账登记（debt register）

原则：**每条欠账都要能被复算或被推翻**。写下「怎么算」比写下「还剩几条」重要——数字会过期，算法不会。

状态标记：`已了结` / `开着` / `需要人的判断`（这类不能由代理自行关闭）。

---

## 1. 已了结（2026-11-13）

| 欠账 | 做法 | 复算 |
| --- | --- | --- |
| L3 预算误伤规范类原子 | 预算按来源分级（书/轮子 800，规范/指南 1200），WCAG-05 还原 | `node tools/lint-atlas.mjs`、`node tools/build-atlas.mjs` |
| A16 两条情态告警 | 用一次性子代理只读两页核对，确认不漂移，写 `modality_check` 留痕后放行 | `grep -r modality_check atlas/` |
| copy-audit 11 条 | 见 `docs/research/copy-audit.md` §5 落地记录；DS-04 已撤下 | 同上 |
| DS-10–13 是推断却不可见 | 补 `confidence: low` + `adaptation_note`；`compilePack` 把 low 标进 pack | `Select-String dist/packs/copy.md 推断` |
| prose-audit 23 条 | SKILL 与 visual-foundation 逐句核对，22 条已按建议改写，1 条补标「我们的判断」 | 见 `docs/research/prose-audit.md` §2/§3 与现文对照 |
| coverage 归因错（SOC 记 0） | 改为按 `evidence.ref` 归属，不再用 ID 前缀猜 | `node tools/coverage.mjs` |
| 三包条目数声明不符 | copy-voice 的 `atoms` 由 28 改为 46（实际引用数） | 脚本比对 `atoms:` 与反引号 ID 去重数 |

## 2. 候选笔记未提炼（已甄别，待写）

研读笔记里有逐字引文与页码，但还没变成原子。这不算「没料」，算「没提炼」。

- **甄别已完成（2026-11-13）**：77 条 → 写 38 / 并入 29 / 弃 10，逐条理由见 `docs/research/refine-77.md`。
  顺带查出：笔记的 `domain` 字段不可信——标成 color 的 54 条里只有 12 条最终是 color，标成 space 的 23 条里只有 8 条真是留白（其余是 clreq 的中文排版，被当成了 CSS 间距）。**写的时候按内容重新判域，别照抄。**
- 现状（2026-11-13 复核）：color 域 54 条、space 域 23 条候选尚未成原子，合计 **77**；depth 无带该 domain 的笔记，depth 的 5 条全部来自 Refactoring UI 的 depth 章节笔记（按其它 domain 标）。
- 做法：按 note 的 `id / page / quote / claim` 四个字段直接写原子，**不重读原书**；引文由 `verify-atoms.mjs` 回原文核对。
- 已用它落地 18 条（data-viz 6、color 6、space 6），零 mismatch。
- 复算未覆盖候选：

```powershell
node -e "const fs=require('fs'),p=require('path');const a=[];(function w(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const q=p.join(d,e.name);e.isDirectory()?w(q):q.endsWith('.md')&&a.push(fs.readFileSync(q,'utf8'))}})('atlas');const b=a.join(' ');let n=0;for(const s of fs.readdirSync('extracts')){const nd=p.join('extracts',s,'notes');if(!fs.existsSync(nd))continue;for(const f of fs.readdirSync(nd).filter(x=>x.endsWith('.jsonl')&&!x.startsWith('_'))){for(const l of fs.readFileSync(p.join(nd,f),'utf8').split(' ').join(' ').split(String.fromCharCode(10))){if(!l.trim())continue;let o;try{o=JSON.parse(l)}catch{continue}const d=(o.domain||'').split(/[;,]/)[0].trim();if(!['color','space','depth'].includes(d))continue;const q=(o.quote||'').trim();if(q.length<40||b.includes(q.slice(0,40)))continue;n++}}}console.log('未覆盖候选:',n)"
```

## 3. 半成品来源（开着，需先定做不做）

| 来源 | 已收 | 状态 |
| --- | --- | --- |
| Fluent 2 | **41 条**（component 20 + motion 3 + a11y 3 + color 3 + icon 2 + copy 3 + system 2 + depth 1 + layout 1，含原 21 条） | **补读完成（2026-11-13）**：新增 FLUENT-23…42，覆盖无障碍阈值与可访问名、主题与令牌、图标语义、AI 文案、动效范围、材质、图文对齐。并入 12 条到更强来源（RU-CL-05 / WCAG-03/04/12 / IDP-24 / RU-DP-03 / ICON-07…），弃 3 条无判定力的。FLUENT-20（TextField「错误替换帮助文本」）仍 **blocked**：快照里没有能逐字支撑它的句子 |
| Material 3 | 14 条 | **本版不做（已裁决 2026-11-13，见 [`m3-decision.md`](m3-decision.md)）**：本地仓是 material-web 的组件实现与 API 文档，没有颜色系统、elevation 指南、状态规范、布局断点四类正文；能引的 Usage 段已被现有 14 条用掉。再派 reader 核了未采的 8 个组件页，无可立的「何时选它」判据 |
| WCAG / APG | WCAG 13 条；**APG 18 条**（APG-01…05、07…19） | **补读完成（2026-11-13）**：新增 13 条，覆盖 radio / accordion / listbox / spinbutton / treeview / grid 六个此前 0 覆盖的模式，压住三类可判错误（键盘走不通、名字与结构不对、状态对不上）。7 条标了 `detect: scanner`。「可访问名称」一整类因整句内嵌 `href` 引号被截断而**未补**，是本批最大缺口 |

处理方式只有两种：**补读并收**，或**明确写下「这版不做」并给理由**。不允许留在「半截」状态——半截最容易被误读成「已覆盖」。

**APG 批次的自查记录（2026-11-13）**：批量产出的 6 条里有 3 条引文不支撑断言——APG-01 少「打开时焦点进入」、APG-03 少 Tab 交接那句、APG-05 的 Escape 句其实在 Menu and Menubar 页。三处都补了第二条证据并放宽断言到原文写法。APG-06 用示例页的一句话支撑通用规范，直接撤下（`atlas/_inbox/REJECTED-APG.md`）。**批产之后必须逐条对照断言与引文，机器只查「引文在不在」，不查「引文够不够」。**

## 4. 复核（需要人的判断）

- 现状：**456 条**全部 `review: unreviewed`、`status: draft`。机器闸门（lint / verify）能证明「引文逐字存在、字段自洽」，证明不了「这条规则该不该存在」。
- **2026-11-14 决定：暂停逐条复核，改用成品实验验证。** 理由：456 条逐条审是人力黑洞，而「这条该不该存在」最终由成品的质量背书更省也更真。这一步不等于「复核通过」，`review: unreviewed` 就一直是未复核——文档里不许把它写成已完成。
- 复核材料还在：`node tools/review-packet.mjs` 生成 `docs/research/review-batches/`（15 批 × 30 条，按风险排序）。哪天要人工过一遍，从那里开始，判完把原子改成 `review: reviewed` 即可。
- 代理能做的：把证据链摆齐、把边界写清、把不确定的标 `confidence: low`。

## 5. 对照实验（已工具化，2026-11-14）

- 三个工具：`tools/eval-prep.mjs`（建两个除插件外完全对称的 DSH profile，并校验对称）→ `eval-run.mjs`（同一提示词、同一命令、各跑一次）→ `eval-measure.mjs`（产出、扫描命中、会话日志里读过的文件、产物回执，一份 `report.md`）。
- case 写在 `eval/cases/*.json`；产出的页、日志、报告在 `.eval/`（不进版本库）。
- 已跑：`three-screens`（提示词 49 字，2026-11-14），记录在 [`eval/README.md`](../../eval/README.md) Run 03。
- 未了结：最后一步仍然是人看图。工具只排除低级错误、只报告事实，不判好坏——**不替人验收**。

---

## 6. 判据缺口：已结（2026-11-14）

- **原欠账**：113 条原子标 `detect: scanner`，`tools/scan.mjs` 只实现 32 条。
- **怎么结的**：不逐条实现，而是**逐条判定**（`docs/research/detectability.md`）——70 条 T1 写成 `tools/scan/rules/*.mjs` 九个模块，7 条 T2 写成 `tools/render-check.mjs`（headless Chrome 里量），4 条 T3 降成 `judgment` 并把理由写进原子的「证据与边界」。
- **现在**：`scanner` 127/127 有检查；`tools/detect-coverage.mjs` 把「声明了却没人判」守成一票否决，`scan-test` 127 组用例对得上。
- **不是欠账的一笔**：`render` 122 条里 7 条写成探针，其余 **115 条按体征判**（不是待办）。判据能便宜算准的才写成检查；算不准或代价不成比例的就写明按体征判——`docs/research/detectability.md`「三档是『谁验收』」。别再把它排成下一批探针的活。
- 复算：`node tools/detect-coverage.mjs`（scanner 缺口必须为 0）、`node tools/scan-test.mjs`（127 组）、`node tools/render-check.mjs --selftest`（7 组）。
