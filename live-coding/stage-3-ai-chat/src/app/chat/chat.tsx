// ▼▼▼ 3-3 聊天畫面：從這一行到 ▲▲▲ 是佔位，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
"use client";

// TODO(3-3)：聊天畫面（Client Component）
// - const { messages, sendMessage, status, stop, error, regenerate } = useChat()
//   → 預設會 POST 到 /api/chat，並幫你管理 messages 與串流狀態
// - 輸入框自己用 useState 管理，送出時 sendMessage({ text: input })
// - 一則訊息由多個 part 組成（文字、工具呼叫、檔案…），先只處理 part.type === "text"
// - status 是 "submitted" 顯示「思考中…」；"streaming" 時顯示「停止」按鈕（stop()）
// - error 時顯示「發生錯誤」與「重試」（regenerate()）
export function Chat() {
  return <p className="text-zinc-500">TODO(3-3)：聊天畫面</p>;
}
// ▲▲▲ 3-3 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// "use client";

// import { useChat } from "@ai-sdk/react";
// import { useState } from "react";

// export function Chat() {
//   const [input, setInput] = useState("");
//   // 預設會 POST 到 /api/chat，並幫你管理 messages 與串流狀態
//   const { messages, sendMessage, status, stop, error, regenerate } = useChat();
//   const busy = status === "submitted" || status === "streaming";

//   return (
//     <div className="flex flex-col gap-4">
//       <div className="space-y-3">
//         {messages.length === 0 && (
//           <p className="text-sm text-zinc-500">試試看：「部署前要檢查什麼？」</p>
//         )}
//         {messages.map((message) => (
//           <div
//             key={message.id}
//             className={
//               message.role === "user"
//                 ? "ml-auto max-w-[80%] rounded-lg bg-zinc-900 px-4 py-2 text-white dark:bg-zinc-100 dark:text-zinc-900"
//                 : "mr-auto max-w-[80%] rounded-lg border border-zinc-200 bg-white px-4 py-2 dark:border-zinc-800 dark:bg-zinc-900"
//             }
//           >
//             {/* 一則訊息由多個 part 組成：文字、推理、工具呼叫、檔案… */}
//             {message.parts.map((part, i) =>
//               part.type === "text" ? (
//                 <p key={i} className="whitespace-pre-wrap">{part.text}</p>
//               ) : null,
//             )}
//           </div>
//         ))}
//         {status === "submitted" && <p className="text-sm text-zinc-500">思考中…</p>}
//         {error && (
//           <div className="text-sm text-red-600">
//             發生錯誤。{" "}
//             <button type="button" onClick={() => regenerate()} className="underline">
//               重試
//             </button>
//           </div>
//         )}
//       </div>

//       <form
//         onSubmit={(e) => {
//           e.preventDefault();
//           if (!input.trim()) return;
//           sendMessage({ text: input });
//           setInput("");
//         }}
//         className="flex gap-2"
//       >
//         <input
//           value={input}
//           onChange={(e) => setInput(e.currentTarget.value)}
//           placeholder="問問知識庫…"
//           className="flex-1 rounded border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
//         />
//         {busy ? (
//           <button type="button" onClick={() => stop()} className="rounded-md border px-4 py-2">
//             停止
//           </button>
//         ) : (
//           <button className="rounded-md bg-zinc-900 px-4 py-2 text-white dark:bg-zinc-100 dark:text-zinc-900">
//             送出
//           </button>
//         )}
//       </form>
//     </div>
//   );
// }
