"""生成所有音频和字幕 - 纯 Python 方式，避免 shell 编码问题"""
import subprocess, sys, time
from pathlib import Path

voice_dir = Path(__file__).resolve().parent
prefix = "实训3_课堂演示"

for i in range(1, 20):
    n = f"{i:02d}"
    txt = voice_dir / f"{prefix}_slide_{n}.txt"
    mp3 = voice_dir / f"{prefix}_slide_{n}.mp3"
    srt = voice_dir / f"{prefix}_slide_{n}.srt"

    if not txt.exists():
        print(f"  [跳过] {txt.name} 不存在")
        continue

    print(f"=== 生成 slide_{n} ===")
    t0 = time.time()
    r = subprocess.run(
        [sys.executable, "-m", "edge_tts",
         "--file", str(txt),
         "--voice", "zh-CN-XiaoxiaoNeural",
         "--rate", "+0%",
         "--write-media", str(mp3),
         "--write-subtitles", str(srt)],
        capture_output=True, text=True
    )
    if r.returncode != 0:
        print(f"  [失败] {r.stderr.strip()[-200:]}")
    else:
        print(f"  [完成] {time.time()-t0:.1f}s")

print("=== 全部完成 ===")
