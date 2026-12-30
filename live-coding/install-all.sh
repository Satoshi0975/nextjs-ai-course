#!/usr/bin/env bash
# 每一包各安裝一次相依套件（課前執行）
set -euo pipefail
cd "$(dirname "$0")"
node -e 'const v=+process.versions.node.split(".")[0]; if (v<22) { console.error("需要 Node.js 22 以上，目前是 " + process.version); process.exit(1) }'
for d in stage-*/; do
  [ -f "$d/package.json" ] || continue   # 略過不是程式包的資料夾
  echo "== ${d%/}"
  (
    cd "$d"
    # 從 GitHub 下載時沒有 .env.local：用 .env.example 建一份（預設 AI_PROVIDER=mock，不需要金鑰）
    if [ ! -f .env.local ]; then cp .env.example .env.local; echo "已建立 .env.local（mock 模式）"; fi
    # 從 GitHub 下載時這一包不是 git repo：建一個起點 commit，上課才能用 git diff／git checkout .
    if [ ! -d .git ]; then
      git init -q
      git add -A
      git -c user.name="Course" -c user.email="course@example.com" commit -q -m "${d%/}：live coding 起點"
      echo "已建立 git 起點"
    fi
    npm ci --no-audit --no-fund
  )
done
echo "完成。上課時：cd stage-1-app-router && npm run dev"
