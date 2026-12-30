// Server Component（預設）：這個檔案的程式碼只在伺服器執行，不會送到瀏覽器。
export default function HomePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">團隊知識庫</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        這是「Next.js 16 + AI SDK 7」半天課程的實作專案。我們會一步步完成：
      </p>
      <ol className="list-decimal space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
        <li>Lab 1：用 App Router 做文章列表與文章頁</li>
        <li>Lab 2：用 Server Action 新增文章</li>
        <li>Lab 3：用 AI SDK 做串流聊天</li>
        <li>Lab 4：讓 AI 用工具查知識庫（tool calling）</li>
        <li>Lab 5：用結構化輸出產生文章摘要</li>
      </ol>
    </section>
  );
}
