# Next.js 16 × AI SDK 7 半天課程

給工程師的半天實作課：用 Next.js App Router 和 Vercel AI SDK 做一個「團隊知識庫 Knowledge Hub」，有文章列表、新增文章、會查文章的 AI 助理，以及 AI 摘要。

版本：Next.js 16.5.3、React 19.3.1、AI SDK（`ai`）7.1.15。需要 **Node.js 22 以上**。預設使用不需要金鑰的假模型（mock），沒有 API 金鑰也能上完整堂課。

## 資料夾

| 資料夾 | 給誰用 | 內容 |
| --- | --- | --- |
| `knowledge-hub/` | 學員 | 範例專案的完成版。`LABS.md` 是學員講義，`README.md` 說明怎麼啟動 |
| `live-coding/` | 講師與學員 | 6 個分階段程式包，接下來要寫的程式已經寫好並註解起來，依序取消註解 |

## 學員：開始

```bash
cd live-coding
./install-all.sh             # 每個資料夾：建立 .env.local（預設 AI_PROVIDER=mock，不需要任何金鑰）、npm ci
cd stage-1-app-router        # Lab 1 的起點
npm run dev                  # http://localhost:3000
```

Windows：第二行換成 `powershell -ExecutionPolicy Bypass -File .\install-all.ps1`，其他照打（PowerShell 或命令提示字元都可以）。

每個 Lab 的起點在 `live-coding/` 的資料夾裡，前面的 Lab 都已完成，這個 Lab 的程式已經註解放好，照 `LABS.md` 依序取消註解就能做完：

| Lab | 起點資料夾 |
| --- | --- |
| Lab 1 | `live-coding/stage-1-app-router` |
| Lab 2 | `live-coding/stage-2-server-actions` |
| Lab 3 | `live-coding/stage-3-ai-chat` |
| Lab 4 | `live-coding/stage-4-tool-calling` |
| Lab 5 | `live-coding/stage-5-structured-output` |
| 完成版 | `live-coding/stage-6-final`（和 `knowledge-hub/` 相同） |

落後了就直接換到下一個資料夾。

## live coding 程式包

```bash
cd live-coding
./install-all.sh   # 每一包：建立 .env.local（mock）、建立 git 起點、npm ci
```

接著照 `live-coding/README.md` 的順序上課。Windows 請改執行 `powershell -ExecutionPolicy Bypass -File .\install-all.ps1`，做的事一樣。

`.env.local` 不會放進 git。要接真的模型時，在 `.env.local` 設定 `AI_PROVIDER`（`anthropic`、`openai` 或 `gateway`）、`AI_MODEL` 和對應的金鑰（見各資料夾的 `.env.example`）。用 Claude 的話，填 `AI_PROVIDER=anthropic`、`AI_MODEL=claude-sonnet-5-5` 和 `ANTHROPIC_API_KEY`。
