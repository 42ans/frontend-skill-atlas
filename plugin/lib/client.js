/**
 * client.mjs — DSH Web 端的设置页：品牌、许可证、三项配置。
 *
 * 浏览器这一半的入口格式与包内其它 client bundle 一致（`window.__ModuleLoader__.load`），
 * 所以没有构建步骤：`tools/build-plugin.mjs` 原样复制到 `lib/client.js`，只把 `__ATLAS_*__`
 * 这几个占位符换成构建期的真实值（logo、模块表、计数、版本号）——这些数字在同一处定义，
 * 页面就不会和仓库里的模块登记表说两套话。
 *
 * 读写走 `ctx.configForms`（`@deepseek-ai/dsh-client-ui-settings` 提供的共享表单）：
 * 命名空间就是 profile 里的 Loader 条目 id，值来自 Host 的 Config。能出现在这里的前提是
 * Host 侧那些字段是 `.volatile()`（见 host.mjs）。
 *
 * @module adapters/dsh/client
 */

/** 设置页读写的命名空间：`cordis.patch.yml` 里的条目 id（不是 `include:` 那一层的全名）。 */
const ENTRY_ID = 'frontend-skill-atlas';
/** 本页字典的命名空间。 */
const NS = 'settings.frontendAtlas';
/** 注入的样式表 id，卸载时按它删。 */
const STYLE_ID = 'frontend-atlas-settings-css';

