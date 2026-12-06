// app/api/hello/route.ts —— 反例：route 文件导出成默认组件
export default function handler() {
  return new Response('hello');
}
