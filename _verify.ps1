$c = Get-Content "help.html" -Raw -Encoding UTF8
$eng = [regex]::Matches($c, "u:'https?://[^']+\.(?:com|org|io)[^']*'")
$remaining = @()
foreach($m in $eng) {
    if ($m.Value -notmatch 'runoob' -and $m.Value -notmatch 'liaoxuefeng') {
        $remaining += $m.Value
    }
}
if ($remaining.Count -gt 0) {
    Write-Host ("FOUND $($remaining.Count) remaining English links:")
    $remaining | ForEach-Object { Write-Host "  $_" }
} else {
    Write-Host "ALL CLEAR! No English links remain."
}

$lines = Get-Content "help.html" -Encoding UTF8
$oddCount = 0
for($i=0; $i -lt $lines.Count; $i++) {
    $sq = [regex]::Matches($lines[$i], "'").Count
    if ($sq % 2 -ne 0) {
        $oddCount++
        if ($oddCount -le 5) { Write-Host ("Odd quotes line $($i+1): $sq quotes - " + $lines[$i].Trim().Substring(0,[Math]::Min(80,$lines[$i].Trim().Length))) }
    }
}
if ($oddCount -eq 0) { Write-Host "All quote pairs balanced!" } else { Write-Host "Total odd-quote lines: $oddCount" }
