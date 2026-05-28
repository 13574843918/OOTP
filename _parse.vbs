' Parse JS file using IE HTML engine
Dim fso, file, text, script, html
Set fso = CreateObject("Scripting.FileSystemObject")
Set file = fso.OpenTextFile("D:\AI项目\面向对象实训\实训平台网站\实训7_课堂演示.js", 1, False, -1)
text = file.ReadAll
file.Close

Set html = CreateObject("htmlfile")
html.write "<script>"
html.parentWindow.execScript "var parseResult = null;"

On Error Resume Next
html.parentWindow.execScript text
If Err.Number <> 0 Then
  WScript.Echo "ERR:" & Err.Number & ":" & Err.Description
  WScript.Echo "Source:" & Err.Source
Else
  WScript.Echo "OK: No syntax errors"
End If
On Error GoTo 0
