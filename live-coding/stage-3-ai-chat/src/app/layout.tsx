import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { SiteNav, SiteNavFallback } from "@/components/site-nav";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Team Knowledge Hub", template: "%s | Team Knowledge Hub" },
  description: "Next.js 16 + AI SDK 7 半天實作課程範例",
};

// Root Layout：所有頁面共用，切換頁面時不會重新渲染（狀態會保留）。
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-Hant-TW" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <nav className="mx-auto flex max-w-4xl items-center gap-2 px-6 py-3 text-sm">
            <span className="mr-4 font-semibold">📚 Knowledge Hub</span>
            {/* usePathname() 要等到請求時才知道網址，所以包在 Suspense 裡，先送出沒有高亮的版本 */}
            <Suspense fallback={<SiteNavFallback />}>
              <SiteNav />
            </Suspense>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