/** 构建期替换：42ANS WORKSHOP 横版标识（`brand/logo-horizontal.svg` 原文）。 */
const LOGO_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 787.68 95.16\" width=\"787.68\" height=\"95.16\" role=\"img\" aria-labelledby=\"t\">\n  <title id=\"t\">42ANS Workshop</title>\n  <g transform=\"translate(-8.42 -8.42)\"><g transform=\"translate(0 0) scale(0.28)\"><path d=\"M200,60 L299,299 L60,200 L299,101 L200,340 L101,101 L340,200 L101,299 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"6.5\" stroke-linejoin=\"miter\" stroke-miterlimit=\"4\"/></g><rect x=\"142\" y=\"21\" width=\"1.82\" height=\"70\" fill=\"currentColor\" opacity=\".45\"/><path d=\"M219.05 21 L219.05 65.47 L228.95 65.47 L228.95 76.09 L219.05 76.09 L219.05 91 L205.76 91 L205.76 76.09 L174.49 76.09 L174.49 65.38 Q184.21 54.53 192.7 42.42 Q201.2 30.31 205.54 21 Z M187.42 65.47 L205.76 65.47 L205.76 39.8 Q203.59 43.87 199.55 49.65 Q195.5 55.44 187.42 65.47 Z M250.27 78.84 L279.96 78.84 L279.96 91 L233.41 91 L233.41 85.8 Q233.41 80.34 235.42 75.82 Q237.43 71.3 240.96 67.39 Q244.48 63.48 251.89 58.24 Q258.67 53.18 261.38 49.27 Q264.1 45.36 264.1 40.97 Q264.1 31.53 253.79 31.53 Q244.75 31.53 236.53 38.76 L236.53 25.74 Q245.7 19.83 257.14 19.83 Q267.62 19.83 273.72 25.18 Q279.82 30.54 279.82 39.93 Q279.82 45.18 278.06 49.4 Q276.3 53.63 272.95 57.33 Q269.61 61.04 262.24 66.24 Q255.15 71.3 252.71 74.05 Q250.27 76.81 250.27 78.84 Z M352.98 91 L336.71 91 L331.47 74.96 L306.02 74.96 L300.87 91 L284.69 91 L310.32 21 L327.85 21 Z M327.94 63.43 L319.99 39.17 Q319.22 36.86 318.9 33.07 L318.5 33.07 Q318.22 36.14 317.28 38.99 L309.28 63.43 Z M422.56 91 L407.29 91 L377.64 45.72 Q375.34 42.19 374.3 40.03 L374.07 40.03 Q374.48 43.64 374.48 51.19 L374.48 91 L360.33 91 L360.33 21 L376.6 21 L405.16 65.02 Q408.01 69.4 408.64 70.57 L408.87 70.57 Q408.42 68.04 408.42 60.9 L408.42 21 L422.56 21 Z M434.12 73.38 Q442.57 80.38 453.33 80.38 Q459.43 80.38 462.5 78.28 Q465.57 76.18 465.57 72.88 Q465.57 70.03 463.13 67.5 Q460.69 64.97 450.25 60.63 Q433.85 53.67 433.85 40.39 Q433.85 30.63 441.28 25.23 Q448.72 19.83 460.96 19.83 Q471.22 19.83 478.18 22.49 L478.18 36.5 Q471.13 31.71 461.69 31.71 Q456.17 31.71 452.87 33.72 Q449.58 35.73 449.58 39.12 Q449.58 41.83 451.84 44.11 Q454.09 46.4 463 50.28 Q473.44 54.76 477.35 59.73 Q481.25 64.7 481.25 71.57 Q481.25 81.65 474.11 86.93 Q466.97 92.22 453.82 92.22 Q441.8 92.22 434.12 88.33 Z\" fill=\"currentColor\"/><path d=\"M556.54 63.8 L549.87 87.6 L546.29 87.6 L541.49 70.45 Q541.17 69.29 541.11 67.99 L541.05 67.99 Q540.96 69.27 540.62 70.42 L535.78 87.6 L532.23 87.6 L525.33 63.8 L528.73 63.8 L533.58 81.78 Q533.9 82.99 533.96 84.22 L534.06 84.22 Q534.13 83.3 534.56 81.78 L539.71 63.8 L542.74 63.8 L547.65 81.92 Q547.9 82.81 548.05 84.19 L548.12 84.19 Q548.19 83.19 548.56 81.85 L553.23 63.8 Z M570.03 75.98 Q570.03 70.22 573.15 66.81 Q576.27 63.4 581.6 63.4 Q586.56 63.4 589.59 66.73 Q592.62 70.07 592.62 75.42 Q592.62 81.21 589.51 84.6 Q586.41 88 581.22 88 Q576.15 88 573.09 84.67 Q570.03 81.33 570.03 75.98 Z M573.26 75.74 Q573.26 80.06 575.46 82.66 Q577.67 85.26 581.22 85.26 Q585.03 85.26 587.2 82.77 Q589.38 80.27 589.38 75.78 Q589.38 71.18 587.25 68.67 Q585.12 66.17 581.42 66.17 Q577.78 66.17 575.52 68.81 Q573.26 71.45 573.26 75.74 Z M626.15 87.6 L622.52 87.6 L618.57 80.99 Q617.39 79.01 616.41 78.3 Q615.42 77.58 614.06 77.58 L611.84 77.58 L611.84 87.6 L608.77 87.6 L608.77 63.8 L616.02 63.8 Q619.5 63.8 621.46 65.47 Q623.43 67.15 623.43 70.16 Q623.43 75.11 618.14 76.58 L618.14 76.66 Q619.13 77.08 619.84 77.84 Q620.56 78.61 621.69 80.47 Z M611.84 66.49 L611.84 74.89 L615.47 74.89 Q617.58 74.89 618.89 73.66 Q620.2 72.43 620.2 70.44 Q620.2 68.58 619 67.53 Q617.81 66.49 615.52 66.49 Z M657.81 87.6 L653.6 87.6 L644.65 76.78 Q644.19 76.21 644.02 75.89 L643.95 75.89 L643.95 87.6 L640.87 87.6 L640.87 63.8 L643.95 63.8 L643.95 75 L644.02 75 Q644.29 74.59 644.65 74.13 L653.29 63.8 L657.08 63.8 L647.1 75.22 Z M671.3 83.13 Q672.39 84.08 674.22 84.7 Q676.05 85.31 677.69 85.31 Q682.7 85.31 682.7 81.75 Q682.7 80.75 682.17 79.95 Q681.63 79.15 680.69 78.53 Q679.75 77.92 677.17 76.64 Q673.59 74.86 672.45 73.33 Q671.32 71.81 671.32 69.84 Q671.32 66.87 673.7 65.14 Q676.08 63.4 679.71 63.4 Q683.26 63.4 684.92 64.26 L684.92 67.61 Q682.76 66.12 679.48 66.12 Q677.29 66.12 675.92 67.03 Q674.54 67.95 674.54 69.58 Q674.54 71.02 675.5 71.93 Q676.45 72.83 679.63 74.4 Q683.13 76.08 684.53 77.75 Q685.93 79.43 685.93 81.52 Q685.93 84.65 683.66 86.32 Q681.38 88 677.34 88 Q675.93 88 674.04 87.61 Q672.16 87.22 671.3 86.63 Z M720.32 87.6 L717.25 87.6 L717.25 76.88 L705.2 76.88 L705.2 87.6 L702.13 87.6 L702.13 63.8 L705.2 63.8 L705.2 74.14 L717.25 74.14 L717.25 63.8 L720.32 63.8 Z M736.49 75.98 Q736.49 70.22 739.61 66.81 Q742.73 63.4 748.06 63.4 Q753.02 63.4 756.05 66.73 Q759.08 70.07 759.08 75.42 Q759.08 81.21 755.97 84.6 Q752.87 88 747.68 88 Q742.61 88 739.55 84.67 Q736.49 81.33 736.49 75.98 Z M739.72 75.74 Q739.72 80.06 741.92 82.66 Q744.13 85.26 747.68 85.26 Q751.49 85.26 753.66 82.77 Q755.84 80.27 755.84 75.78 Q755.84 71.18 753.71 68.67 Q751.58 66.17 747.88 66.17 Q744.23 66.17 741.98 68.81 Q739.72 71.45 739.72 75.74 Z M778.3 78.7 L778.3 87.6 L775.23 87.6 L775.23 63.8 L781.99 63.8 Q785.85 63.8 787.98 65.66 Q790.1 67.52 790.1 70.98 Q790.1 74.48 787.62 76.65 Q785.13 78.83 781.39 78.7 Z M778.3 66.5 L778.3 76 L781.15 76 Q783.96 76 785.42 74.73 Q786.88 73.46 786.88 71.1 Q786.88 66.5 781.44 66.5 Z\" fill=\"currentColor\"/></g>\n</svg>";
/** 构建期替换：小尺寸实心标志（`brand/logo-mark-solid.svg`，导航图标用）。 */
const MARK_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"40 40 320 320\"> <path d=\"M200,60 L299,299 L60,200 L299,101 L200,340 L101,101 L340,200 L101,299 Z\" fill=\"currentColor\"/>\n</svg>";
/** 构建期替换：有技能的模块（`modules/*.json` 里 `skill` 非空的那些，按 order）。 */
const MODULES = [{"id":"ui","title":"视觉效果","skill":"ui-design"},{"id":"copy","title":"内容文案","skill":"copywriting"},{"id":"a11y","title":"无障碍","skill":"accessibility-review"},{"id":"dataviz","title":"数据可视化","skill":"dataviz"},{"id":"system","title":"设计系统与令牌","skill":"design-system"},{"id":"ux","title":"用户体验","skill":"ux-design"},{"id":"motion","title":"动效","skill":"motion-design"},{"id":"perf-security","title":"性能与安全","skill":"perf-security"},{"id":"tools","title":"工具与框架","skill":"tooling"}];
/** 构建期替换：数据规模，给页面上那行数字。 */
const STATS = {"atoms":729,"modules":9,"sources":63};
/** 构建期替换：包版本号。 */
const VERSION = "0.8.0";

