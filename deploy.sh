#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

git add .
git commit -m "Update astrology app"
git push -u origin main

echo "项目已推送到 GitHub。现在可以在 Vercel 中导入该仓库。"
