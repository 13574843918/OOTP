# 批量生成17页的音频和字幕
$voiceDir = "D:\AI项目\面向对象实训\实训平台网站\voice6"
Push-Location $voiceDir

1..17 | ForEach-Object {
    $n = $_.ToString("00")
    $txt = "slide_$n.txt"
    $mp3 = "slide_$n.mp3"
    $srt = "slide_$n.srt"
    
    Write-Host "正在生成第 $n 页..." -ForegroundColor Green
    edge-tts --voice zh-CN-XiaoxiaoNeural `
             --rate +0% `
             --text (Get-Content $txt -Raw) `
             --write-media $mp3 `
             --write-subtitles $srt
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  第 $n 页完成" -ForegroundColor Cyan
    } else {
        Write-Host "  第 $n 页失败，重试中..." -ForegroundColor Yellow
        Start-Sleep -Seconds 3
        edge-tts --voice zh-CN-XiaoxiaoNeural `
                 --rate +0% `
                 --text (Get-Content $txt -Raw) `
                 --write-media $mp3 `
                 --write-subtitles $srt
    }
}

Pop-Location
Write-Host "全部生成完成！" -ForegroundColor Green
