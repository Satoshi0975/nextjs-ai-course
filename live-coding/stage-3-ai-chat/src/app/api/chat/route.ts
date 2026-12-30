// ▼▼▼ 3-2 聊天 API：從這一行到 ▲▲▲ 是佔位，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
// TODO(3-2)：聊天 API（Route Handler）
// app/api/chat/route.ts → POST /api/chat
// 1. 從 request body 取出 messages（UIMessage[]）
// 2. streamText({ model: getModel(), instructions, messages: await convertToModelMessages(messages) })
//    → AI SDK 7：system 改名為 instructions
//    → UIMessage（給畫面用，含 id、parts）要轉成 ModelMessage（給模型用）
// 3. return createUIMessageStreamResponse({ stream: toUIMessageStream({ stream: result.stream }) })
//    → AI SDK 7 改用無狀態的 helper；舊的 result.toUIMessageStreamResponse() 已棄用
// 4. export const maxDuration = 30：串流最長可以跑多久（秒）

export async function POST() {
  return new Response("TODO(3-2)：/api/chat 尚未實作", { status: 501 });
}
// ▲▲▲ 3-2 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// import {
//   convertToModelMessages,
//   createUIMessageStreamResponse,
//   streamText,
//   toUIMessageStream,
//   type UIMessage,
// } from "ai";
// import { getModel } from "@/lib/ai/model";

// // 串流回應最長可以跑多久（秒）。部署到 serverless 平台時特別重要。
// export const maxDuration = 30;

// // Route Handler：app/api/chat/route.ts → POST /api/chat
// export async function POST(req: Request) {
//   const { messages }: { messages: UIMessage[] } = await req.json();

//   const result = streamText({
//     model: getModel(),
//     // AI SDK 7：system 改名為 instructions
//     instructions: "你是團隊知識庫的助理。請用繁體中文、簡潔地回答。",
//     // UIMessage（給畫面用，含 id、parts）→ ModelMessage（給模型用）
//     messages: await convertToModelMessages(messages),
//   });

//   // AI SDK 7：用無狀態的 helper 把結果轉成 UI Message Stream 回應
//   return createUIMessageStreamResponse({
//     stream: toUIMessageStream({ stream: result.stream }),
//   });
// }
