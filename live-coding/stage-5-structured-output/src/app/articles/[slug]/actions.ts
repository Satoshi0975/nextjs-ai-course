// ▼▼▼ 5-1 Server Action：從這一行到 ▲▲▲ 是佔位，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
"use server";

// TODO(5-1)：用結構化輸出產生文章摘要（Server Action）
// 1. 用 Zod 定義 SummarySchema：summary（一句話）、keyPoints（3 點）、
//    audience（enum：新進同仁／全體工程師／維運人員／主管）、tags（2～4 個）
//    → .describe() 的文字會變成給模型的格式說明；回傳後也用它驗證
// 2. Server Action 是公開端點：slug 用 z.string().regex(/^[a-z0-9-]+$/) 重新驗證
// 3. generateText({ model: getModel(), instructions, prompt, output: Output.object({ schema: SummarySchema }) })
//    → AI SDK 7：結構化輸出用 generateText + Output.object（generateObject 從 v6 起已棄用）
// 4. return output：已通過驗證、有完整型別

export type ArticleSummary = {
  summary: string;
  keyPoints: string[];
  audience: string;
  tags: string[];
};

export async function summarizeArticle(slug: string): Promise<ArticleSummary> {
  throw new Error(`TODO(5-1)：summarizeArticle(${slug}) 尚未實作`);
}
// ▲▲▲ 5-1 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// "use server";

// import { generateText, Output } from "ai";
// import { z } from "zod";
// import { getModel } from "@/lib/ai/model";
// import { getArticle } from "@/lib/articles";

// // 結構化輸出的 schema：同時是「給模型的格式說明」和「回傳後的驗證」
// const SummarySchema = z.object({
//   summary: z.string().describe("一句話摘要，60 字以內"),
//   keyPoints: z.array(z.string()).describe("3 個重點，每點 30 字以內"),
//   audience: z
//     .enum(["新進同仁", "全體工程師", "維運人員", "主管"])
//     .describe("最需要讀這篇文章的人"),
//   tags: z.array(z.string()).describe("2～4 個標籤"),
// });

// export type ArticleSummary = z.infer<typeof SummarySchema>;

// export async function summarizeArticle(slug: string): Promise<ArticleSummary> {
//   // Server Action 是公開端點：參數一律重新驗證，不要相信前端
//   const safeSlug = z.string().regex(/^[a-z0-9-]+$/).parse(slug);
//   const article = await getArticle(safeSlug);
//   if (!article) throw new Error("找不到文章");

//   const { output } = await generateText({
//     model: getModel(),
//     instructions: "你是技術文件編輯，請用繁體中文整理文章重點。只根據文章內容，不要補充文章沒有的資訊。",
//     prompt: `標題：${article.title}\n\n${article.body}`,
//     // AI SDK 7：結構化輸出用 generateText + Output.object（取代舊的 generateObject）
//     output: Output.object({ schema: SummarySchema }),
//   });

//   return output; // 已通過 zod 驗證、有完整型別
// }
