# 插件索引（market/index.json）

DSH 的「发现」页可以添加自定义索引源，索引就是一个静态 JSON 文件。本仓库自己发了一份：

- 索引：<https://42ans.github.io/frontend-skill-atlas/market/index.json>
- 图标：<https://42ans.github.io/frontend-skill-atlas/market/icons/frontend-atlas.svg>
- 托管：GitHub Pages（`main` 分支根目录，`.nojekyll` 关掉 Jekyll 处理）
- 校验：用 DSH 自己的 `@deepseek-ai/dsh-plugin-market-index` 的 `parseMarketIndex` 跑过；`icon` 会被解析成上面的绝对 URL

## 用户怎么加

DSH → **插件** → **实验性插件** → 打开 **自定义插件索引** → **发现** → **添加索引源** → 填上面的索引 URL。加完就能在「发现」里看到、确认来源后安装。

## 格式要点（`format: 1`）

- 顶层：`format`、`title`（`LocalizedText`，必须含 `en`）、`plugins[]`，可选 `description` / `metadata`。
- 插件：`name`（npm 包名）、`versions[]`；可选 `title`、`description`、`icon`、`author`、`homepage`、`repository`、`metadata`。
- 版本：`version`、`publishTimestamp`（Unix 秒）、`source`（`{ "type": "npm" }`）、可选 `engines.dsh`。
- `icon` 是相对路径时，相对于索引 URL 解析；`engines.dsh` 应与包里的 `engines.dsh` 一致。

## 发新版本时怎么更新

1. 拿到 npm 上的发布时间：`npm view dsh-skill-frontend-atlas time --json`，取新版本的 ISO 时间，换成 Unix 秒。
2. 在 `market/index.json` 的 `plugins[0].versions` 数组最前面加一条：

   ```json
   {
     "version": "0.9.0",
     "publishTimestamp": 1796539176,
     "source": { "type": "npm" },
     "engines": { "dsh": ">=0.2.2-rc.1 <0.3.0-0" }
   }
   ```

   旧版本保留——「发现」的版本列表要能看到并安装旧版本。
3. 校验后提交推送，Pages 约一分钟重建：

   ```powershell
   node tools/market-check.mjs --module <DSH 安装目录>/node_modules/@deepseek-ai/dsh-plugin-market-index
   git add market/index.json
   git commit -m "market: 0.9.0"
   git push
   ```

`tools/market-check.mjs` 用 DSH 官方的 `parseMarketIndex` 校验；没给 `--module`（也没有 `DSH_MARKET_INDEX_MODULE`）时打印「跳过」并 exit 0——干净 clone 里没有 DSH 的 `node_modules`，和 `verify-atoms` 的处理一致。

## 许可

`market/` 与文档同档：CC-BY-SA-4.0；图标里的 42ANS 标识按 `LICENSE.md` §8 的品牌资产处理。
