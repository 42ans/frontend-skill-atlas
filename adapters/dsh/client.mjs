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
const LOGO_SVG = __ATLAS_LOGO__;
/** 构建期替换：小尺寸实心标志（`brand/logo-mark-solid.svg`，导航图标用）。 */
const MARK_SVG = __ATLAS_MARK__;
/** 构建期替换：有技能的模块（`modules/*.json` 里 `skill` 非空的那些，按 order）。 */
const MODULES = __ATLAS_MODULES__;
/** 构建期替换：数据规模，给页面上那行数字。 */
const STATS = __ATLAS_STATS__;
/** 构建期替换：包版本号。 */
const VERSION = __ATLAS_VERSION__;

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
