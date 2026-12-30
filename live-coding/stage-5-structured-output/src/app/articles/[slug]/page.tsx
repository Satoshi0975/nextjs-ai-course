// ▼▼▼ 5-3 放進文章頁：從這一行到 ▲▲▲ 是目前的版本，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CopyLinkButton } from "@/components/copy-link-button";
import { getArticle } from "@/lib/articles";

type Params = PageProps<"/articles/[slug]">["params"];

// Next.js 16：params 是 Promise，一定要 await。
// PageProps<'/articles/[slug]'> 是 Next.js 自動產生的全域型別，不用 import。
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  return { title: article?.title ?? "找不到文章" };
}

// page 本身「不」await params：先送出所有文章共用的外框（App Shell），
// 跟網址有關的內容放進 <Suspense> 再串流進來 → 換文章時畫面可以立即切換。
export default function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  return (
    <article className="space-y-6">
      <Link href="/articles" className="text-sm text-zinc-500 hover:underline">
        ← 回文章列表
      </Link>
      <Suspense fallback={<ArticleSkeleton />}>
        <ArticleContent params={params} />
      </Suspense>
    </article>
  );
}

async function ArticleContent({ params }: { params: Params }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound(); // 交給 not-found.tsx

  return (
    <>
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{article.title}</h1>
        <div className="flex items-center gap-3 text-sm text-zinc-500">
          <span>
            {article.category} · {article.author} · 更新於 {article.updatedAt}
          </span>
          {/* Server Component 裡面可以放 Client Component */}
          <CopyLinkButton />
        </div>
      </header>
      <div className="whitespace-pre-wrap leading-7">{article.body}</div>
    </>
  );
}

function ArticleSkeleton() {
  return (
    <div className="space-y-3">
      <div className="h-9 w-2/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="h-4 w-1/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="h-40 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
    </div>
  );
}
// ▲▲▲ 5-3 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// import type { Metadata } from "next";
// import Link from "next/link";
// import { notFound } from "next/navigation";
// import { Suspense } from "react";
// import { CopyLinkButton } from "@/components/copy-link-button";
// import { getArticle } from "@/lib/articles";
// import { AiSummary } from "./ai-summary";

// type Params = PageProps<"/articles/[slug]">["params"];

// // Next.js 16：params 是 Promise，一定要 await。
// // PageProps<'/articles/[slug]'> 是 Next.js 自動產生的全域型別，不用 import。
// export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
//   const { slug } = await params;
//   const article = await getArticle(slug);
//   return { title: article?.title ?? "找不到文章" };
// }

// // page 本身「不」await params：先送出所有文章共用的外框（App Shell），
// // 跟網址有關的內容放進 <Suspense> 再串流進來 → 換文章時畫面可以立即切換。
// export default function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
//   return (
//     <article className="space-y-6">
//       <Link href="/articles" className="text-sm text-zinc-500 hover:underline">
//         ← 回文章列表
//       </Link>
//       <Suspense fallback={<ArticleSkeleton />}>
//         <ArticleContent params={params} />
//       </Suspense>
//     </article>
//   );
// }

// async function ArticleContent({ params }: { params: Params }) {
//   const { slug } = await params;
//   const article = await getArticle(slug);
//   if (!article) notFound(); // 交給 not-found.tsx

//   return (
//     <>
//       <header className="space-y-2">
//         <h1 className="text-3xl font-bold">{article.title}</h1>
//         <div className="flex items-center gap-3 text-sm text-zinc-500">
//           <span>
//             {article.category} · {article.author} · 更新於 {article.updatedAt}
//           </span>
//           {/* Server Component 裡面可以放 Client Component */}
//           <CopyLinkButton />
//         </div>
//       </header>
//       <AiSummary slug={article.slug} />
//       <div className="whitespace-pre-wrap leading-7">{article.body}</div>
//     </>
//   );
// }

// function ArticleSkeleton() {
//   return (
//     <div className="space-y-3">
//       <div className="h-9 w-2/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
//       <div className="h-4 w-1/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
//       <div className="h-40 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
//     </div>
//   );
// }
