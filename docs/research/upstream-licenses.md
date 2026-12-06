# 上游许可判定

> 机器生成，**不要手改**：`node tools/vendor-licenses.mjs` 重新生成。
> 判定的用处有两个：吸纳上游前先看能不能动；`selfcheck` 拿它卡原子的引用。

判定只有三档，含义写死：

| 判定 | 可以做 | 不可以做 |
| --- | --- | --- |
| 可引用+可改编 | 短引用；把内容改编成本库条目 | 不署名；不把许可声明带出去 |
| 仅可引用 | 短引用（引用/评论目的 + 署名） | 主张改编权、成段搬运 |
| 仅可借鉴思想 | 照着思路自己写，并另找出处 | 引用原文、成段改写 |

规则依据见 [`absorption.md`](absorption.md)。本库内容用 CC-BY-SA-4.0，代码用 GPL-3.0-or-later（见 `LICENSE.md`）；
因此 GPL 系与 NC 系的上游只能取思想——单向兼容只允许「BY-SA 的改编版用 GPL 发布」，不允许反向。

统计：仅可引用 54 · 可引用+可改编 20 · 仅可借鉴思想 1，共 75 条。

| ref | 上游 | 许可 | 判定 | 依据 |
| --- | --- | --- | --- | --- |
| `about-face-4` | 书：about-face-4 | 出版方版权 | 仅可引用 | extracts/about-face-4（本地抽取，仅用于逐字核对） |
| `accessibility-for-everyone` | 书：accessibility-for-everyone | 出版方版权 | 仅可引用 | extracts/accessibility-for-everyone（本地抽取，仅用于逐字核对） |
| `animation-at-work` | 书：animation-at-work | 出版方版权 | 仅可引用 | extracts/animation-at-work（本地抽取，仅用于逐字核对） |
| `apple-hig` | Apple Human Interface Guidelines | 未声明 | 仅可引用 | vendor 快照无许可文件 |
| `atomic-design` | 书：atomic-design | 出版方版权 | 仅可引用 | extracts/atomic-design（本地抽取，仅用于逐字核对） |
| `avoid-ai-design` | funboy322/avoid-ai-design | MIT | 可引用+可改编 | vendor\funboy322__avoid-ai-design\LICENSE → MIT |
| `axe-core-docs` | axe-core 文档（dequelabs/axe-core，v4.14.1） | 未声明 | 仅可引用 | 只存文字快照，未带许可文件；按上游 MPL-2.0 引用；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `axe-playwright-docs` | @axe-core/playwright 文档（dequelabs/axe-core-npm，v4.14.1） | 未声明 | 仅可引用 | 只存文字快照，未带许可文件；按上游 MPL-2.0 引用；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `better-data-visualizations` | 书：better-data-visualizations | 出版方版权 | 仅可引用 | extracts/better-data-visualizations（本地抽取，仅用于逐字核对） |
| `clreq` | W3C clreq | W3C-SDL | 可引用+可改编 | vendor\w3c__clreq\LICENCE.md → W3C-SDL |
| `content-design` | 书：content-design | 出版方版权 | 仅可引用 | extracts/content-design（本地抽取，仅用于逐字核对） |
| `conversational-design` | 书：conversational-design | 出版方版权 | 仅可引用 | extracts/conversational-design（本地抽取，仅用于逐字核对） |
| `de-ai-prompt` | lingfengQAQ/De-AI-Prompt-Enhancer-Writer-Booster-SKILL | 未声明 | 仅可借鉴思想 | 未找到许可文件 |
| `design-systems` | 书：design-systems | 出版方版权 | 仅可引用 | extracts/design-systems（本地抽取，仅用于逐字核对） |
| `designing-interface-animation` | 书：designing-interface-animation | 出版方版权 | 仅可引用 | extracts/designing-interface-animation（本地抽取，仅用于逐字核对） |
| `designing-interfaces` | 书：designing-interfaces | 出版方版权 | 仅可引用 | extracts/designing-interfaces（本地抽取，仅用于逐字核对） |
| `designing-social-interfaces` | 书：designing-social-interfaces | 出版方版权 | 仅可引用 | extracts/designing-social-interfaces（本地抽取，仅用于逐字核对） |
| `designing-with-the-mind-in-mind` | 书：designing-with-the-mind-in-mind | 出版方版权 | 仅可引用 | extracts/designing-with-the-mind-in-mind（本地抽取，仅用于逐字核对） |
| `eslint-docs` | ESLint 文档（eslint/eslint docs/，v9.39.5） | 未声明 | 仅可引用 | 只存文字快照，未带许可文件；按上游 MIT 引用；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `fanyi-nai-dadao` | 书：fanyi-nai-dadao | 出版方版权 | 仅可引用 | extracts/fanyi-nai-dadao（本地抽取，仅用于逐字核对） |
| `fluent2` | Microsoft Fluent 2 | 未声明 | 仅可引用 | 仓库根目录无 LICENSE 文件 |
| `form-design-patterns` | 书：form-design-patterns | 出版方版权 | 仅可引用 | extracts/form-design-patterns（本地抽取，仅用于逐字核对） |
| `gb-t-15834-2011` | 书：gb-t-15834-2011 | 出版方版权 | 仅可引用 | extracts/gb-t-15834-2011（本地抽取，仅用于逐字核对） |
| `gds-style-guide` | GOV.UK style guide | 未声明 | 仅可引用 | 按文档处理（GOV.UK 内容） |
| `gds-vale-styles` | alphagov/gds-vale-styles（GDS 规则的 vale 实现） | MIT | 可引用+可改编 | vendor\alphagov__gds-vale-styles\LICENCE.md → MIT |
| `govuk-design-system` | GOV.UK Design System | MIT | 可引用+可改编 | vendor\alphagov__govuk-design-system\LICENSE → MIT |
| `govuk-design-system-views` | GOV.UK Design System（模板） | MIT | 可引用+可改编 | MANIFEST 记录 MIT（仓内没抓到许可正文） |
| `humanizer` | blader/humanizer | MIT | 可引用+可改编 | vendor\blader__humanizer\LICENSE → MIT |
| `humanizer-zh` | op7418/Humanizer-zh（按中文句法重写的 31 检查点） | MIT | 可引用+可改编 | vendor\op7418__Humanizer-zh\LICENSE → MIT |
| `humanizer-zh-tr` | Show-Chan97/Humanizer-zh（blader/humanizer v2.5.1 中文翻译） | MIT | 可引用+可改编 | vendor\Show-Chan97__Humanizer-zh\LICENSE → MIT |
| `image-optimization` | 书：image-optimization | 出版方版权 | 仅可引用 | extracts/image-optimization（本地抽取，仅用于逐字核对） |
| `inclusive-design-patterns` | 书：inclusive-design-patterns | 出版方版权 | 仅可引用 | extracts/inclusive-design-patterns（本地抽取，仅用于逐字核对） |
| `information-architecture` | 书：information-architecture | 出版方版权 | 仅可引用 | extracts/information-architecture（本地抽取，仅用于逐字核对） |
| `lighthouse-ci-docs` | Lighthouse CI 文档（GoogleChrome/lighthouse-ci，v0.16.1） | 未声明 | 仅可引用 | 只存文字快照，未带许可文件；按上游 Apache-2.0 引用；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `material3` | Material Components Web（M3 组件） | Apache-2.0 | 仅可引用 | vendor\material-components__material-web\LICENSE → Apache-2.0；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `maturing-design-systems` | 书：maturing-design-systems | 出版方版权 | 仅可引用 | extracts/maturing-design-systems（本地抽取，仅用于逐字核对） |
| `next-js-docs` | Next.js 文档（vercel/next.js，v15.5.0） | 未声明 | 仅可引用 | 只存文字快照，未带许可文件；按上游 MIT 引用；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `on-web-typography` | 书：on-web-typography | 出版方版权 | 仅可引用 | extracts/on-web-typography（本地抽取，仅用于逐字核对） |
| `playwright-docs` | Playwright 文档（microsoft/playwright，v1.55.0） | 未声明 | 仅可引用 | 只存文字快照，未带许可文件；按上游 Apache-2.0 引用；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `pnpm-docs` | pnpm 文档（pnpm/pnpm.io，version-10.x） | 未声明 | 仅可引用 | 只存文字快照，未带许可文件；按上游 MIT 引用；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `react-19-docs` | react.dev 文档（reactjs/react.dev） | 未声明 | 仅可引用 | 只存文字快照，未带许可文件；按上游 CC-BY-4.0 引用；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `refactoring-ui` | 书：refactoring-ui | 出版方版权 | 仅可引用 | extracts/refactoring-ui（本地抽取，仅用于逐字核对） |
| `responsive-web-design` | 书：responsive-web-design | 出版方版权 | 仅可引用 | extracts/responsive-web-design（本地抽取，仅用于逐字核对） |
| `stop-slop` | hardikpandya/stop-slop | MIT | 可引用+可改编 | vendor\hardikpandya__stop-slop\LICENSE → MIT |
| `storytelling-with-data` | 书：storytelling-with-data | 出版方版权 | 仅可引用 | extracts/storytelling-with-data（本地抽取，仅用于逐字核对） |
| `strategic-writing-for-ux` | 书：strategic-writing-for-ux | 出版方版权 | 仅可引用 | extracts/strategic-writing-for-ux（本地抽取，仅用于逐字核对） |
| `tailwind-docs` | Tailwind CSS 文档（tailwindlabs/tailwindcss.com，main，4.3.3） | 未声明 | 仅可引用 | 仓库无 LICENSE，README 明示非开源、版权归 Tailwind Labs；只存文字快照；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `the-elements-of-typographic-style` | 书：the-elements-of-typographic-style | 出版方版权 | 仅可引用 | extracts/the-elements-of-typographic-style（本地抽取，仅用于逐字核对） |
| `the-icon-handbook` | 书：the-icon-handbook | 出版方版权 | 仅可引用 | extracts/the-icon-handbook（本地抽取，仅用于逐字核对） |
| `the-illusion-of-life` | 书：the-illusion-of-life | 出版方版权 | 仅可引用 | extracts/the-illusion-of-life（本地抽取，仅用于逐字核对） |
| `the-visual-display-of-quantitative-information` | 书：the-visual-display-of-quantitative-information | 出版方版权 | 仅可引用 | extracts/the-visual-display-of-quantitative-information（本地抽取，仅用于逐字核对） |
| `touch-design-for-mobile-interfaces` | 书：touch-design-for-mobile-interfaces | 出版方版权 | 仅可引用 | extracts/touch-design-for-mobile-interfaces（本地抽取，仅用于逐字核对） |
| `tushu-bianji-jiaodui-shouce` | 书：tushu-bianji-jiaodui-shouce | 出版方版权 | 仅可引用 | extracts/tushu-bianji-jiaodui-shouce（本地抽取，仅用于逐字核对） |
| `typescript-docs` | TypeScript 文档（microsoft/TypeScript-Website，v2） | 未声明 | 仅可引用 | 只存文字快照，未带许可文件；上游文档许可为 CC-BY-4.0（代码 MIT）；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `unslop` | heydamir/unslop | CC-BY-4.0 | 可引用+可改编 | vendor\heydamir__unslop\LICENSE → CC-BY-4.0 |
| `uswds` | U.S. Web Design System（站点快照） | 未声明 | 仅可引用 | 仓库无 LICENSE 文件；USWDS 为美国联邦政府作品 |
| `vendor:anthropics/skills` | anthropics/skills | Apache-2.0 | 可引用+可改编 | MANIFEST 记录 Apache-2.0（仓内没抓到许可正文）（尚未使用） |
| `vendor:Cozythecoder/frontend-design-md` | Cozythecoder/frontend-design-md | MIT | 可引用+可改编 | vendor\Cozythecoder__frontend-design-md\LICENSE → MIT（尚未使用） |
| `vendor:google-labs-code/design.md` | google-labs-code/design.md | Apache-2.0 | 可引用+可改编 | vendor\google-labs-code__design.md\LICENSE → Apache-2.0（尚未使用） |
| `vendor:oil-oil/oil-ui` | oil-oil/oil-ui | MIT | 可引用+可改编 | vendor\oil-oil__oil-ui\LICENSE → MIT（尚未使用） |
| `vendor:superdesigndev/superdesign-skill` | superdesigndev/superdesign-skill | MIT | 可引用+可改编 | vendor\superdesigndev__superdesign-skill\LICENSE → MIT（尚未使用） |
| `vendor:uswds/uswds` | uswds/uswds | Apache-2.0 | 可引用+可改编 | vendor\uswds__uswds\LICENSE.md → Apache-2.0（尚未使用） |
| `vite-docs` | Vite 文档（vitejs/vite docs/，v7.1.0） | 未声明 | 仅可引用 | 只存文字快照，未带许可文件；按上游 MIT 引用；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `vitest-docs` | Vitest 文档（vitest-dev/vitest，v3.2.4） | 未声明 | 仅可引用 | 只存文字快照，未带许可文件；按上游 MIT 引用；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `vue-3-docs` | Vue 3 文档（vuejs/docs） | 未声明 | 仅可引用 | 只存文字快照，未带许可文件；按上游 MIT 引用；我们引用的是指南正文，不在这个仓的许可范围里，故判为仅可引用 |
| `wai-aria-apg` | W3C WAI-ARIA Authoring Practices | W3C-SDL | 可引用+可改编 | vendor\w3c__aria-practices\LICENSE.md → W3C-SDL |
| `wcag` | W3C WCAG 2.2 | W3C-DOC | 可引用+可改编 | vendor\w3c__wcag\LICENSE.md → W3C-DOC |
| `web-form-design` | 书：web-form-design | 出版方版权 | 仅可引用 | extracts/web-form-design（本地抽取，仅用于逐字核对） |
| `web-interface-guidelines` | vercel-labs/web-interface-guidelines | MIT | 可引用+可改编 | vendor\vercel-labs__web-interface-guidelines\LICENSE → MIT |
| `wenan-de-jiben-xiuyang` | 书：wenan-de-jiben-xiuyang | 出版方版权 | 仅可引用 | extracts/wenan-de-jiben-xiuyang（本地抽取，仅用于逐字核对） |
| `wenxin` | 书：wenxin | 出版方版权 | 仅可引用 | extracts/wenxin（本地抽取，仅用于逐字核对） |
| `wp-ai-writing` | Wikipedia:Signs of AI writing（观察清单，非规范） | CC-BY-SA-4.0 | 可引用+可改编 | vendor\wikipedia__signs-of-ai-writing\NOTICE.txt → CC-BY-SA-4.0 |
| `writing-is-designing` | 书：writing-is-designing | 出版方版权 | 仅可引用 | extracts/writing-is-designing（本地抽取，仅用于逐字核对） |
| `yaowen-jiaozi-2012` | 书：yaowen-jiaozi-2012 | 出版方版权 | 仅可引用 | extracts/yaowen-jiaozi-2012（本地抽取，仅用于逐字核对） |
| `yufa-xiuci-jianghua` | 书：yufa-xiuci-jianghua | 出版方版权 | 仅可引用 | extracts/yufa-xiuci-jianghua（本地抽取，仅用于逐字核对） |
