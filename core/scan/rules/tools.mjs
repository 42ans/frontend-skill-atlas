// tools — 框架与工具链的「当前版本怎么写对」（8 条静态检查）。
//
// 来源：官方文档快照（sources/framework-docs/，只存文字、不发布），
// 每条原子带 framework@version 与 snapshot 日期。这一组判的都是**字面 API 名**，
// 不判「该不该用某个框架」——选型没有可引用的人写资料。
//
// 明确不判（列出来让缺口可见）：
//   - `base` 该填什么（要知道部署路径，判不了）；
//   - `build.target` 该定在哪（要知道产品要支持哪些浏览器）；
//   - `hydrateRoot` 与 `createRoot` 的选择（要知道这段 HTML 是不是服务端渲染的）；
//   - `defaultProps` 在函数组件上的残留（类组件里它仍然合法，静态分不清组件类型）；
//   - `next/font` 该不该用（是选型）与 `loading`/`not-found` 的约定（要目录结构）。

const ENV_BUILTIN = new Set(['MODE', 'BASE_URL', 'DEV', 'PROD', 'SSR']);

// App Router 的三个文件名规则要靠**文件名**判定，所以读 ctx.file（scan 已把显示路径传进来）。
const isAppFile = (name, stem) => new RegExp(`(^|[\\\\/])${stem}\\.[cm]?[jt]sx?$`, 'i').test(name);

// 跳过前置的空行与注释，看第一条语句是不是 'use client'。
// 不用一次性正则：嵌套量词在长文件上会回溯得很凶。
function afterTrivia(src) {
  const s = String(src ?? '');
  let i = 0;
  for (;;) {
    while (i < s.length && /\s/.test(s[i])) i++;
    if (s.startsWith('//', i)) {
      const nl = s.indexOf('\n', i);
      i = nl < 0 ? s.length : nl + 1;
      continue;
    }
    if (s.startsWith('/*', i)) {
      const end = s.indexOf('*/', i + 2);
      i = end < 0 ? s.length : end + 2;
      continue;
    }
    return s.slice(i);
  }
}

// 指令必须是文件的第一条语句；写在 import 之后就不生效——这里只认「第一条」。
const hasUseClient = (src) => /^['"]use client['"]/.test(afterTrivia(src));

const HTTP_EXPORT = /export\s+(?:async\s+)?(?:function|const|let|var)\s+(?:GET|HEAD|POST|PUT|DELETE|PATCH|OPTIONS)\b/;

export const rules = [
  // CRA 时代的占位符在 Vite 里不会被替换，只会变成字面路径。
  {
    id: 'TOOL-05',
    run(ctx) {
      const m = /%PUBLIC_URL%/i.exec(ctx.text);
      if (!m) return;
      ctx.push(ctx.lineAt(m.index), 'TOOL-05',
        'index.html/CSS 里出现 %PUBLIC_URL%：Vite 会自动 rebase URL，这个占位符不会被替换，构建后是字面路径');
    },
  },

  // 只有 VITE_ 前缀会暴露给客户端；读别的名字只会拿到 undefined。
  {
    id: 'TOOL-07',
    run(ctx) {
      const hits = [];
      for (const m of ctx.text.matchAll(/import\.meta\.env\.([A-Za-z_][A-Za-z0-9_]*)/g)) {
        if (m[1].startsWith('VITE_') || ENV_BUILTIN.has(m[1])) continue;
        hits.push(m);
      }
      if (!hits.length) return;
      const first = hits[0];
      ctx.push(ctx.lineAt(first.index), 'TOOL-07',
        `import.meta.env.${first[1]} 没有 VITE_ 前缀，客户端读不到（只有 VITE_ 前缀的变量会被注入）；共 ${hits.length} 处`);
    },
  },

  // React 19 移除了旧挂载入口；残留就是运行时 not a function。
  {
    id: 'TOOL-11',
    run(ctx) {
      const m = /ReactDOM\s*\.\s*render\s*\(/.exec(ctx.text);
      if (!m) return;
      ctx.push(ctx.lineAt(m.index), 'TOOL-11',
        'ReactDOM.render 在 React 19 里已被移除：改用 react-dom/client 的 createRoot');
    },
  },

  // propTypes 在 19 里被静默忽略——不报错，但没有效果。
  {
    id: 'TOOL-13',
    run(ctx) {
      const m = /\.propTypes\s*=/.exec(ctx.text);
      if (!m) return;
      ctx.push(ctx.lineAt(m.index), 'TOOL-13',
        'propTypes 在 React 19 里被移除并静默忽略：改用 TypeScript 等编译期类型检查');
    },
  },

  // Playwright 的 waitForTimeout 是固定等待：API 文档自己写了「不要等固定时长」。
  {
    id: 'TOOL-26',
    run(ctx) {
      const m = /waitForTimeout\s*\(/.exec(ctx.text);
      if (!m) return;
      ctx.push(ctx.lineAt(m.index), 'TOOL-26',
        'waitForTimeout 是固定等待：改用会自动等待的定位器动作与 web 断言');
    },
  },

  // App Router 的 route 文件按 HTTP 方法名导出；导出成默认组件就是走错了文件类型。
  {
    id: 'TOOL-33',
    run(ctx) {
      if (!isAppFile(ctx.file, 'route')) return;
      if (HTTP_EXPORT.test(ctx.text)) return;
      const m = /export\s+default\b/.exec(ctx.text);
      if (!m) return;
      ctx.push(ctx.lineAt(m.index), 'TOOL-33',
        'route 文件导出了 default：这里要按方法名导出 GET/POST 等处理函数，不是页面组件');
    },
  },

  // metadata 只支持在 Server Component 里导出；同文件带 'use client' 就自相矛盾。
  {
    id: 'TOOL-34',
    run(ctx) {
      if (!hasUseClient(ctx.text)) return;
      const m = /export\s+(?:const\s+metadata\b|(?:async\s+)?function\s+generateMetadata\b)/.exec(ctx.text);
      if (!m) return;
      ctx.push(ctx.lineAt(m.index), 'TOOL-34',
        "带 'use client' 的文件里导出 metadata：它只支持在 Server Component 的 page/layout 里导出");
    },
  },

  // error 文件必须自己是 Client Component，否则错误边界拿不到 reset。
  {
    id: 'TOOL-35',
    run(ctx) {
      if (!isAppFile(ctx.file, 'error')) return;
      if (hasUseClient(ctx.text)) return;
      ctx.push(1, 'TOOL-35',
        "error 文件的第一条语句不是 'use client'：错误边界文件本身必须是 Client Component");
    },
  },

  // withTags 是白名单不是追加：只给 A 级标签，AA 规则根本不会跑。
  {
    id: 'TOOL-49',
    run(ctx) {
      for (const m of ctx.text.matchAll(/withTags\(\s*\[([^\]]*)\]|withTags\(\s*(['"])([^'"]+)\2/g)) {
        const body = m[1] !== undefined ? m[1] : m[3];
        const tags = [...String(body).matchAll(/['"]([a-z0-9-]+)['"]/gi)].map((t) => t[1].toLowerCase());
        if (!tags.length) continue; // 传的是变量或展开，判不了
        if (tags.some((t) => /aa$/.test(t))) continue;
        ctx.push(ctx.lineAt(m.index), 'TOOL-49',
          `withTags 里没有 AA 级标签（${tags.join(' / ')}）：它是白名单，只给 A 级就扫不到 AA 规则`);
        return;
      }
    },
  },
];
