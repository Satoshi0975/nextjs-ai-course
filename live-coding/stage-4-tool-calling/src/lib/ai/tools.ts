// ▼▼▼ 4-1 定義工具：從這一行到 ▲▲▲ 是佔位，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
import "server-only";
import type { InferUITools, UIDataTypes, UIMessage } from "ai";

// TODO(4-1)：給模型用的工具（tool calling）
// 每個工具用 tool({ description, inputSchema, execute }) 定義：
// - description：寫給模型看的「什麼時候該用這個工具」（寫得好不好，直接影響模型會不會用對）
// - inputSchema：用 Zod 定義模型要產生的參數（也會用來驗證）
// - execute：在伺服器上執行，可以查資料庫、打內部 API（依公司 LLM 準則：只做唯讀）
// 要寫兩個工具：
//   searchArticles({ query })  → searchArticles(query)（@/lib/articles）
//   getArticle({ slug })       → getArticle(slug)，找不到回傳 { error: "…" }
export const knowledgeTools = {};

/** 帶有工具型別的 UIMessage：前端 useChat<ChatMessage>() 就能拿到型別安全的 tool parts */
export type ChatMessage = UIMessage<never, UIDataTypes, InferUITools<typeof knowledgeTools>>;
// ▲▲▲ 4-1 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// import "server-only";
// import { tool, type InferUITools, type UIDataTypes, type UIMessage } from "ai";
// import { z } from "zod";
// import { getArticle, searchArticles } from "@/lib/articles";

// /**
//  * 給模型用的工具（tool calling）。
//  * - description：寫給模型看的「什麼時候該用這個工具」
//  * - inputSchema：模型要產生的參數格式（也會用來驗證）
//  * - execute：在伺服器上執行，可以查資料庫、打內部 API
//  * 依照公司 LLM 準則：工具只做唯讀查詢。
//  */
// export const knowledgeTools = {
//   searchArticles: tool({
//     description: "用關鍵字搜尋團隊知識庫，回傳最相關的文章標題、slug 與摘要。回答任何跟團隊規範、流程有關的問題前都要先搜尋。",
//     inputSchema: z.object({
//       query: z.string().describe("搜尋關鍵字，例如「部署 回滾」"),
//     }),
//     execute: async ({ query }) => searchArticles(query),
//   }),

//   getArticle: tool({
//     description: "用 slug 取得一篇文章的完整內容。搜尋結果的摘要不夠回答時使用。",
//     inputSchema: z.object({
//       slug: z.string().describe("文章的 slug，來自 searchArticles 的結果"),
//     }),
//     execute: async ({ slug }) => {
//       const article = await getArticle(slug);
//       return article ?? { error: `找不到 slug 為 ${slug} 的文章` };
//     },
//   }),
// };

// /** 帶有工具型別的 UIMessage：前端 useChat<ChatMessage>() 就能拿到型別安全的 tool parts */
// export type ChatMessage = UIMessage<never, UIDataTypes, InferUITools<typeof knowledgeTools>>;
