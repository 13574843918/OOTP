#!/usr/bin/env python3
"""批量生成 voice4 音频和字幕"""
import subprocess, sys, os
from pathlib import Path

base = Path(__file__).parent
total = 22
python = sys.executable

for i in range(1, total + 1):
    n = f"{i:02d}"
    txt = base / f"slide_{n}.txt"
    mp3 = base / f"slide_{n}.mp3"
    srt = base / f"slide_{n}.srt"
    
    print(f"[{n}/{total}] ", end="", flush=True)
    
    r = subprocess.run([
        python, "-m", "edge_tts",
        "--voice", "zh-CN-XiaoxiaoNeural",
        "--rate", "+0%",
        "-f", str(txt),
        "--write-media", str(mp3),
        "--write-subtitles", str(srt),
    ], capture_output=True, text=True)
    
    if r.returncode == 0:
        size = os.path.getsize(mp3)
        print(f"OK ({size//1024}KB)")
    else:
        print(f"FAIL: {r.stderr.strip()[-60:]}")
