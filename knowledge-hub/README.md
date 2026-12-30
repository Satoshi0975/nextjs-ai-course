# Knowledge Hub：Next.js 16 × AI SDK 7 半天實作課程

一個「團隊知識庫」範例專案：前半段用 Next.js App Router 做文章網站，後半段用 Vercel AI SDK 加上會查知識庫的 AI 助理。

| 套件 | 版本 |
| --- | --- |
| Next.js | 16.5.3（Turbopack；`next.config.ts` 維持 create-next-app 的預設值） |
| React | 19.3.1 |
| AI SDK（`ai`） | 7.1.15 |
| `@ai-sdk/react` / `@ai-sdk/openai` / `@ai-sdk/anthropic` | 4.0.211 / 4.0.141 / 4.0.129 |
| Zod | 4.6.7 |
| Node.js | **22 以上** |

## 快速開始

```bash
npm install
cp .env.example .env.local   # 預設 AI_PROVIDER=mock：不需要金鑰、離線也能跑（命令提示字元用 copy）
npm run dev
```

接真正的模型：在 `.env.local` 設定

```bash
AI_PROVIDER=openai
AI_MODEL=gpt-5-mini          # 換成你的帳號可用的模型
OPENAI_API_KEY=sk-...
# 公司若走相容 OpenAI 的內部端點：OPENAI_BASE_URL=https://...
```

或改用 Claude：在 `.env.local` 填 `AI_PROVIDER=anthropic`、`AI_MODEL=claude-sonnet-5-5`、`ANTHROPIC_API_KEY=...`，改完重新啟動 dev server。

或改用 Vercel AI Gateway：`AI_PROVIDER=gateway`、`AI_MODEL=openai/gpt-5-mini`、`AI_GATEWAY_API_KEY=...`。
換供應商只要改 `src/lib/ai/model.ts`，其他程式碼不用動。

## 課程進度：每個 Lab 一個資料夾

每個 Lab 的起點放在 repo 的 `live-coding/` 裡：`stage-1-app-router`（Lab 1）、`stage-2-server-actions`（Lab 2）、`stage-3-ai-chat`（Lab 3）、`stage-4-tool-calling`（Lab 4）、`stage-5-structured-output`（Lab 5），`stage-6-final` 是完成版（和 repo 的 `knowledge-hub/` 相同）。

每個資料夾都已經放好那個 Lab 的程式，先註解起來：上課時依序取消註解就能一步步做出來。落後了就直接換到下一個資料夾。每一步的說明與練習在 [LABS.md](./LABS.md)。

## 專案結構（完成版）

```
data/articles.json                 假資料（新增文章會寫回這個檔案）
src/lib/articles.ts                資料存取（讀寫 data/articles.json）
src/lib/ai/model.ts                選擇模型供應商（server-only）
src/lib/ai/mock-model.ts           教學用假模型
src/lib/ai/tools.ts                AI 工具：searchArticles、getArticle
src/app/articles/                  列表、文章頁、新增文章（Server Action）
src/app/articles/[slug]/actions.ts AI 摘要（Output.object）
src/app/api/chat/route.ts          聊天 API（streamText + tools）
src/app/chat/chat.tsx              聊天畫面（useChat）
```

> 教學用專案：資料存在 JSON 檔、沒有登入與權限控管、搜尋是關鍵字比對。正式環境請換成資料庫、加上驗證與速率限制。
