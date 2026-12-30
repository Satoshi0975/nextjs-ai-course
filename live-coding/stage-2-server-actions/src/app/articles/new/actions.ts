// ▼▼▼ 2-1 Server Action：從這一行到 ▲▲▲ 是佔位，讓專案現在就能執行
// 上課時：① 刪掉這一行到 ▲▲▲ 那一行　② 全選（Cmd+A）　③ 按 Cmd+/（Windows：Ctrl+/）取消註解
"use server";

// TODO(2-1)：Server Action（Server Function）
// - 檔案第一行的 "use server" 讓這裡的 async 函式可以被 <form action> 或 Client Component 直接呼叫
// - ⚠️ 它本質上是一個公開的 POST 端點：一定要做輸入驗證與權限檢查
// 要寫的東西：
// 1. 用 Zod 定義 ArticleInput：slug（小寫英數與 -）、title、category、author、body
// 2. safeParse(Object.fromEntries(formData))，失敗就回傳欄位錯誤（z.flattenError）
// 3. 成功 → createArticle()；失敗 → 回傳 message
// 4. redirect 到新文章（redirect 會丟出特殊例外，所以放在 try/catch 外面）

export type FormState = {
  errors?: Partial<Record<"slug" | "title" | "category" | "author" | "body", string[]>>;
  message?: string;
};

export async function createArticleAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  void formData; // 寫完之後刪掉這一行
  return { message: "TODO(2-1)：createArticleAction 尚未實作" };
}
// ▲▲▲ 2-1 刪到這一行為止。下面是完成版，已經註解起來 ▲▲▲
// "use server";

// // Server Action（Server Function）：在伺服器執行，可以直接被 <form action> 或 Client Component 呼叫。
// // ⚠️ 它本質上是一個公開的 POST 端點：一定要做輸入驗證與權限檢查。
// import { redirect } from "next/navigation";
// import { z } from "zod";
// import { createArticle } from "@/lib/articles";

// const ArticleInput = z.object({
//   slug: z
//     .string()
//     .trim()
//     .regex(/^[a-z0-9-]+$/, "只能使用小寫英文、數字與 -"),
//   title: z.string().trim().min(2, "標題至少 2 個字").max(80),
//   category: z.string().trim().min(1, "請填分類"),
//   author: z.string().trim().min(1, "請填作者"),
//   body: z.string().trim().min(10, "內文至少 10 個字"),
// });

// export type FormState = {
//   errors?: Partial<Record<keyof z.infer<typeof ArticleInput>, string[]>>;
//   message?: string;
// };

// export async function createArticleAction(
//   _prev: FormState,
//   formData: FormData,
// ): Promise<FormState> {
//   const parsed = ArticleInput.safeParse(Object.fromEntries(formData));
//   if (!parsed.success) {
//     return { errors: z.flattenError(parsed.error).fieldErrors };
//   }

//   try {
//     await createArticle(parsed.data);
//   } catch (e) {
//     return { message: e instanceof Error ? e.message : "新增失敗" };
//   }

//   // 存檔成功：跳到新文章。列表頁每次請求都會重新讀檔，所以回到列表就看得到這篇。
//   redirect(`/articles/${parsed.data.slug}`); // redirect 會丟出特殊例外，所以放在 try 外面
// }
