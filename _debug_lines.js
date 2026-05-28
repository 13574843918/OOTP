var fso = new ActiveXObject("Scripting.FileSystemObject");
var base = fso.GetAbsolutePathName(".");
var text = fso.OpenTextFile(base + "\\help.html", 1).ReadAll();

// Find script start
var sTag = "<script>";
var eTag = "</script>";
var s = text.indexOf(sTag);
var e = text.indexOf(eTag, s + 1);
var jsCode = text.substring(s + sTag.length, e);

// Print first 30 lines
var log = fso.CreateTextFile(base + "\\_first30_lines.txt", true);
var lines = jsCode.split("\n");
for (var i = 0; i < 30 && i < lines.length; i++) {
    log.WriteLine("Line " + i + " [" + lines[i].length + "]: " + lines[i].substring(0, 120));
}
log.Close();
