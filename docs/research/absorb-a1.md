# A1 · vercel-labs/web-interface-guidelines

> 这是吸纳管线的**第一批**（见 [`absorption.md`](absorption.md)）。选它不是为了补最多条目，是为了用一个小、许可干净、与现有库大量重叠的上游，检验「去重闸门」会不会被"为了凑数而新增 ID"顶穿。

## 1. 上游与许可

| 项 | 值 |
| --- | --- |
| 仓 | `vercel-labs/web-interface-guidelines`（commit `434b7f913646`） |
| 许可 | MIT（`LICENSE`，本地已核） |
| 判定 | **可引用+可改编**（`upstream-licenses.md`） |
| 规模 | 5 个文件 41 KB；规则集中在 `AGENTS.md`（MUST/SHOULD 列表）与 `README.md` |
| 轨道 | `source_tier: wheel` —— 只能产出约束，不产出建议 |

## 2. 结果：12 条候选，写 2 条

| 候选（上游行） | 决定 | 理由 |
| --- | --- | --- |
| `README.md:140` color-scheme | ✅ **写成 `WEB-01`** | 库内 0 条覆盖；机器可判；是「书里不写、实现才会踩」的那类细节 |
| `README.md:76` scroll-margin-top | ✅ **写成 `WEB-02`** | 库内 0 条覆盖；机器可判；顺带修掉一处悬空引用（见 §4） |
| `AGENTS.md:68` prefers-reduced-motion | ⛔ 已存在 | 现有原子已覆盖，且出处（书 + WCAG）更硬 |
| `AGENTS.md:143` value/onChange | ⏸ 待办 | 属框架层契约，不是视觉设计；要收得单独立域，先不做 |
| `command.md:80` `<img>` 宽高防 CLS | ⏸ 待办 | 与现有「布局偏移」类条目疑似重叠，需逐条比对后再定 |
| `command.md:126` Intl 格式化 | ⏸ 待办 | 有价值但偏 i18n，本库没有对应域 |
| `command.md:48` `autocomplete=off` | ⛔ 弃 | 与现有「允许密码管理器」条目方向相反，冲突需人裁 |
| `AGENTS.md:17` `touch-action` | ⏸ 待办 | 可机判，但要在移动交互域建档，等 A2 一起 |
| `README.md:109` `<select>` 深色对比 | ⏸ 待办 | 与 `WEB-01` 同族，可作其第二证据 |
| `README.md:87` `&nbsp;` 粘连 | 🚫 不收 | 排版细节，原文没给「什么时候必须」，判不了 |
| `README.md:80` `translate="no"` | ⏸ 待办 | 可机判，但属 i18n 工程项 |
| `README.md:134` 子元素圆角 ≤ 父元素 | 🚫 不收 | 纯审美项，无法机判，且没有「违反就出错」的后果 |

另有两条**值得补第二证据**（未做，记在这里）：`FLUENT-14`（加载指示器的出现延迟与最短可见时长）、`FLUENT-15`（省略号文案的「会打开后续输入」那一半）。

## 3. 这一批补进机器检查的东西

两条原子都是 `detect: scanner`，所以顺手实现了检查 + 正反例夹具（`scan-test` 从 18 组变 20 组）：

- `WEB-01`：写了 `prefers-color-scheme: dark` 却没有任何 `color-scheme` 声明 → 报。
  - 实现坑：`prefers-color-scheme:` 这个串**包含** `color-scheme:`，正则必须用后顾断言 `(?<!prefers-)` 排除，否则永远不触发。第一版就栽在这里，被夹具抓住。
- `WEB-02`：有 `position: sticky|fixed` + 带 id 的标题，却没有 `scroll-margin` → 报。

## 4. 顺带查出的缺陷

`atlas/a11y/WCAG-04.md` 的边界段指向 `WCAG-15`，而**这个 ID 根本不存在**（全库只此一处引用）。机器闸门都没抓到——`lint-atlas` 不校验跨条引用的 ID 是否存在。

处理：把那句话改成「焦点被粘性页头遮住本库暂未立条目」，并指向新建的 `WEB-02`（锚点被页头压住）。

**这是个值得记下的缺口**：本库大量使用「另见 `ID`」做交叉引用，但没有任何工具检查这些 ID 是否存在。下个批次应给 `lint-atlas` 加一条 A 级检查：正文里所有形如 `IDP-05` / `RU-CL-05` 的引用必须能在 atlas 里找到对应文件。

## 5. 结论：wheel 的正确定位

这批最有价值的观察不是「收了两条」，而是**筛出来的规律**：

