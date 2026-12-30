"use server";

// Server Action（Server Function）：在伺服器執行，可以直接被 <form action> 或 Client Component 呼叫。
// ⚠️ 它本質上是一個公開的 POST 端點：一定要做輸入驗證與權限檢查。
import { redirect } from "next/navigation";
import { z } from "zod";
import { createArticle } from "@/lib/articles";

const ArticleInput = z.object({
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, "只能使用小寫英文、數字與 -"),
  title: z.string().trim().min(2, "標題至少 2 個字").max(80),
  category: z.string().trim().min(1, "請填分類"),
  author: z.string().trim().min(1, "請填作者"),
  body: z.string().trim().min(10, "內文至少 10 個字"),
});

export type FormState = {
  errors?: Partial<Record<keyof z.infer<typeof ArticleInput>, string[]>>;
  message?: string;
};

export async function createArticleAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = ArticleInput.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors };
  }

  try {
    await createArticle(parsed.data);
  } catch (e) {
    return { message: e instanceof Error ? e.message : "新增失敗" };
  }

  // 存檔成功：跳到新文章。列表頁每次請求都會重新讀檔，所以回到列表就看得到這篇。
  redirect(`/articles/${parsed.data.slug}`); // redirect 會丟出特殊例外，所以放在 try 外面
}