/** `atlas_brief` 的条数区间，与 Host schema 一致。 */
const MIN_DECISIONS = 8;
const MAX_DECISIONS = 15;
const DECISION_STEPS = Array.from({ length: MAX_DECISIONS - MIN_DECISIONS + 1 }, (_, i) => MIN_DECISIONS + i);

/**
 * React 由宿主的浏览器模块表提供（不许自带第二份），只能进 `apply` 之后才有。
 * 组件与 `h` 都在模块作用域里定义，所以先留一个槽位，`factory` 里填。
 */
let React = null;
/** 元素工厂；`React` 在调用时已就位。 */
const h = (type, props, ...children) => React.createElement(type, props, ...children);

const zh = {
  nav: 'LLM 前端技能图鉴',
  title: 'LLM 前端技能图鉴',
  intro: '这里改的是插件的行为，不改条目本身。每条建议都还能翻回一本人写的书或一份官方规范的页码；约束另可来自业界公开的规则集，同样逐字引原文。',
  statAtoms: '{n} 条知识',
  statModules: '{n} 个模块',
  statSources: '{n} 个来源',
  groupPath: '知识库地址',
  pathLabel: '知识库目录',
  pathHint: '留空就用插件自带的那份（推荐）。填本仓库克隆的绝对路径，可以跟随更新，不必重装插件。',
  pathPlaceholder: 'C:\\path\\to\\frontend-skill-atlas',
  save: '保存',
  saving: '保存中…',
  saved: '已保存。下一次调用工具就读到新值。',
  saveFailed: '保存失败：Host 没有接受这次写入，可以再试一次。',
  dirty: '有改动还没保存。',
  groupBehavior: '默认行为',
  maxLabel: '默认决定条数',
  maxHint: 'atlas_brief 没收到 max 时给几条。范围 8–15。',
  maxOption: '{n} 条',
  modulesLabel: '模块开关',
  modulesHint: '关掉的模块不会出现在技能列表里，它的条目用 atlas_lookup 也查不到。',
  modulesOn: '已开启',
  modulesOff: '已关闭',
  restore: '恢复默认',
  restored: '已恢复默认。',
  statusIdle: '改动直接写进当前 profile 的配置，不用重启。',
  loading: '正在读取 Host 配置…',
  unavailable: 'Host 没提供这份配置。如果你刚更新过插件代码，重启 DSH 之后再打开这一页。',
  readonly: '当前组合不允许写配置，控件已禁用。',
  groupLicense: '许可证',
  licenseCodeLabel: '代码',
  licenseCodeText: 'GPL-3.0-or-later。按 GPL 的「或更高版本」条款，分支可以用更高版本的 GPL 分发。',
  licenseContentLabel: '内容',
  licenseContentText: 'CC-BY-SA-4.0。按第 2(a)(5)(B) 条，改编版可以用更高版本的 CC-BY-SA 分发。',
  licenseQuotesLabel: '引文',
  licenseQuotesText: '逐字引文不属于以上两档：著作权归原书作者与出版方所有，见包内 NOTICE。',
  licenseBrandLabel: '品牌',
  licenseBrandText: '42ANS WORKSHOP 的名称与标识是品牌资产，不在 GPL / CC-BY-SA 授权范围内。',
};

