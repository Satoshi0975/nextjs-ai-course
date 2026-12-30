import { NewArticleForm } from "./new-article-form";

export const metadata = { title: "新增文章" };

export default function NewArticlePage() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">新增文章</h1>
      <NewArticleForm />
    </section>
  );
}
