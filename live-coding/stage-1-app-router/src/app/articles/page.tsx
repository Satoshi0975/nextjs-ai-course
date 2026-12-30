// ▼▼▼ 1-1 文章列表：從這一行到 ▲▲▲ 是佔位，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
import Link from "next/link";
import { getArticles } from "@/lib/articles";

export const metadata = { title: "文章" };

// TODO(1-1)：文章列表頁（網址 /articles）
// - 把這個元件改成 async function，直接 `await getArticles()` 取資料
//   → Server Component 可以直接 await，不需要 useEffect，也不用另外寫 API
// - 用 <ul> 列出每篇文章：標題、分類、作者、更新日期
// - 每一列用 <Link href={`/articles/${a.slug}`}> 連到文章頁
//   → <Link> 會預先抓取並做用戶端換頁，比 <a> 快
export default function ArticlesPage() {
  void Link; // 寫完之後刪掉這一行
  void getArticles; // 寫完之後刪掉這一行
  return <h1 className="text-2xl font-bold">TODO(1-1)：文章列表</h1>;
}
// ▲▲▲ 1-1 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// import Link from "next/link";
// import { getArticles } from "@/lib/articles";

// export const metadata = { title: "文章" };

// // async Server Component：直接 await 資料，不需要 useEffect / API。
// export default async function ArticlesPage() {
//   const articles = await getArticles();

//   return (
//     <section className="space-y-6">
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl font-bold">文章（{articles.length}）</h1>
//       </div>
//       <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
//         {articles.map((a) => (
//           <li key={a.slug}>
//             <Link href={`/articles/${a.slug}`} className="block px-5 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-800">
//               <div className="font-medium">{a.title}</div>
//               <div className="mt-1 text-xs text-zinc-500">
//                 {a.category} · {a.author} · 更新於 {a.updatedAt}
//               </div>
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </section>
//   );
// }
