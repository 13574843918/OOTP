@echo off
chcp 65001 >nul
cd /d "D:\AI项目\面向对象实训\实训平台网站\voice6"

for %%i in (01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17) do (
    echo 正在生成第 %%i 页...
    python -m edge_tts --voice zh-CN-XiaoxiaoNeural --rate +0%% --text-file slide_%%i.txt --write-media slide_%%i.mp3 --write-subtitles slide_%%i.srt
    if errorlevel 1 (
        echo 第 %%i 页失败，3秒后重试...
        timeout /t 3 >nul
        python -m edge_tts --voice zh-CN-XiaoxiaoNeural --rate +0%% --text-file slide_%%i.txt --write-media slide_%%i.mp3 --write-subtitles slide_%%i.srt
    )
    if not errorlevel 1 echo 第 %%i 页完成
)

echo 全部生成完成！
pause
