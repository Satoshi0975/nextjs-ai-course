import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">找不到這篇文章</h1>
      <Link href="/articles" className="text-blue-600 hover:underline">
        回文章列表
      </Link>
    </div>
  );
}
