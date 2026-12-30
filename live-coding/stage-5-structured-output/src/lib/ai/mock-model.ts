/**
 * 教學用的「假模型」——不需要 API 金鑰、離線也能跑。
 * 講師提供，學員不用自己寫。設定 AI_PROVIDER=mock 時使用。
 *
 * 它不會真的思考，只是照劇本回應，用來展示 AI SDK 的資料流：
 * - 串流文字（Lab 3）
 * - 有工具時先呼叫第一個工具，拿到工具結果後再回答（Lab 4）
 * - 要求 JSON 時，依照 schema 產生符合格式的假資料（Lab 5）
 */
import { simulateReadableStream } from "ai";
import { MockLanguageModelV4 } from "ai/test";
import type {
  LanguageModelV4CallOptions,
  LanguageModelV4StreamPart,
} from "@ai-sdk/provider";

const usage = {
  inputTokens: { total: 10, noCache: 10, cacheRead: 0, cacheWrite: 0 },
  outputTokens: { total: 20, text: 20, reasoning: 0 },
};

export function createMockModel() {
  return new MockLanguageModelV4({
    provider: "mock",
    modelId: "mock-model",
    doGenerate: async (options) => {
      const text =
        options.responseFormat?.type === "json"
          ? JSON.stringify(fakeFromSchema(options.responseFormat.schema, lastUserText(options)))
          : replyText(options);
      return {
        content: [{ type: "text", text }],
        finishReason: { unified: "stop", raw: "stop" },
        usage,
        warnings: [],
      };
    },
    doStream: async (options) => ({ stream: streamFor(options) }),
  });
}

function streamFor(options: LanguageModelV4CallOptions) {
  const last = options.prompt.at(-1);
  const tool = options.tools?.find((t) => t.type === "function");

  // 有工具、而且最後一則是使用者訊息 → 先呼叫工具
  if (tool && last?.role === "user") {
    const chunks: LanguageModelV4StreamPart[] = [
      { type: "stream-start", warnings: [] },
      {
        type: "tool-call",
        toolCallId: `call_${Date.now()}`,
        toolName: tool.name,
        input: JSON.stringify({ query: lastUserText(options) }),
      },
      { type: "finish", usage, finishReason: { unified: "tool-calls", raw: "tool_calls" } },
    ];
    return simulateReadableStream({ chunks, initialDelayInMs: 300, chunkDelayInMs: 100 });
  }

  const text = replyText(options);
  const chars = Array.from(text);
  const pieces = Array.from({ length: Math.ceil(chars.length / 4) }, (_, i) =>
    chars.slice(i * 4, i * 4 + 4).join(""),
  );
  const chunks: LanguageModelV4StreamPart[] = [
    { type: "stream-start", warnings: [] },
    { type: "text-start", id: "t1" },
    ...pieces.map((delta) => ({ type: "text-delta" as const, id: "t1", delta })),
    { type: "text-end", id: "t1" },
    { type: "finish", usage, finishReason: { unified: "stop", raw: "stop" } },
  ];
  return simulateReadableStream({ chunks, initialDelayInMs: 300, chunkDelayInMs: 40 });
}

function replyText(options: LanguageModelV4CallOptions): string {
  const last = options.prompt.at(-1);
  if (last?.role === "tool") {
    const raw = JSON.stringify(last.content.map((p) => ("output" in p ? p.output : null)));
    const titles = [...raw.matchAll(/\\?"title\\?":\\?"([^"\\]+)/g)].map((m) => m[1]);
    return titles.length > 0
      ? `（mock 模型）我在知識庫找到這些相關文章：${titles.map((t) => `「${t}」`).join("、")}。實際內容請接上真正的模型後再試。`
      : "（mock 模型）知識庫裡沒有找到相關文章。";
  }
  return `（mock 模型）你說的是：「${lastUserText(options)}」。設定 AI_PROVIDER=openai 或 gateway 並填入金鑰，就會換成真正的模型回答。`;
}

function lastUserText(options: LanguageModelV4CallOptions): string {
  const user = [...options.prompt].reverse().find((m) => m.role === "user");
  if (!user || user.role !== "user") return "";
  return user.content
    .map((p) => (p.type === "text" ? p.text : ""))
    .join(" ")
    .trim();
}

type JsonSchema = {
  type?: string | string[];
  properties?: Record<string, JsonSchema>;
  items?: JsonSchema;
  enum?: unknown[];
};

/** 依照 JSON Schema 產生一份格式正確的假資料 */
function fakeFromSchema(schema: unknown, source: string, key = "value"): unknown {
  const s = (schema ?? {}) as JsonSchema;
  if (s.enum?.length) return s.enum[0];
  const type = Array.isArray(s.type) ? s.type[0] : s.type;
  switch (type) {
    case "object":
      return Object.fromEntries(
        Object.entries(s.properties ?? {}).map(([k, v]) => [k, fakeFromSchema(v, source, k)]),
      );
    case "array":
      return [1, 2].map((i) => fakeFromSchema(s.items, source, `${key}${i}`));
    case "number":
    case "integer":
      return 1;
    case "boolean":
      return true;
    default:
      return key === "summary" ? `（mock）${source.slice(0, 40)}…` : `（mock）${key}`;
  }
}
