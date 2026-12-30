# 每一包各安裝一次相依套件（課前執行），Windows 版。做的事和 install-all.sh 一樣。
# 在 live-coding 資料夾執行（PowerShell 或「命令提示字元」都可以）：
#   powershell -ExecutionPolicy Bypass -File .\install-all.ps1
# -ExecutionPolicy Bypass 只對這一次執行有效，不會改電腦的設定。

$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot

# 外部指令（node、git、npm）失敗時 PowerShell 不會自己停下來，所以每次都檢查結束代碼
function Invoke-Checked {
    param([string]$File, [string[]]$Arguments)
    & $File @Arguments
    if ($LASTEXITCODE -ne 0) {
        throw "執行 $File $($Arguments -join ' ') 失敗（結束代碼 $LASTEXITCODE）"
    }
}

foreach ($tool in @('node', 'npm', 'git')) {
    if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
        throw "找不到 $tool。請先安裝 Node.js 22 以上與 Git，然後重新開啟終端機再執行一次。"
    }
}

$nodeVersion = (& node --version).Trim()
if ($LASTEXITCODE -ne 0) { throw '無法執行 node --version' }
$major = [int]($nodeVersion.TrimStart('v').Split('.')[0])
if ($major -lt 22) {
    throw "需要 Node.js 22 以上，目前是 $nodeVersion"
}

$stages = Get-ChildItem -Directory -Filter 'stage-*' | Sort-Object Name
foreach ($stage in $stages) {
    # 略過不是程式包的資料夾
    if (-not (Test-Path -LiteralPath (Join-Path $stage.FullName 'package.json'))) { continue }
    Write-Host "== $($stage.Name)"
    Push-Location -LiteralPath $stage.FullName
    try {
        # 從 GitHub 下載時沒有 .env.local：用 .env.example 建一份（預設 AI_PROVIDER=mock，不需要金鑰）
        if (-not (Test-Path -LiteralPath '.env.local')) {
            Copy-Item -LiteralPath '.env.example' -Destination '.env.local'
            Write-Host '已建立 .env.local（mock 模式）'
        }
        # 從 GitHub 下載時這一包不是 git repo：建一個起點 commit，上課才能用 git diff／git checkout .
        if (-not (Test-Path -LiteralPath '.git')) {
            Invoke-Checked 'git' @('init', '-q')
            Invoke-Checked 'git' @('add', '-A')
            Invoke-Checked 'git' @('-c', 'user.name=Course', '-c', 'user.email=course@example.com', 'commit', '-q', '-m', "$($stage.Name)：live coding 起點")
            Write-Host '已建立 git 起點'
        }
        Invoke-Checked 'npm' @('ci', '--no-audit', '--no-fund')
    }
    finally {
        Pop-Location
    }
}

Write-Host '完成。上課時：cd stage-1-app-router，再執行 npm run dev'
