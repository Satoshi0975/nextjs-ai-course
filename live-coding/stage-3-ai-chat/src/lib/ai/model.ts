// ▼▼▼ 3-1 集中管理模型：從這一行到 ▲▲▲ 是佔位，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
import "server-only"; // 防呆：這個檔案若被 Client Component import，建置時會直接報錯
import type { LanguageModel } from "ai";

// TODO(3-1)：集中管理「用哪個模型」
// 所有 AI 功能都呼叫 getModel()，換供應商時只改這裡（或只改環境變數）。
// 依 process.env.AI_PROVIDER 回傳：
//   "anthropic" → createAnthropic()(modelId)   （@ai-sdk/anthropic，讀 ANTHROPIC_API_KEY，模型例如 "claude-sonnet-5-5"）
//   "openai"  → createOpenAI({ baseURL: process.env.OPENAI_BASE_URL })(modelId)   （@ai-sdk/openai，讀 OPENAI_API_KEY）
//   "gateway" → gateway(modelId)   （從 "ai" import；讀 AI_GATEWAY_API_KEY，模型 ID 例如 "openai/gpt-5-mini"）
//   "mock"    → createMockModel()  （./mock-model，教學用假模型，不需要金鑰）
// modelId 讀 process.env.AI_MODEL，預設 "gpt-5-mini"
export function getModel(): LanguageModel {
  throw new Error("TODO(3-1)：getModel() 尚未實作");
}
// ▲▲▲ 3-1 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// import "server-only"; // 防呆：這個檔案若被 Client Component import，建置時會直接報錯
// import { createAnthropic } from "@ai-sdk/anthropic";
// import { createOpenAI } from "@ai-sdk/openai";
// import { gateway, type LanguageModel } from "ai";
// import { createMockModel } from "./mock-model";

// /**
//  * 集中管理「用哪個模型」。所有 AI 功能都呼叫 getModel()，
//  * 換供應商時只改這裡（或只改環境變數），其他程式碼不用動。
//  */
// export function getModel(): LanguageModel {
//   const provider = process.env.AI_PROVIDER ?? "mock";
//   const modelId = process.env.AI_MODEL ?? "gpt-5-mini";

//   switch (provider) {
//     case "anthropic": {
//       // Claude：讀 ANTHROPIC_API_KEY（只在伺服器端），模型例如 claude-sonnet-5-5
//       const anthropic = createAnthropic();
//       return anthropic(modelId);
//     }
//     case "openai": {
//       // 預設讀 OPENAI_API_KEY；公司若走 proxy / 相容端點，可以設定 baseURL
//       const openai = createOpenAI({ baseURL: process.env.OPENAI_BASE_URL });
//       return openai(modelId);
//     }
//     case "gateway":
//       // Vercel AI Gateway：讀 AI_GATEWAY_API_KEY，模型 ID 格式為 "openai/gpt-5-mini"
//       return gateway(modelId);
//     case "mock":
//       return createMockModel();
//     default:
//       throw new Error(`不認得的 AI_PROVIDER：${provider}`);
//   }
// }
