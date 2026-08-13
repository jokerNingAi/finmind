import type { AIMessage } from "@/lib/types";
import { answerWithRag } from "@/lib/ai/rag";
import { SYSTEM_PROMPT } from "@/lib/ai/prompts";
import { zhipuChat } from "@/lib/ai/zhipu";

export const runtime = "nodejs";

const fallbackAnswer = `### 先通俗直觉

这可以从一个生活场景理解：经济决策本质上是在有限资源下做选择。

### 再学术定义

经济学研究稀缺条件下的资源配置，并分析个体与整体如何通过市场、激励和制度协调。

### 公式与推导

机会成本可表示为：

$$\\text{机会成本} = \\text{放弃的最高价值选项}$$

这个公式说的是：做任何选择时，真正成本不只是花掉的钱，而是放弃的最有价值机会。

### 时事案例

以 2025 年中国房地产政策调整为例，购房者的机会成本既包括首付资金，也包括这笔钱原本可用于其他投资的收益。

> 当前未配置智谱 API Key 或 Supabase 环境变量，以上为本地降级回答。配置后可进行真实 RAG 检索并标注教材页码。`;

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const query = String(body.query ?? "").trim();
  const history = (body.history ?? []) as AIMessage[];

  if (!query) {
    return Response.json({ error: "缺少 query" }, { status: 400 });
  }

  const hasRagEnv =
    Boolean(process.env.ZHIPU_API_KEY) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  if (!hasRagEnv) {
    return Response.json({
      answer: fallbackAnswer,
      citations: [],
    });
  }

  try {
    const result = await answerWithRag({
      query,
      history,
      searchOptions: { limit: 5, minSimilarity: 0 },
    });
    return Response.json(result);
  } catch (error) {
    try {
      const answer = await zhipuChat(
        [
          { role: "system", content: SYSTEM_PROMPT },
          ...history.filter((message) => message.role !== "system").slice(-6),
          { role: "user", content: query },
        ],
        { temperature: 0.5 },
      );
      return Response.json({
        answer,
        citations: [],
        ragFallback: true,
      });
    } catch {
      const message = error instanceof Error ? error.message : "AI 服务异常";
      return Response.json(
        {
          answer: `AI 服务暂时不可用：${message}`,
          citations: [],
        },
        { status: 500 },
      );
    }
  }
}
