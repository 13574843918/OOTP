$c = Get-Content "help.html" -Raw -Encoding UTF8
$pattern = "u:'https?://[^']+'"
$matches = [regex]::Matches($c, $pattern)
$urls = @{}
foreach($m in $matches) {
    $url = $m.Value
    if ($url -notmatch 'runoob' -and $url -notmatch 'liaoxuefeng') {
        if ($urls.ContainsKey($url)) {
            $urls[$url]++
        } else {
            $urls[$url] = 1
        }
    }
}
foreach($u in ($urls.Keys | Sort-Object)) {
    Write-Host ($u + " (x" + $urls[$u] + ")")
}
