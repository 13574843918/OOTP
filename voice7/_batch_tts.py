#!/usr/bin/env python3
"""Batch generate all 19 MP3 + SRT files using edge-tts."""
import subprocess, sys, pathlib, time

voice_dir = pathlib.Path("D:/AI项目/面向对象实训/实训平台网站/voice7")
voice_dir.mkdir(exist_ok=True)

total = 19
success = 0
errors = []

for i in range(1, total + 1):
    n = f"{i:02d}"
    txt_file = voice_dir / f"slide_{n}.txt"
    mp3_file = voice_dir / f"slide_{n}.mp3"
    srt_file = voice_dir / f"slide_{n}.srt"

    if not txt_file.exists():
        print(f"  [{n}] SKIP: {txt_file.name} not found")
        continue
    if mp3_file.exists():
        print(f"  [{n}] SKIP: already exists ({mp3_file.stat().st_size} bytes)")
        success += 1
        continue

    print(f"  [{n}] Generating...", end=" ", flush=True)
    try:
        r = subprocess.run(
            ["python", "-m", "edge_tts",
             "--voice", "zh-CN-XiaoxiaoNeural",
             "--rate", "+0%",
             "-f", str(txt_file),
             "--write-media", str(mp3_file),
             "--write-subtitles", str(srt_file)],
            capture_output=True, text=True, timeout=120
        )
        if r.returncode == 0:
            size = mp3_file.stat().st_size
            print(f"OK ({size//1000}KB)")
            success += 1
        else:
            print(f"FAILED: {r.stderr[-200:]}")
            errors.append((n, r.stderr[-200:]))
    except Exception as e:
        print(f"ERROR: {e}")
        errors.append((n, str(e)))
    
    # Small delay between pages to avoid rate limiting
    time.sleep(0.5)

print(f"\n=== Done: {success}/{total} succeeded, {len(errors)} errors ===")
for n, err in errors:
    print(f"  [{n}] {err}")
