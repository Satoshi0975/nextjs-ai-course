// ▼▼▼ 1-4 404 畫面：從這一行到 ▲▲▲ 是佔位，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
// TODO(1-4)：找不到文章時顯示的畫面
// 文章頁呼叫 notFound() 時，Next.js 會改渲染這個檔案。
// 放一個標題「找不到這篇文章」與回文章列表的 <Link>。
export default function NotFound() {
  return <h1 className="text-2xl font-bold">TODO(1-4)：找不到這篇文章</h1>;
}
// ▲▲▲ 1-4 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// import Link from "next/link";

// export default function NotFound() {
//   return (
//     <div className="space-y-3">
//       <h1 className="text-2xl font-bold">找不到這篇文章</h1>
//       <Link href="/articles" className="text-blue-600 hover:underline">
//         回文章列表
//       </Link>
//     </div>
//   );
// }
