# 提取报告（阶段一）

> 工具：`tools/pdf-extract.mjs`（pdfjs-dist 6.5.438 + @napi-rs/canvas 1.1.1）
> 输出：`extracts/<slug>/{text/pages.jsonl, text/full.md, pages/*.webp, toc.json, quality.json, meta.json}`
> 页码一律是 **PDF 页序号**，不是书印刷页码。

## 总览

| slug | 书 | 页数 | 字符 | 字符/页 | 文本页占比 | 页面图 |
| --- | --- | --- | --- | --- | --- | --- |
| refactoring-ui | Refactoring UI | 252 | 101,457 | 402.6 | 77.8% | 252 张 / 6 MB |
| inclusive-design-patterns | Inclusive Design Patterns | 313 | 315,005 | 1,006.4 | 95.2% | 313 张 / 11 MB |
| about-face-4 | About Face 4 | 722 | 1,536,354 | 2,127.9 | 96.4% | 722 张 / 57 MB |
| designing-interfaces | Designing Interfaces | 577 | 847,039 | 1,468.1 | 91.0% | 577 张 / 37 MB |

四本合计 **1,864 页 / 2.80M 字符 / 1,864 张页面图（约 111 MB）**。

## 已核验

- 所有书均为文本型 PDF（FlateDecode + 字体对象），无需 OCR。
- 版本已核（按 PDF 内页标题）：Designing Interfaces 是 **Second Edition（2011）**，不是第三版；页码偏移 +28 与此吻合。
- 引用校验 781/781 通过（`tools/verify-quotes.mjs`，规范化空白后逐字匹配）。
- 编码正常：pages.jsonl 是 UTF-8，弯引号（’ “ ”）与度数符号完好。
  **注意**：不要用 Windows PowerShell 的 `Get-Content`（默认按本地代码页解码，会显示成「鈥?」）；
  用 `read` 工具或 Node 读取。

## 已知现象（非缺陷）

- 每本第 1 页是封面，字符很少。
- Refactoring UI 有 56 页（22%）是整页图，文本页占比 77.8%——这是设计书的正常形态，
  页面图已完整保留，视觉内容不丢失。
- Inclusive / About Face / Designing 的少数页是章节扉页或纯图，`chars=0`。
- `toc.json` 是 PDF 大纲（dest 为锚点），页码映射以 `pages.jsonl` 的页序为准。

## 页图规格

- 渲染 110 DPI，WebP q80，用于人工/AI 看图核对版式与图形。
- 图片版权归原书作者与出版社，仅限内部学习，不随项目分发。

## 研读笔记（子代理产出）

每条一行 JSON，字段见 [study-protocol.md](study-protocol.md)；`tools/verify-quotes.mjs` 逐条核对引文。

| 书 | 文件 | 条数 | 覆盖页段（PDF 页） |
| --- | --- | --- | --- |
| Refactoring UI | starting | 17 | 8–32 |
| | hierarchy-layout | 24 | 36–99 |
| | type-color | 28 | 102–168 |
| | depth-finish | 23 | 173–252 |
| Inclusive Design Patterns | gap-001-125 | 97 | 11–124 |
| | nav-menu | 22 | 126–179 |
| | list-filter | 22 | 193–256 |
| | forms-markup | 22 | 264–307 |
| | gap-308-313 | 4 | 308–309 |
| About Face 4 | interaction-flow | 25 | 253–339 |
| | gap-355-407 | 42 | 356–406 |
| | gap-409-462 | 35 | 410–453 |
| | gap-465-536 | 30 | 466–519 |
| | gap-537-598 | 17 | 538–594 |
| | gap-599-618 | 19 | 601–615 |
| | gap-619-684 | 60 | 619–683 |
| Designing Interfaces | gap-001-105 | 62 | 19–105 |
| | nav-layout | 26 | 106–184 |
| | gap-185-368 | 122 | 185–368 |
| | forms-controls | 24 | 369–417 |
| | gap-418-506 | 30 | 423–506 |
| | visual-style | 24 | 507–544 |
| | gap-545-577 | 6 | 545–548 |

合计 **781 条**，引文逐字校验 **781/781（100%）**，ID 全局唯一。
另有 `refactoring-ui/notes/_atoms-RU-B.jsonl`（16 条）是提炼代理的引文索引，不属笔记，不计入。

**页覆盖率**（有笔记的页 / 全书页）：

| 书 | 覆盖 | 大致比例 | 未覆盖 |
| --- | --- | --- | --- |
| Refactoring UI | p8–252 | ~97% | 封面与目录 |
| Inclusive Design Patterns | p11–309 | ~89% | 封面、版权、末页 |
| About Face 4 | p253–683 的若干段 | ~52% | p1–252（目标导向设计流程，决定跳过）、p340–355、p684–722（附录/索引） |
| Designing Interfaces | p19–548 | ~91% | 封面、版权、p549–577（参考文献/索引） |

四本合计约 **1,420 / 1,864 页 ≈ 76%**。未覆盖部分已逐条记录跳过理由（重复、桌面专属细节、无可迁移判据、附录/索引）。

