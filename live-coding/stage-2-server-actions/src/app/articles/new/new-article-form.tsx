// ▼▼▼ 2-2 表單：從這一行到 ▲▲▲ 是佔位，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
"use client";

// TODO(2-2)：新增文章表單（Client Component）
// - const [state, formAction, pending] = useActionState(createArticleAction, {})
//   → 拿到 Server Action 的回傳值（錯誤訊息）與 pending 狀態
// - <form action={formAction}>：欄位 title、slug、category、author、body（textarea）
// - 每個欄位底下顯示 state.errors?.[欄位]；state.message 顯示在按鈕上方
// - 送出中按鈕顯示「儲存中…」並 disabled
export function NewArticleForm() {
  return <p className="text-zinc-500">TODO(2-2)：新增文章表單</p>;
}
// ▲▲▲ 2-2 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// "use client";

// import { useActionState } from "react";
// import { createArticleAction, type FormState } from "./actions";

// const fields = [
//   { name: "title", label: "標題" },
//   { name: "slug", label: "網址代稱（slug）", placeholder: "例如 db-backup" },
//   { name: "category", label: "分類" },
//   { name: "author", label: "作者" },
// ] as const;

// export function NewArticleForm() {
//   // useActionState：拿到 action 的回傳值（錯誤訊息）與 pending 狀態
//   const [state, formAction, pending] = useActionState<FormState, FormData>(createArticleAction, {});

//   return (
//     <form action={formAction} className="space-y-4">
//       {fields.map((f) => (
//         <label key={f.name} className="block space-y-1">
//           <span className="text-sm font-medium">{f.label}</span>
//           <input
//             name={f.name}
//             placeholder={"placeholder" in f ? f.placeholder : undefined}
//             className="w-full rounded border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
//           />
//           {state.errors?.[f.name]?.map((e) => (
//             <span key={e} className="block text-sm text-red-600">{e}</span>
//           ))}
//         </label>
//       ))}
//       <label className="block space-y-1">
//         <span className="text-sm font-medium">內文</span>
//         <textarea
//           name="body"
//           rows={8}
//           className="w-full rounded border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
//         />
//         {state.errors?.body?.map((e) => (
//           <span key={e} className="block text-sm text-red-600">{e}</span>
//         ))}
//       </label>
//       {state.message && <p className="text-sm text-red-600">{state.message}</p>}
//       <button
//         disabled={pending}
//         className="rounded-md bg-zinc-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
//       >
//         {pending ? "儲存中…" : "儲存"}
//       </button>
//     </form>
//   );
// }
