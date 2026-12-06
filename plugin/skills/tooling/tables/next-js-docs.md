<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# Next.js 15 官方文档 · 7 条（模块：工具与框架）

> 本表由 `core/tables.mjs` 生成，按 ID 字母序。这本书/这份规范贡献：App Router：Server/Client Components、环境变量、图片。
> 表里只有一行摘要；**要动手改的那 3–5 条**再去 `lookup` 取原文（断言、体征、修复、页码引文）。

| ID | 标题 | 概述 | 类型 |
| --- | --- | --- | --- |
| `TOOL-15` | `app/` 下的页面默认就是 Server Component | 不用加指令；加了 `'use client'` 反而把数据获取推回浏览器 | 规则 P2 |
| `TOOL-16` | `'use client'` 加在具体交互组件上 | 标在哪个文件，它的全部 import 与子组件都进客户端包 | 规则 P2 |
| `TOOL-17` | Next.js 只有 `NEXT_PUBLIC_` 进浏览器 | 其余变量只在服务端可读；给密钥加这个前缀等于公开 | 规则 P1 |
| `TOOL-18` | 页面图片用 `next/image` 的 `<Image>` | 裸 `<img>` 拿不到尺寸、格式与懒加载那套优化 | 建议 |
| `TOOL-33` | `app/**/route.ts` 按 HTTP 方法名导出处理函数 | 导出的是 GET/POST 这类方法函数，不是页面组件 | 检查 P1 |
| `TOOL-34` | `metadata` 只能从 Server Component 的 page/layout 导出 | Client Component 里导出 metadata 不在支持范围内 | 检查 P1 |
| `TOOL-35` | `app/**/error.tsx` 必须是 Client Component | 错误边界文件要 `'use client'`，默认导出回退组件 | 检查 P1 |
