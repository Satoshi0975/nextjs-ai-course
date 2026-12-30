import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type Article = {
  slug: string;
  title: string;
  category: string;
  author: string;
  updatedAt: string; // YYYY-MM-DD
  body: string;
};

// 教學用：資料存在 JSON 檔。正式專案請換成資料庫（Prisma、Drizzle、Oracle…）。
const DATA_FILE = path.join(process.cwd(), "data", "articles.json");

async function readAll(): Promise<Article[]> {
  const raw = await readFile(DATA_FILE, "utf8");
  return JSON.parse(raw) as Article[];
}

/** 取得全部文章（依更新日期新到舊） */
export async function getArticles(): Promise<Article[]> {
  const articles = await readAll();
  return articles.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

/** 用 slug 取得單篇文章，找不到回傳 undefined */
export async function getArticle(slug: string): Promise<Article | undefined> {
  const articles = await readAll();
  return articles.find((a) => a.slug === slug);
}

/** 新增文章（slug 重複會丟出錯誤） */
export async function createArticle(
  input: Omit<Article, "updatedAt">,
): Promise<Article> {
  const articles = await readAll();
  if (articles.some((a) => a.slug === input.slug)) {
    throw new Error(`slug「${input.slug}」已經存在`);
  }
  const article: Article = {
    ...input,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  await writeFile(
    DATA_FILE,
    JSON.stringify([...articles, article], null, 2),
    "utf8",
  );
  return article;
}

/**
 * 很陽春的關鍵字搜尋（教學用，Lab 4 給 AI 當工具）。
 * 中文沒有空白分詞，所以把查詢字串切成「兩個字一組」再比對。
 * 正式專案請改用全文檢索或向量搜尋（embedding + pgvector 等）。
 */
export async function searchArticles(query: string, limit = 3) {
  const articles = await readAll();
  const terms = toSearchTerms(query);
  return articles
    .map((article) => {
      const title = article.title.toLowerCase();
      const body = article.body.toLowerCase();
      const score = terms.reduce(
        (sum, t) => sum + (title.includes(t) ? 3 : 0) + (body.includes(t) ? 1 : 0),
        0,
      );
      return { article, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ article, score }) => ({
      slug: article.slug,
      title: article.title,
      score,
      snippet: article.body.slice(0, 120),
    }));
}

function toSearchTerms(query: string): string[] {
  const words = query
    .toLowerCase()
    .split(/[\s,，。？?！!、:：;；()（）「」"']+/)
    .filter(Boolean);
  const terms = new Set<string>();
  for (const w of words) {
    if (/[\u4e00-\u9fff]/.test(w) && w.length > 2) {
      for (let i = 0; i < w.length - 1; i++) terms.add(w.slice(i, i + 2));
    } else {
      terms.add(w);
    }
  }
  return [...terms];
}