const en = {
  nav: 'LLM frontend atlas',
  title: 'LLM frontend skill atlas',
  intro: 'This page changes the plugin\'s behavior, not the entries themselves. Every recommendation still traces to a page in a human-written book or an official guideline; a constraint may instead quote a published practitioner rule set, word for word.',
  statAtoms: '{n} entries',
  statModules: '{n} modules',
  statSources: '{n} sources',
  groupPath: 'Library location',
  pathLabel: 'Library directory',
  pathHint: 'Leave it empty to use the copy bundled with this plugin (recommended). Point it at the absolute path of a clone of this repository to follow updates without reinstalling.',
  pathPlaceholder: 'C:\\path\\to\\frontend-skill-atlas',
  save: 'Save',
  saving: 'Saving…',
  saved: 'Saved. The next tool call reads the new value.',
  saveFailed: 'Not saved: the host did not accept this write. You can try again.',
  dirty: 'You have unsaved changes.',
  groupBehavior: 'Defaults',
  maxLabel: 'Decisions per brief',
  maxHint: 'How many decisions atlas_brief returns when the call passes no max. Range 8–15.',
  maxOption: '{n}',
  modulesLabel: 'Modules',
  modulesHint: 'A disabled module disappears from the skill list, and atlas_lookup cannot find its entries either.',
  modulesOn: 'On',
  modulesOff: 'Off',
  restore: 'Restore defaults',
  restored: 'Defaults restored.',
  statusIdle: 'Changes are written directly into the configuration of this profile; no restart needed.',
  loading: 'Reading host configuration…',
  unavailable: 'The host does not expose this configuration. If you just updated the plugin code, restart DSH and open this page again.',
  readonly: 'This composition does not accept configuration writes; the controls are disabled.',
  groupLicense: 'Licenses',
  licenseCodeLabel: 'Code',
  licenseCodeText: 'GPL-3.0-or-later. The "or later" clause lets a fork be distributed under a higher GPL version.',
  licenseContentLabel: 'Content',
  licenseContentText: 'CC-BY-SA-4.0. Section 2(a)(5)(B) allows adaptations to be distributed under a higher CC-BY-SA version.',
  licenseQuotesLabel: 'Quotes',
  licenseQuotesText: 'Verbatim quotes are in neither tier: copyright belongs to the authors and publishers of the original book. See the NOTICE file in the package.',
  licenseBrandLabel: 'Brand',
  licenseBrandText: 'The 42ANS WORKSHOP name and marks are brand assets, outside the GPL and CC-BY-SA grants.',
};

