"use client";

// Client Component：需要知道目前網址（usePathname）才能標示「目前所在頁面」。
import Link from "next/link";
import { usePathname } from "next/navigation";

export const NAV_ITEMS = [
  { href: "/", label: "首頁" },
  { href: "/articles", label: "文章" },
  { href: "/chat", label: "AI 助理" },
];

const base = "rounded-md px-3 py-1.5";
const idle = `${base} text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800`;
const active = `${base} bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900`;

export function SiteNav() {
  const pathname = usePathname();
  return NAV_ITEMS.map(({ href, label }) => {
    const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return (
      <Link key={href} href={href} className={isActive ? active : idle}>
        {label}
      </Link>
    );
  });
}

/** 還不知道網址時（預先渲染階段）先顯示的版本：同樣的連結，只是沒有高亮 */
export function SiteNavFallback() {
  return NAV_ITEMS.map(({ href, label }) => (
    <Link key={href} href={href} className={idle}>
      {label}
    </Link>
  ));
}
