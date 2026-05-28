@echo off
chcp 65001 >nul
set VOICE_DIR=D:\AI项目\面向对象实训\实训平台网站\voice
echo Generating 19 slides with edge-tts...
echo.

for /l %%i in (1,1,19) do (
    set N=0%%i
    set N=%%i
    if %%i LSS 10 (set "FN=0%%i") else (set "FN=%%i")
    setlocal enabledelayedexpansion
    set "FN=%%i"
    if %%i LSS 10 set "FN=0%%i"
    echo [%%i] Generating slide %%i...
    python -m edge_tts --voice zh-CN-XiaoxiaoNeural --rate=+0% --text-file "%VOICE_DIR%\slide_!FN!.txt" --write-media "%VOICE_DIR%\slide_!FN!.mp3" --write-subtitles "%VOICE_DIR%\slide_!FN!.srt"
    echo [%%i] Done.
    endlocal
)

echo.
echo All done!
pause