const CSS = `
.featlas-page{max-width:760px;display:flex;flex-direction:column;gap:18px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:1.6}
.featlas-brand{color:var(--dsw-alias-label-primary);line-height:0}
.featlas-brand svg{width:auto;height:26px;display:block}
.featlas-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.featlas-title{margin:0;font-size:18px;font-weight:600;letter-spacing:.01em}
.featlas-version{color:var(--dsw-alias-label-quaternary);font-size:12px;font-variant-numeric:tabular-nums}
.featlas-intro{margin:0;color:var(--dsw-alias-label-tertiary);text-align:justify;text-justify:inter-ideograph}
.featlas-stats{margin:0;display:flex;gap:6px;flex-wrap:wrap;color:var(--dsw-alias-label-quaternary);font-size:12px;font-variant-numeric:tabular-nums}
.featlas-stats span+span::before{content:"·";margin-right:6px;color:var(--dsw-alias-border-l2)}
.featlas-group{display:flex;flex-direction:column;gap:10px;padding-top:16px;border-top:1px solid var(--dsw-alias-border-l1)}
.featlas-ghead{margin:0;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);letter-spacing:.04em}
.featlas-field{display:flex;flex-direction:column;gap:6px}
.featlas-label{font-weight:500}
.featlas-hint{margin:0;color:var(--dsw-alias-label-tertiary);font-size:12px;max-width:64ch}
.featlas-pathform{display:flex;gap:8px;align-items:center}
.featlas-input{flex:1;min-width:0;height:32px;padding:0 10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px}
.featlas-input::placeholder{color:var(--dsw-alias-label-quaternary)}
.featlas-input:hover:not(:disabled){border-color:var(--dsw-alias-label-quaternary)}
.featlas-input:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px;border-color:transparent}
.featlas-btn{height:32px;padding:0 12px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;cursor:pointer;transition:background .12s ease,border-color .12s ease}
.featlas-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
.featlas-btn:active:not(:disabled){background:var(--dsw-alias-interactive-bg-active)}
.featlas-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.featlas-btn:disabled{opacity:.45;cursor:default}
.featlas-btn--primary{border-color:transparent;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-inverted)}
.featlas-btn--primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover)}
.featlas-seg{display:inline-flex;gap:2px;padding:2px;border-radius:9px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);align-self:flex-start}
.featlas-seg label{position:relative;display:block}
.featlas-seg input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}
.featlas-seg span{display:grid;place-items:center;min-width:36px;height:28px;padding:0 6px;border-radius:7px;color:var(--dsw-alias-label-secondary);font-size:12px;font-variant-numeric:tabular-nums;transition:background .12s ease,color .12s ease}
.featlas-seg input:hover+span{background:var(--dsw-alias-interactive-bg-hover)}
.featlas-seg input:checked+span{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-inverted);font-weight:600}
.featlas-seg input:focus-visible+span{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.featlas-seg input:disabled+span{opacity:.45}
.featlas-switches{margin:0;padding:0;list-style:none;display:flex;flex-direction:column}
.featlas-switch{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--dsw-alias-border-l1)}
.featlas-switch:last-child{border-bottom:0}
.featlas-switchtext{display:flex;flex-direction:column;gap:1px;min-width:0}
.featlas-switchname{font-weight:500}
.featlas-switchmeta{color:var(--dsw-alias-label-quaternary);font-size:12px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.featlas-toggle{flex:none;position:relative;width:34px;height:20px;padding:0;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);cursor:pointer;transition:background .14s ease,border-color .14s ease}
.featlas-toggle::after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:var(--dsw-alias-label-tertiary);transition:transform .14s ease,background .14s ease}
.featlas-toggle[aria-checked="true"]{background:var(--dsw-alias-brand-primary);border-color:transparent}
.featlas-toggle[aria-checked="true"]::after{transform:translateX(14px);background:var(--dsw-alias-label-primary-inverted)}
.featlas-toggle:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.featlas-toggle:disabled{opacity:.45;cursor:default}
.featlas-status{margin:0;min-height:18px;font-size:12px;color:var(--dsw-alias-label-quaternary)}
.featlas-status[data-tone="ok"]{color:var(--dsw-alias-state-success-primary)}
.featlas-status[data-tone="fail"]{color:var(--dsw-alias-state-error-primary)}
.featlas-notice{margin:0;padding:10px 12px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:12px}
.featlas-legal{display:flex;flex-direction:column;gap:8px;padding-top:16px;border-top:1px solid var(--dsw-alias-border-l1)}
.featlas-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;color:var(--dsw-alias-label-tertiary);font-size:12px}
.featlas-list b{margin-right:6px;color:var(--dsw-alias-label-secondary);font-weight:500}
.featlas-navicon{display:inline-flex;line-height:0}
.featlas-navicon svg{display:block;width:100%;height:100%}
@media (prefers-reduced-motion:reduce){.featlas-page *{transition:none!important}}
`;

