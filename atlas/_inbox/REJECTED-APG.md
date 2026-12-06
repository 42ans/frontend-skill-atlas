# 被挡下 / 撤下的 APG 候选

## 已撤下的原子：原 APG-06（role=status）

原 `atlas/a11y/APG-06.md`「过程性状态用 `role="status"` 播报」于 2026-11-13 撤下。

- **挡在哪**：APG 的 Alert 页全文 0 次 `status` / `polite` / `assertive` / `aria-live`；唯一能对上的句子来自 *Quantity Spin Button* **示例页**："An element with an implicit role of status and an implicit aria-live value of polite." 那是一句**说明**，不是规则，更不是「过程性消息应当用 status」的依据。
- **为什么不留**：把示例页的一句描述升格成通用约束，正是本库一直在抓的那类失真（DS-04 同理）。
- **要补什么才能立**：`role="status"` 的规范定义在 ARIA 规范（WAI-ARIA 1.2 §5.3.5 附近），本库尚未 vendored；要立这条，得先把 ARIA 规范收进来，按 `source_tier: standard` + `clause` 重新写。