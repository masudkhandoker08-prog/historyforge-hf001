#!/usr/bin/env bash
set -euo pipefail

echo "==> Installing Remotion dependencies..."
npm install

echo "==> Installing the Google Drive downloader..."
python -m pip install --user gdown

echo "==> Downloading the 14 HF001 media assets..."
python scripts/download_media.py

echo "==> Rendering the final 1080x1920 Short..."
npm run render

echo
echo "DONE. Final video: out/HistoryForge_HF001_Final.mp4"
