# Live coding 程式包：Next.js 16 × AI SDK 7 半天課程

每個階段一包。這一段要寫的程式已經放在檔案裡，先註解起來；依序取消註解，做完的結果就是下一包的起點。卡住就直接切到下一包。

| 程式包 | 對應投影片 | 對應 Lab | 時間 | 這一包要做什麼 |
| --- | --- | --- | --- | --- |
| （開場，不用寫） | 今天要做的成品、系統架構 | 用 `stage-6-final` Demo | 10 分 | Demo 完成版，用架構圖說明每個 Lab 做哪一塊 |
| `stage-1-app-router` | Part 1 App Router 基礎 | Lab 1 的起點 | 25 分 | 文章列表、loading、文章頁（動態路由＋Suspense）、404、複製連結按鈕 |
| `stage-2-server-actions` | Part 2 Server Action | Lab 2 的起點 | 15 分 | Server Action（Zod 驗證）、`useActionState` 表單、新增文章 |
| `stage-3-ai-chat` | Part 3 AI SDK 7 入門 | Lab 3 的起點 | 25 分 | `getModel()`、`/api/chat`（streamText）、`useChat` 聊天畫面 |
| `stage-4-tool-calling` | Part 4 Tool calling | Lab 4 的起點 | 35 分 | 兩個工具、多步驟 `stopWhen`、畫面顯示工具過程 |
| `stage-5-structured-output` | Part 5 結構化輸出 | Lab 5 的起點 | 15 分 | `Output.object` 摘要、摘要卡片 |
| `stage-6-final` | Part 6 上線前檢查與 Q&A | 完成版（= `knowledge-hub/`） | 25 分 | 不用寫：Demo 完整流程、對照檢查清單 |

版本：Next.js 16.5.3、React 19.3.1、AI SDK（`ai`）7.1.15、`@ai-sdk/react` 4.0.211、`@ai-sdk/openai` 4.0.141、`@ai-sdk/anthropic` 4.0.129、Zod 4.6.7。需要 **Node.js 22 以上**。

## 課前準備（前一天做）

```bash
cd live-coding
./install-all.sh          # 每一包：建立 .env.local、建立 git 起點、npm ci
```

Windows：在 `live-coding` 資料夾用 PowerShell 或命令提示字元執行 `powershell -ExecutionPolicy Bypass -File .\install-all.ps1`，做的事和 `install-all.sh` 一樣（`-ExecutionPolicy Bypass` 只對這一次有效，不會改電腦的設定）。

`install-all.sh` 會從 `.env.example` 建出每一包的 `.env.local`，預設 `AI_PROVIDER=mock`：**不需要 API 金鑰、離線也能跑**。要用真模型（stage-3 起），在那一包的 `.env.local` 設定 `AI_PROVIDER=anthropic`、`AI_MODEL=claude-sonnet-5-5`、`ANTHROPIC_API_KEY`，或 `AI_PROVIDER=openai`、`AI_MODEL`、`OPENAI_API_KEY`（也可以改用 `gateway`）。

建議在 VS Code 開成多根工作區，或每一包各開一個視窗，上課時直接切換。

## 上課時怎麼切換

1. 在終端機按 `Ctrl+C` 停掉目前的 dev server。
2. `cd ../stage-N-…`
3. `npm run dev`，瀏覽器重新整理 http://localhost:3000

每一包裡：

- **`▼▼▼ N-k` 標記**：每一步的檔案最上面都有。刪掉 ▼▼▼ 到 ▲▲▲ 的那一段（佔位或舊版），全選（Cmd+A），按 Cmd+/（Windows：Ctrl+/）取消註解。在 VS Code 搜尋 `▼▼▼` 就能依序跳過去。請照編號順序做，每做完一步專案都能執行。
- **起點都能直接跑**：還沒取消註解的地方是佔位畫面（例如「TODO(1-1)：文章列表」），不會壞掉。
- **每一包都是 git repo**：跑過 `./install-all.sh`（Windows：`install-all.ps1`）後，每一包會有一個起點 commit。每取消註解一步，可以用 `git diff` 給大家看多了哪些程式；想重來用 `git checkout .`（或 `git checkout data/articles.json` 只還原資料）。

## 注意

- stage-1、stage-2 的導覽列有「AI 助理」連結，但 `/chat` 要到 stage-3 才會做，先點會是 404，屬正常。
- mock 模型只照劇本回應：Stage 4 會固定呼叫第一個工具，Stage 5 會依 schema 產生假資料。要展示模型「自己決定」的行為，請接真模型。
- 每一包的 `data/articles.json` 互相獨立，在 stage-2 新增的文章不會出現在 stage-3。
