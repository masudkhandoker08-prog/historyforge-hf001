from pathlib import Path
import shutil
import re
import gdown

FOLDER_URL = "https://drive.google.com/drive/folders/1hZrj3JiAQygZwwJyTXCck5i9wQ5EDOUV"
ROOT = Path(__file__).resolve().parents[1]
STAGING = ROOT / ".drive_media_staging"
VIDEO_DIR = ROOT / "public" / "videos"
AUDIO_DIR = ROOT / "public" / "audio"

def normalize(name):
    return re.sub(r"\\s+", "", name).lower()

def main():
    VIDEO_DIR.mkdir(parents=True, exist_ok=True)
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    STAGING.mkdir(parents=True, exist_ok=True)

    print("Downloading the shared HF001_MEDIA Google Drive folder...")
    files = gdown.download_folder(
        url=FOLDER_URL,
        output=str(STAGING),
        quiet=False,
        use_cookies=False,
    )
    if not files:
        raise SystemExit(
            "Download failed. Make sure the Drive folder is shared as "
            "'Anyone with the link — Viewer'."
        )

    found = {}
    for path in STAGING.rglob("*"):
        if path.is_file():
            found.setdefault(normalize(path.name), path)

    missing = []
    copied = []
    for i in range(1, 8):
        video_name = f"Scene_{i:02d}.mp4"
        video_source = found.get(normalize(video_name))
        if video_source is None:
            missing.append(video_name)
        else:
            target = VIDEO_DIR / video_name
            shutil.copy2(video_source, target)
            copied.append(target.relative_to(ROOT))

        audio_name = f"VO_{i:02d}.mp3"
        audio_source = (
            found.get(normalize(audio_name))
            or found.get(normalize(f"VO_{i}.mp3"))
            or found.get(normalize(f"VO_{i}"))
        )
        if audio_source is None:
            missing.append(audio_name)
        else:
            target = AUDIO_DIR / audio_name
            shutil.copy2(audio_source, target)
            copied.append(target.relative_to(ROOT))

    if missing:
        print("\\nMissing files:")
        for name in missing:
            print(" -", name)
        raise SystemExit(
            "Some expected files were not found. Check filenames in Drive."
        )

    print("\\nAll 14 media files are ready:")
    for item in copied:
        print(" -", item)
    print("\\nMedia download complete.")

if __name__ == "__main__":
    main()
