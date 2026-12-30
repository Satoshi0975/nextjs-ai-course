// loading.tsx = 自動幫同層的 page 包一個 <Suspense>，資料還沒好時先顯示這個畫面。
export default function Loading() {
  return (
    <div className="space-y-3">
      <div className="h-7 w-40 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-16 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      ))}
    </div>
  );
}
