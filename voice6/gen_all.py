"""批量生成17页音频和字幕"""
import asyncio, sys
from pathlib import Path

sys.path.insert(0, r"C:\Users\admin\AppData\Local\Packages\PythonSoftwareFoundation.Python.3.13_qbz5n2kfra8p0\LocalCache\local-packages\Python313\site-packages")

import edge_tts

VOICE = "zh-CN-XiaoxiaoNeural"
RATE  = "+0%"
VOICE_DIR = Path(r"D:\AI项目\面向对象实训\实训平台网站\voice6")

async def gen_one(n: int, retries=2):
    txt = VOICE_DIR / f"slide_{n:02d}.txt"
    mp3 = VOICE_DIR / f"slide_{n:02d}.mp3"
    srt = VOICE_DIR / f"slide_{n:02d}.srt"
    text = txt.read_text(encoding="utf-8")
    print(f"  第{n:02d}页: {len(text)}字...")
    for attempt in range(1, retries + 1):
        try:
            communicate = edge_tts.Communicate(text, VOICE, rate=RATE)
            await communicate.save(mp3, srt)
            kb = mp3.stat().st_size // 1024
            print(f"  OK 第{n:02d}页完成 ({kb}KB)")
            return
        except Exception as e:
            if attempt < retries:
                print(f"  第{n:02d}页重试({attempt})...")
                await asyncio.sleep(3)
            else:
                print(f"  第{n:02d}页失败: {e}")

async def main():
    print("=" * 40)
    print("开始批量生成17页音频和字幕")
    print("=" * 40)
    for i in range(1, 18):
        await gen_one(i)
    print("=" * 40)
    print("全部生成完成！")

if __name__ == "__main__":
    asyncio.run(main())
