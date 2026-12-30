// ▼▼▼ 5-2 摘要卡片：從這一行到 ▲▲▲ 是佔位，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
"use client";

// TODO(5-2)：「✨ AI 摘要」卡片（Client Component）
// - props：{ slug: string }
// - 用 useTransition 呼叫 summarizeArticle(slug)：Server Action 可以像一般 async 函式一樣直接呼叫
// - 顯示 summary、keyPoints 列表、audience 與 tags 標籤
// - 註明「此摘要由 AI 產生，內容以原文為準」；失敗時顯示錯誤訊息
export function AiSummary({ slug }: { slug: string }) {
  return <p className="text-sm text-zinc-500">TODO(5-2)：AI 摘要（{slug}）</p>;
}
// ▲▲▲ 5-2 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// "use client";

// import { useState, useTransition } from "react";
// import { summarizeArticle, type ArticleSummary } from "./actions";

// export function AiSummary({ slug }: { slug: string }) {
//   const [summary, setSummary] = useState<ArticleSummary | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [pending, startTransition] = useTransition();

//   function run() {
//     setError(null);
//     startTransition(async () => {
//       try {
//         setSummary(await summarizeArticle(slug)); // 直接呼叫 Server Action，像呼叫一般函式
//       } catch {
//         setError("摘要產生失敗，請稍後再試。");
//       }
//     });
//   }

//   return (
//     <aside className="space-y-3 rounded-lg border border-dashed border-zinc-300 p-4 dark:border-zinc-700">
//       <div className="flex items-center justify-between">
//         <span className="text-sm font-medium">✨ AI 摘要</span>
//         <button
//           type="button"
//           onClick={run}
//           disabled={pending}
//           className="rounded-md bg-zinc-900 px-3 py-1 text-xs text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
//         >
//           {pending ? "產生中…" : summary ? "重新產生" : "產生摘要"}
//         </button>
//       </div>
//       {error && <p className="text-sm text-red-600">{error}</p>}
//       {summary && (
//         <div className="space-y-2 text-sm">
//           <p>{summary.summary}</p>
//           <ul className="list-disc pl-5">
//             {summary.keyPoints.map((p) => (
//               <li key={p}>{p}</li>
//             ))}
//           </ul>
//           <div className="flex flex-wrap gap-2 text-xs">
//             <span className="rounded bg-blue-100 px-2 py-0.5 text-blue-800">適合：{summary.audience}</span>
//             {summary.tags.map((t) => (
//               <span key={t} className="rounded bg-zinc-200 px-2 py-0.5 dark:bg-zinc-700">#{t}</span>
//             ))}
//           </div>
//           <p className="text-xs text-zinc-500">此摘要由 AI 產生，內容以原文為準。</p>
//         </div>
//       )}
//     </aside>
//   );
// }
