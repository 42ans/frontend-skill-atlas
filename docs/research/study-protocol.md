# 研读协议（Study Protocol）

给子代理的硬约束。目标不是「总结」，而是产出**可核对**的候选原子。

## 输入
- 文本：`extracts/<slug>/text/pages.jsonl`（每行 `{page, chars, text}`），只读你被分配的页段。
- 页图：`extracts/<slug>/pages/NNNN.webp`（可选参考，不用于引文）。
- 不要读其他章节，不要读 `vendor/`。

## 输出（只写这两个文件）
- `extracts/<slug>/notes/<chapter-slug>.jsonl`：一行一条候选，UTF-8。
- `extracts/<slug>/notes/<chapter-slug>.summary.md`：≤200 字，章节主要主张。

## 条目 schema（JSON，每行一个）
```json
{
  "id": "RU-C3-01",
  "title": "层级靠对比而非装饰",
  "claim": "转述，一个主张，不加戏",
  "quote": "≤25 词，逐字，来自原文",
  "page": 63,
  "relation": "quote|paraphrase",
  "stance": "suggestion|constraint",
  "domain": "typography|color|layout|space|motion|a11y|copy|component|system",
  "context": "web; 营销页; 仪表盘",
  "confidence": "high|medium|low"
}
```

## 硬规则
1. **只报告文本里有的**。推断必须写成 `confidence: low`，且 `quote` 留空、`relation: paraphrase`。
2. `quote` 必须逐字出现在 `page` 页（允许跨行，空白会被规范化）。宁可短，不可改。
3. `page` 用 `pages.jsonl` 里的页码，不是书印刷页码。
4. `claim` 不得把「某些情境下」写成「总是」；情境写进 `context`。
5. 一条只讲一件事。合并多个主张会被打回。
6. 代码/步骤/清单类内容，`stance: constraint`；审美/取舍/方向类，`stance: suggestion`。
7. 找不到出处的想法不要写。写 `summary` 里也不行。
8. 不评价书、不补充你的经验、不引用其他书。

## 质量线
- 每 25–35 页至少 8 条、至多 25 条。
- 审计会抽 10 条做逐字匹配；<90% 整章作废。
