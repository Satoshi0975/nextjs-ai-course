"use server";

import { generateText, Output } from "ai";
import { z } from "zod";
import { getModel } from "@/lib/ai/model";
import { getArticle } from "@/lib/articles";

// 結構化輸出的 schema：同時是「給模型的格式說明」和「回傳後的驗證」
const SummarySchema = z.object({
  summary: z.string().describe("一句話摘要，60 字以內"),
  keyPoints: z.array(z.string()).describe("3 個重點，每點 30 字以內"),
  audience: z
    .enum(["新進同仁", "全體工程師", "維運人員", "主管"])
    .describe("最需要讀這篇文章的人"),
  tags: z.array(z.string()).describe("2～4 個標籤"),
});

export type ArticleSummary = z.infer<typeof SummarySchema>;

export async function summarizeArticle(slug: string): Promise<ArticleSummary> {
  // Server Action 是公開端點：參數一律重新驗證，不要相信前端
  const safeSlug = z.string().regex(/^[a-z0-9-]+$/).parse(slug);
  const article = await getArticle(safeSlug);
  if (!article) throw new Error("找不到文章");

  const { output } = await generateText({
    model: getModel(),
    instructions: "你是技術文件編輯，請用繁體中文整理文章重點。只根據文章內容，不要補充文章沒有的資訊。",
    prompt: `標題：${article.title}\n\n${article.body}`,
    // AI SDK 7：結構化輸出用 generateText + Output.object（取代舊的 generateObject）
    output: Output.object({ schema: SummarySchema }),
  });

  return output; // 已通過 zod 驗證、有完整型別
}