/** 把 `{n}` 换成数字——只有这几个固定文案要插值，不值得为此引一个格式化库。 */
const fmt = (text, n) => text.replace('{n}', String(n));

/**
 * 渲染一页设置。
 *
 * 状态只有三种：还在读、Host 不给（多半是没重启）、可编辑。前两种都要能看——它们恰恰是
 * 「一个控件都没有」时的唯一解释。
 *
 * @param {{ctx: object, form: object, t: Function}} props 由 `apply` 的闭包带进来，不走槽 props
 */
function Page({ ctx, form, t }) {
  const snapshot = React.useSyncExternalStore(
    (notify) => form.subscribe(notify),
    () => form.getSnapshot(),
  );
  // 语言切换要重画：t() 是调用时取值，但只有重渲染才会再调一次。
  React.useSyncExternalStore(
    (notify) => ctx.locale.subscribe(notify),
    () => ctx.locale.getSnapshot(),
  );

  const value = snapshot.value;
  const writable = snapshot.writable === true;
  // null = 「跟着 Host 的值走」；有草稿就是用户在改。
  const [draft, setDraft] = React.useState(null);
  const [busy, setBusy] = React.useState(false);
  const [notice, setNotice] = React.useState(null);

  const saved = value?.libraryPath ?? '';
  const draftPath = draft ?? saved;
  const dirty = draftPath.trim() !== saved;

  const commit = React.useCallback(async (run, okText) => {
    setBusy(true);
    let accepted = false;
    try {
      accepted = await run();
    } catch {
      accepted = false;
    } finally {
      setBusy(false);
    }
    setNotice({ tone: accepted ? 'ok' : 'fail', text: accepted ? okText : t('saveFailed') });
    return accepted;
  }, [t]);

  const savePath = (event) => {
    event.preventDefault();
    const next = draftPath.trim();
    void commit(() => form.set('libraryPath', next), t('saved'));
  };

  const restore = async () => {
    const accepted = await commit(
      () => form.mutate([
        { op: 'unset', path: ['libraryPath'] },
        { op: 'unset', path: ['defaultMax'] },
        { op: 'unset', path: ['modules'] },
      ]),
      t('restored'),
    );
    if (accepted) setDraft(null);
  };

  const stats = [
    fmt(t('statAtoms'), STATS.atoms),
    fmt(t('statModules'), STATS.modules),
    fmt(t('statSources'), STATS.sources),
  ];

  const legal = [
    [t('licenseCodeLabel'), t('licenseCodeText')],
    [t('licenseContentLabel'), t('licenseContentText')],
    [t('licenseQuotesLabel'), t('licenseQuotesText')],
    [t('licenseBrandLabel'), t('licenseBrandText')],
  ];

  const body = () => {
    if (snapshot.status === 'loading') return h('p', { className: 'featlas-notice' }, t('loading'));
    if (snapshot.status === 'unavailable') return h('p', { className: 'featlas-notice' }, t('unavailable'));
    return h(React.Fragment, null,
      writable ? null : h('p', { className: 'featlas-notice' }, t('readonly')),

      h('section', { className: 'featlas-group', 'aria-labelledby': 'featlas-path-group' },
        h('h3', { className: 'featlas-ghead', id: 'featlas-path-group' }, t('groupPath')),
        h('div', { className: 'featlas-field' },
          h('label', { className: 'featlas-label', htmlFor: 'featlas-path' }, t('pathLabel')),
          h('p', { className: 'featlas-hint' }, t('pathHint')),
          h('form', { className: 'featlas-pathform', onSubmit: savePath },
            h('input', {
              id: 'featlas-path',
              className: 'featlas-input',
              type: 'text',
              value: draftPath,
              placeholder: t('pathPlaceholder'),
              spellCheck: false,
              autoComplete: 'off',
              disabled: !writable,
              onChange: (event) => { setDraft(event.target.value) },
            }),
            h('button', {
              type: 'submit',
              className: dirty ? 'featlas-btn featlas-btn--primary' : 'featlas-btn',
              disabled: !writable || !dirty || busy,
            }, busy ? t('saving') : t('save')),
          ),
        ),
      ),

      h('section', { className: 'featlas-group', 'aria-labelledby': 'featlas-behavior-group' },
        h('h3', { className: 'featlas-ghead', id: 'featlas-behavior-group' }, t('groupBehavior')),

        h('div', { className: 'featlas-field' },
          h('span', { className: 'featlas-label', id: 'featlas-max-label' }, t('maxLabel')),
          h('p', { className: 'featlas-hint' }, t('maxHint')),
          h('div', { className: 'featlas-seg', role: 'radiogroup', 'aria-labelledby': 'featlas-max-label' },
            DECISION_STEPS.map((n) => h('label', { key: n },
              h('input', {
                type: 'radio',
                name: 'featlas-max',
                checked: value?.defaultMax === n,
                disabled: !writable,
                onChange: () => { void commit(() => form.set('defaultMax', n), t('saved')) },
              }),
              h('span', null, fmt(t('maxOption'), n)),
            )),
          ),
        ),

        h('div', { className: 'featlas-field' },
          h('span', { className: 'featlas-label' }, t('modulesLabel')),
          h('p', { className: 'featlas-hint' }, t('modulesHint')),
          h('ul', { className: 'featlas-switches' }, MODULES.map((mod) => {
            const on = value?.modules?.[mod.id] !== false;
            return h('li', { className: 'featlas-switch', key: mod.id },
              h('span', { className: 'featlas-switchtext' },
                h('span', { className: 'featlas-switchname' }, mod.title),
                h('span', { className: 'featlas-switchmeta' }, mod.skill ?? mod.id),
              ),
              h('button', {
                type: 'button',
                className: 'featlas-toggle',
                role: 'switch',
                'aria-checked': on,
                'aria-label': `${mod.title} ${on ? t('modulesOn') : t('modulesOff')}`,
                disabled: !writable,
                onClick: () => {
                  const next = { ...(value?.modules ?? {}), [mod.id]: !on };
                  void commit(() => form.set('modules', next), t('saved'));
                },
              }),
            );
          })),
        ),

        h('div', null,
          h('button', {
            type: 'button',
            className: 'featlas-btn',
            disabled: !writable || busy,
            onClick: () => { void restore() },
          }, t('restore')),
        ),
      ),

      h('p', {
        className: 'featlas-status',
        role: 'status',
        'aria-live': 'polite',
        'data-tone': notice?.tone,
      }, notice?.text ?? (dirty ? t('dirty') : t('statusIdle'))),
    );
  };

  return h('div', { className: 'featlas-page' },
    h('div', { className: 'featlas-brand', dangerouslySetInnerHTML: { __html: LOGO_SVG } }),
    h('div', { className: 'featlas-head' },
      h('h2', { className: 'featlas-title' }, t('title')),
      h('span', { className: 'featlas-version' }, `v${VERSION}`),
    ),
    h('p', { className: 'featlas-intro' }, t('intro')),
    h('p', { className: 'featlas-stats' }, stats.map((text) => h('span', { key: text }, text))),
    body(),
    h('section', { className: 'featlas-legal', 'aria-labelledby': 'featlas-license-group' },
      h('h3', { className: 'featlas-ghead', id: 'featlas-license-group' }, t('groupLicense')),
      h('ul', { className: 'featlas-list' }, legal.map(([label, text]) => h('li', { key: label },
        h('b', null, label),
        text,
      ))),
    ),
  );
}

