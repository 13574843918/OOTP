var fso = new ActiveXObject("Scripting.FileSystemObject");
var base = fso.GetAbsolutePathName(".");
var path = base + "\\help.html";
var text = fso.OpenTextFile(path, 1).ReadAll();

// Find the script section
var scriptStart = text.indexOf("<script>");
var scriptEnd = text.indexOf("</script>", scriptStart + 1);

// Extract the JS code (between <script> and </script>)
var jsCode = text.substring(scriptStart + 8, scriptEnd);

var logLine = function(msg) {
    var f = fso.OpenTextFile(base + "\\_jserr.txt", 8, true);
    f.WriteLine(msg);
    f.Close();
};

// Try to evaluate it and catch any error
try {
    eval(jsCode);
    logLine("EVAL OK, D=" + (typeof D) + " length=" + (D ? D.length : 0));
} catch(e) {
    var msg = "ERROR at line " + (e.lineNumber || "?") + ": " + (e.message || "?");
    logLine(msg);
    
    // Try to find the exact failing line by binary search
    var lines = jsCode.split("\n");
    logLine("Total JS lines: " + lines.length);
    
    // Try first half
    try {
        var firstHalf = lines.slice(0, Math.floor(lines.length/2)).join("\n");
        eval(firstHalf);
        logLine("First half: OK");
    } catch(e2) {
        logLine("First half: FAIL at line " + (e2.lineNumber || "?") + ": " + (e2.message || "?"));
    }
    
    // Try second half
    try {
        var secondHalf = lines.slice(Math.floor(lines.length/2)).join("\n");
        eval(secondHalf);
        logLine("Second half: OK");
    } catch(e3) {
        logLine("Second half: FAIL at line " + (e3.lineNumber || "?") + ": " + (e3.message || "?"));
    }
}