- 上游的 MUST 列表里，凡是**原则类**的（焦点、命中区、对比度、语义标签），本库都已有更硬的出处——书或 WCAG 原文。它们进不来，是去重闸门在工作。
- 真正能补进来的，是**书与规范不写、只有实现时才会踩**的细节：`color-scheme` 声明、`scroll-margin` 偏移。这类东西专业书写不到那么细，平台文档又只给结论。

所以 wheel 的定位应当是：**补实现细节层的约束，不做设计判断**。这也解释了为什么它对建议轨零贡献——它没有能力回答「应该做成什么样」。

## 6. A2 收尾：六条待办逐条落地

A2 不再动 `tools/`（本批只补 `atlas/`），把 §2 表里的待办清完。结论：

| 待办（上游位置） | 决定 | 理由 |
| --- | --- | --- |
| `command.md:80` `<img>` 显式宽高 | ✅ **写成 `WEB-03`**（layout，`scanner`） | 库内 0 条覆盖。最近的邻居是 `TYPO-11`（字体加载跳动）与 `MOTION-16`（动画重排），成因不同，不并 |
| `README.md:109` `<select>` 显式设色 | ↔ **并入 `WEB-01`**，作第二证据 | 同族但不完全同一条：它自己没提 `color-scheme`，只能佐证「浏览器不总把控件画对」，佐证不了「要声明」这个做法，所以在同一条里写明分工（声明是主路，设色是补丁）。不新立 ID |
| `command.md:126` `Intl.DateTimeFormat` | ⛔ 不做 | 属 i18n / 前端工程（上游自己的小节就叫 `### Locale & i18n`）；本库没有 i18n 域，塞进 copy 会把「文案」和「格式化」混成一个域 |
| `README.md:80` `translate="no"` | ⛔ 不做 | 同上。与 `IDP-04`（`<html lang>`）不是同族：那是读屏发音，这是机器翻译 |
| `AGENTS.md:17` `touch-action: manipulation` | ⛔ 不做（留待人裁） | 原文给的理由是 `to prevent double-tap zoom`。本库 a11y 一侧的方向是别挡住用户放大（`WCAG-03`、`WCAG-04`），两条存在方向性冲突；按合同不裁决，也不替任何一方立条目 |
| `FLUENT-14` 第二证据 | ✅ 补上 | 上游 `README.md / Interactions`：显示延迟 ~150–300ms + 最短可见 ~300–500ms，理由同样是快响应闪一下更糟。**它只佐证「延迟 + 最短可见」这套机制，不佐证一秒/三秒的分层**（它的数短得多），这一点写进了条目 |
| `FLUENT-15` 第二证据 | ✅ 补上 | 上游 `AGENTS.md / Feedback`：省略号用于「会打开后续」的选项（`Rename…`）。同一句把 `Loading…` 当加载态范例，与本条「别只写加载中」有张力，按不裁决记录 |

**这批写了几条**：新增 1 条（`WEB-03`）、并入 1 条（`WEB-01` 补第二证据）、给 2 条建议补第二证据（`FLUENT-14`、`FLUENT-15`）、不做 3 条。

**机器闸门**：`lint-atlas` 0 error 0 warning；`verify-atoms` 410/410 verified、mismatch 0。

**留给工具侧的欠账**（本批按约定没改 `tools/`）：`WEB-03` 标了 `scanner`，规则还没进 `scan.mjs`。规则应当是——HTML 里每个 `<img …>`，若 `width` 与 `height` 只写了一个或一个都没写，报 P2；带 `style` 且其中已有 `aspect-ratio` / `width` 的跳过（尺寸若只写在 class 里，静态扫描看不见，会误报）。已在内存里用四个样本验过（双写 / 全缺 / 只写宽且 style 带比例 / 只写高）：

```js
const STYLE_SIZED = /\bstyle\s*=\s*[\x22'][^\x22']*(?:aspect-ratio|width)\s*:/i;
for (const m of text.matchAll(/<img\b([^>]*)>/gi)) {
  const a = m[1];
  if (STYLE_SIZED.test(a)) continue;            // 尺寸在行内样式里，跳过
  const w = /\bwidth\s*=/i.test(a), h = /\bheight\s*=/i.test(a);
  if (!w || !h) push(2, 'WEB-03', '<img> 缺显式 width/height，图片到达前不留位，会推走下方内容');
}
```

配套需要一对 `eval/fixtures/WEB-03-{violating,clean}.html`，`scan-test` 才会把它算进回归。在规则落地前，`scan.mjs` 仍只认 `WEB-01` / `WEB-02` 两条。
