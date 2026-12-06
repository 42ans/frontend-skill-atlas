# 网络可达性记录（2026-11-12）

## 结论

直连与常见代理都不通，但 **CDN / 源码仓库** 这条路解决了大部分：

| 目标 | 直连 | 代理尝试 | 最终方案 | 状态 |
| --- | --- | --- | --- | --- |
| Atomic Design | 超时 | r.jina.ai / wayback / translate.goog 均不通 | jsDelivr 上的 `bradfrost/atomic-design` 仓库（18 个 md，含第 1–5 章全文） | ✅ 全文 |
| GOV.UK Design System | 超时 | 同上 | codeload 拉 `alphagov/govuk-design-system`（791 文件） | ✅ 源码 |
| WAI-ARIA APG | 超时 | 同上 | codeload 拉 `w3c/aria-practices`（521 文件） | ✅ 源码 |
| MDN Accessibility | 超时 | 同上 | jsDelivr 单文件，仅拿到 2 页，其余 403/404 | ⚠️ 部分 |
| WebAIM | 超时 | 同上 | 无公开仓库/镜像 | ❌ 缺口 |

代理尝试过：`r.jina.ai`、`web.archive.org`、`cdn.statically.io`、`translate.goog`。
其中 translate.goog 首次返回 404（域名映射格式问题），修正后再试即超时；其余均为连接失败。
没有使用免费代理列表——公共代理会看到全部流量，不符合安全优先。

## 教训

1. **GitHub 的 codeload 与 jsDelivr 是当前唯一稳定出口**，优先找官方/源码仓库，而不是找代理。
2. jsDelivr 对超过 50MB 的仓库拒绝目录列表（MDN content），但**单文件**仍可能可取；
   403 是速率限制，放慢重试可能恢复。
3. 官方文档站（GOV.UK/APG/MDN）的前端内容都在各自仓库里，**拿源码比拿渲染页更可靠**，
   只是需要再做一步「Nunjucks/HTML → Markdown」的转换。

## 产物位置

- Atomic Design 全文：`sources/books/Atomic-Design/docs/*.md`
- GOV.UK 源码：`vendor/alphagov__govuk-design-system/`（内容在 `views/**/*.njk`）
- APG 源码：`vendor/w3c__aria-practices/`（内容在 `content/**/*.html`）
- MDN 片段：`sources/accessibility/MDN-WebAIM/mdn/*.md`