/** 设置导航里的图标：小尺寸实心标志（细线版在 16px 会糊）。 */
function NavIcon(props) {
  const size = Number(props?.size) || 16;
  return h('span', {
    className: 'featlas-navicon',
    style: { width: size, height: size },
    'aria-hidden': 'true',
    dangerouslySetInnerHTML: { __html: MARK_SVG },
  });
}

/** 把本页样式塞进 document.head；返回卸载函数。 */
function mountStyles() {
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = CSS;
  document.head.appendChild(style);
  return () => { style.remove() };
}

globalThis.window.__ModuleLoader__.load({
  id: 'dsh-skill-frontend-atlas',
  factory(require) {
    /** 浏览器模块表里的 React（宿主提供，不许自带第二份）。 */
    React = require('react');

    return {
      inject: ['slots', 'locale', 'configForms'],
      apply(ctx) {
        const t = ctx.locale.bind(NS);
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'frontend-atlas: dictionaries');
        ctx.effect(mountStyles, 'frontend-atlas: settings styles');
        const form = ctx.configForms.get(ENTRY_ID);
        // 组件按闭包拿 ctx/form/t（不靠槽 props 传），槽渲染器只负责挂载。
        const Bound = () => h(Page, { ctx, form, t });

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'frontend-atlas',
          order: 16,
          label: () => t('nav'),
          locale: NS,
        }, Bound));

        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon',
          id: 'frontend-atlas',
          order: 16,
        }, NavIcon));
      },
    };
  },
});
