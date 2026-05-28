var fso = new ActiveXObject("Scripting.FileSystemObject");
var base = fso.GetAbsolutePathName(".");
var text = fso.OpenTextFile(base + "\\help.html", 1).ReadAll();

// Find script start/end
var sTag = "<script>";
var eTag = "</script>";
var s = text.indexOf(sTag);
var e = text.indexOf(eTag, s + 1);
var jsCode = text.substring(s + sTag.length, e);

// Replace const/let with var for JScript compatibility
jsCode = jsCode.replace(/\bconst\b/g, "var");
jsCode = jsCode.replace(/\blet\b/g, "var");
jsCode = jsCode.replace(/`/g, "'"); // Replace backticks with single quotes

var log = fso.CreateTextFile(base + "\\_eval_log.txt", true);

try {
    eval(jsCode);
    log.WriteLine("EVAL OK: D length = " + D.length);
    
    // Stringify to JSON
    var jsonStr = "[\n";
    for (var i = 0; i < D.length; i++) {
        if (i > 0) jsonStr += ",\n";
        jsonStr += JSON.stringify(D[i], null, 1);
    }
    jsonStr += "\n]";
    
    var out = fso.CreateTextFile(base + "\\_data.json", true);
    out.Write(jsonStr);
    out.Close();
    log.WriteLine("JSON written: " + jsonStr.length + " chars");
    
    // Generate new HTML file
    var pre = text.substring(0, s);
    var post = text.substring(e + eTag.length);
    
    // Create new script section
    var newScript = '<script id="kpData" type="text/plain">\r\n';
    newScript += jsonStr;
    newScript += '\r\n</script>\r\n';
    newScript += '<script>\r\n';
    newScript += 'var D = JSON.parse(document.getElementById("kpData").textContent);\r\n';
    
    // Extract rendering code
    var renderMarker = "// ====== \u6E32\u67D3\u5F15\u64CE ======"; // Unicode for 渲染引擎
    var ri = jsCode.indexOf(renderMarker);
    if (ri < 0) {
        // ASCII fallback
        renderMarker = "// ====== \u00E6\u00B8\u00B2\u00E6\u009F\u0093\u00E5\u00BC\u0095\u00E6\u0093\u008E ======";
        ri = jsCode.indexOf(renderMarker);
    }
    if (ri < 0) {
        // Find by simple pattern
        ri = jsCode.indexOf("renderModule(");
        if (ri > 100) {
            // Go back to find the comment
            while (ri > 0 && jsCode.charAt(ri) !== '/') ri--;
        }
    }
    
    if (ri > 0) {
        // Get the rendering code
        var renderCode = jsCode.substring(ri);
        // Replace const/let with var in render code too (for consistency)
        renderCode = renderCode.replace(/\bconst\b/g, "var");
        renderCode = renderCode.replace(/\blet\b/g, "var");
        newScript += renderCode;
    } else {
        log.WriteLine("WARNING: rendering code not found");
        newScript += 'document.getElementById("modDesc").textContent = "RENDERING CODE NOT FOUND";';
    }
    
    newScript += '\r\n</script>';
    
    var newHtml = pre + newScript + post;
    var outHtml = fso.CreateTextFile(base + "\\_help_v2.html", true);
    outHtml.Write(newHtml);
    outHtml.Close();
    log.WriteLine("New HTML written: " + newHtml.length + " chars");
    
} catch (e) {
    log.WriteLine("EVAL FAILED: " + e.message);
    log.WriteLine("File length: " + text.length);
    
    // Find the error by trying smaller chunks
    var lines = jsCode.split("\n");
    log.WriteLine("JS lines: " + lines.length);
    
    // Try first 50 lines
    try {
        var chunk = lines.slice(0, 50).join("\n");
        eval(chunk);
        log.WriteLine("Lines 0-50: OK");
    } catch (e2) {
        log.WriteLine("Lines 0-50: " + e2.message);
    }
}

log.Close();
