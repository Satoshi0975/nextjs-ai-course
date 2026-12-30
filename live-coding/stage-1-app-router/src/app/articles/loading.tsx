// ▼▼▼ 1-2 載入畫面：從這一行到 ▲▲▲ 是佔位，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
// TODO(1-2)：載入畫面
// loading.tsx 會自動幫同一層（以及底下）的 page 包一個 <Suspense>：
// 資料還沒回來時先顯示這個畫面，資料到了再串流替換。
// 這裡做幾條灰色的骨架（animate-pulse）就好。
export default function Loading() {
  return <p className="text-zinc-500">TODO(1-2)：骨架畫面</p>;
}
// ▲▲▲ 1-2 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// // loading.tsx = 自動幫同層的 page 包一個 <Suspense>，資料還沒好時先顯示這個畫面。
// export default function Loading() {
//   return (
//     <div className="space-y-3">
//       <div className="h-7 w-40 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
//       {Array.from({ length: 4 }).map((_, i) => (
//         <div key={i} className="h-16 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
//       ))}
//     </div>
//   );
// }
