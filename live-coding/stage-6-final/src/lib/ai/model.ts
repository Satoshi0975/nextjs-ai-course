import "server-only"; // 防呆：這個檔案若被 Client Component import，建置時會直接報錯
import { createAnthropic } from "@ai-sdk/anthropic";
import { createOpenAI } from "@ai-sdk/openai";
import { gateway, type LanguageModel } from "ai";
import { createMockModel } from "./mock-model";

/**
 * 集中管理「用哪個模型」。所有 AI 功能都呼叫 getModel()，
 * 換供應商時只改這裡（或只改環境變數），其他程式碼不用動。
 */
export function getModel(): LanguageModel {
  const provider = process.env.AI_PROVIDER ?? "mock";
  const modelId = process.env.AI_MODEL ?? "gpt-5-mini";

  switch (provider) {
    case "anthropic": {
      // Claude：讀 ANTHROPIC_API_KEY（只在伺服器端），模型例如 claude-sonnet-5-5
      const anthropic = createAnthropic();
      return anthropic(modelId);
    }
    case "openai": {
      // 預設讀 OPENAI_API_KEY；公司若走 proxy / 相容端點，可以設定 baseURL
      const openai = createOpenAI({ baseURL: process.env.OPENAI_BASE_URL });
      return openai(modelId);
    }
    case "gateway":
      // Vercel AI Gateway：讀 AI_GATEWAY_API_KEY，模型 ID 格式為 "openai/gpt-5-mini"
      return gateway(modelId);
    case "mock":
      return createMockModel();
    default:
      throw new Error(`不認得的 AI_PROVIDER：${provider}`);
  }
}
