import type { AIMessage } from "@/lib/types";

export const ZHIPU_BASE_URL =
  process.env.ZHIPU_BASE_URL || "https://open.bigmodel.cn/api/paas/v4";

export const ZHIPU_MODEL = process.env.ZHIPU_MODEL || "glm-4-flash";

function getApiKey() {
  const apiKey = process.env.ZHIPU_API_KEY;
  if (!apiKey) {
    throw new Error(
      "缺少 ZHIPU_API_KEY。请在 .env.local 中配置智谱开放平台 API Key。",
    );
  }
  return apiKey;
}

export interface ZhipuChatOptions {
  temperature?: number;
  maxTokens?: number;
  topP?: number;
  stop?: string[];
}

export async function zhipuChat(
  messages: AIMessage[],
  options: ZhipuChatOptions = {},
) {
  const response = await fetch(`${ZHIPU_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getApiKey()}`,
    },
    body: JSON.stringify({
      model: ZHIPU_MODEL,
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 4096,
      top_p: options.topP ?? 0.9,
      stop: options.stop,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`智谱 Chat API 请求失败：${response.status} ${errorText}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? "";
}

export async function zhipuJson<T>(
  messages: AIMessage[],
  options: ZhipuChatOptions = {},
) {
  const content = await zhipuChat(
    [
      ...messages,
      {
        role: "system",
        content:
          "请只返回合法 JSON，不要使用 Markdown 代码块，不要添加任何解释文字。",
      },
    ],
    { ...options, temperature: options.temperature ?? 0.2 },
  );

  const firstBrace = content.indexOf("{");
  const lastBrace = content.lastIndexOf("}");
  const firstBracket = content.indexOf("[");
  const lastBracket = content.lastIndexOf("]");

  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return JSON.parse(content.slice(firstBrace, lastBrace + 1)) as T;
  }

  if (firstBracket >= 0 && lastBracket > firstBracket) {
    return JSON.parse(content.slice(firstBracket, lastBracket + 1)) as T;
  }

  throw new Error("模型未返回合法 JSON。");
}
