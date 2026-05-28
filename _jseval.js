var fso = new ActiveXObject("Scripting.FileSystemObject");
var base = fso.GetAbsolutePathName(".");
var path = base + "\\help.html";

// Read and replace const with var
var text = fso.OpenTextFile(path, 1).ReadAll();
text = text.replace(/\/\/ ====== .+? ======/g, ""); // remove comments
text = text.replace(/const /g, "var ");
text = text.replace(/let /g, "var ");

// Extract JS between script tags
var s = text.indexOf("var D = [");
var e = text.indexOf(");\r\n\r\n// ======"); // end of D.push
if (e < 0) e = text.indexOf(");\n\n// ======");
var jsData = text.substring(s, e + 2); // include the );

var logFile = fso.CreateTextFile(base + "\\_jseval_log.txt", true);

try {
    eval(jsData);
    logFile.WriteLine("DATA EVAL OK: D.length=" + D.length);
    
    // Also generate JSON
    var json = "[\n";
    for (var i = 0; i < D.length; i++) {
        if (i > 0) json += ",\n";
        json += JSON.stringify(D[i]);
    }
    json += "\n]";
    var jsonFile = fso.CreateTextFile(base + "\\_data.json", true);
    jsonFile.Write(json);
    jsonFile.Close();
    logFile.WriteLine("JSON written: " + json.length + " chars");
} catch (e) {
    logFile.WriteLine("DATA EVAL FAIL: " + (e.message || "?"));
    logFile.WriteLine("Code snippet around error: ...");
    // Try line by line around error
    var lines = jsData.split("\n");
    for (var i = 0; i < lines.length; i++) {
        if (i < 5 || i > lines.length - 5) continue;
        try {
            eval(lines[i]);
        } catch (e2) {
            logFile.WriteLine("Line " + (i+1) + ": " + e2.message);
            logFile.WriteLine("Content: " + lines[i].substring(0, 200));
            if (i > 10) break; // limit output
        }
    }
}
logFile.Close();
