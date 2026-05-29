import subprocess
import os
import time

total = 19
for i in range(1, total + 1):
    n = "{:02d}".format(i)
    txt = "slide_{}.txt".format(n)
    mp3 = "slide_{}.mp3".format(n)
    srt = "slide_{}.srt".format(n)
    
    if os.path.exists(mp3) and os.path.getsize(mp3) > 10000:
        print("[{}/{}] 跳过".format(n, total))
        continue
    
    print("[{}/{}] 第{}页...".format(n, total, i), end=" ", flush=True)
    
    for attempt in range(2):
        r = subprocess.run(
            ["python", "-m", "edge_tts", "--voice", "zh-CN-XiaoxiaoNeural",
             "--rate", "+0%", "--file", txt,
             "--write-media", mp3, "--write-subtitles", srt],
            capture_output=True, text=True, timeout=180)
        if r.returncode == 0:
            sz = os.path.getsize(mp3) // 1024
            print("OK ({}KB)".format(sz))
            break
        else:
            print("FAIL(尝试{}): {}".format(attempt+1, r.stderr[:80]))
            time.sleep(3)
    else:
        print("  ---- 第{}页失败".format(i))
    time.sleep(0.5)

print("\n全部完成!")
