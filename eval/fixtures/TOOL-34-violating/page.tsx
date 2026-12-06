// app/settings/page.tsx —— 反例：Client Component 里导出 metadata
'use client';

export const metadata = { title: '设置' };

export default function Page() {
  return <h1>设置</h1>;
}
