// app/api/hello/route.ts —— 正例：按 HTTP 方法名导出
export async function GET() {
  return Response.json({ ok: true });
}

export async function POST(request: Request) {
  const body = await request.json();
  return Response.json({ received: body });
}
