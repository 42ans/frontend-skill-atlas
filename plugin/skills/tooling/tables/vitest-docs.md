<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# Vitest 3 官方文档 · 8 条（模块：工具与框架）

> 本表由 `core/tables.mjs` 生成，按 ID 字母序。这本书/这份规范贡献：安装、测试文件命名、DOM 环境、覆盖率与 CI 运行。
> 表里只有一行摘要；**要动手改的那 3–5 条**再去 `lookup` 取原文（断言、体征、修复、页码引文）。

| ID | 标题 | 概述 | 类型 |
| --- | --- | --- | --- |
| `TOOL-19` | Vitest 装成 devDependency | 不要全局装，也别每次 npx 现场拉一份 | 规则 P2 |
| `TOOL-20` | Vitest 默认只收 `.test.` 与 `.spec.` 文件 | 名字不合规的测试不会报错，只会被静默跳过 | 规则 P2 |
| `TOOL-21` | 测 DOM 要显式换测试环境 | 默认是 node，没有 document；要测组件就显式切环境 | 规则 P2 |
| `TOOL-22` | 覆盖率不在 Vitest 核心里 | 要另装 coverage-v8，否则 `--coverage` 报缺包 | 规则 P2 |
| `TOOL-23` | CI 里用 `vitest run`，别用裸 `vitest` | 裸命令在本地进 watch，在 CI 才自动 run——脚本里别赌 | 规则 P2 |
| `TOOL-42` | vi.mock 工厂里不要引用文件级变量 | 工厂在 import 之前执行，外面声明的变量那时还没赋值 | 规则 P1 |
| `TOOL-43` | 假定时器开了要在 afterEach 里还原 | 假定时器一直接管到 useRealTimers 被调用 | 规则 P1 |
| `TOOL-44` | 多环境测试用 test.projects 分项目 | node 与 jsdom 各成一个项目，环境各写各的 | 建议 |
