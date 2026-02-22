# Push Block Blast backend to GitHub
# Run this in PowerShell from the block-blast folder (or from your repo root).

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Test-Path .git)) {
    git init
    git add .
    git commit -m "Initial commit: Block Blast backend API"
}

# Option A: If you have GitHub CLI (gh) installed and logged in:
# gh repo create block-blast --private --source=. --push

# Option B: Create repo on GitHub first, then:
# git remote add origin https://github.com/YOUR_USERNAME/block-blast.git
# git branch -M main
# git push -u origin main

$repoName = "block-blast"
Write-Host "To push to GitHub:"
Write-Host "1. Create a new repository named '$repoName' at https://github.com/new"
Write-Host "2. Run:"
Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/$repoName.git"
Write-Host "   git branch -M main"
Write-Host "   git push -u origin main"
Write-Host ""
Write-Host "Or with GitHub CLI (gh):"
Write-Host "   gh repo create $repoName --private --source=. --push"
