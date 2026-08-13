export const runtime = "nodejs";

const localNotes = [
  {
    id: "demo-note",
    title: "IS-LM 模型的费曼笔记",
    content: "IS 是商品市场均衡，LM 是货币市场均衡，两条线相交决定短期产出和利率。",
  },
];

export async function GET() {
  return Response.json({ notes: localNotes });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  return Response.json({
    id: crypto.randomUUID(),
    title: body.title ?? "未命名笔记",
    content: body.content ?? "",
    saved: true,
  });
}
