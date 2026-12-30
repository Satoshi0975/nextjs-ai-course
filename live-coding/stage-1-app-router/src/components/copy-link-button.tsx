// ▼▼▼ 1-5 Client Component：從這一行到 ▲▲▲ 是佔位，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
// TODO(1-5)：「複製連結」按鈕（Client Component）
// - 檔案第一行加上 "use client"
//   → 需要 useState、onClick、瀏覽器 API（navigator.clipboard）的元件才需要它
// - 按下後把 window.location.href 複製到剪貼簿，按鈕文字變成「已複製 ✓」1.5 秒
export function CopyLinkButton() {
  return <span className="text-xs text-zinc-400">TODO(1-5)</span>;
}
// ▲▲▲ 1-5 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// "use client";

// // Client Component：用到 useState、onClick、瀏覽器 API（navigator.clipboard）。
// import { useState } from "react";

// export function CopyLinkButton() {
//   const [copied, setCopied] = useState(false);

//   async function copy() {
//     await navigator.clipboard.writeText(window.location.href);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 1500);
//   }

//   return (
//     <button
//       type="button"
//       onClick={copy}
//       className="rounded border border-zinc-300 px-2 py-0.5 text-xs hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
//     >
//       {copied ? "已複製 ✓" : "複製連結"}
//     </button>
//   );
// }
