
// ============================================================
//  幻灯片数据 — 实训7：文件处理工具
// ============================================================
const slides = [
  // ====== 第1页：封面 ======
  {
    title: '\uD83D\uDCD3 实训7：文件处理工具',
    subtitle: '基于文件IO的日记管理系统',
    meta: '\u23F1 180分钟 | \uD83C\uDF93 Java面向对象编程实训',
    tagline: '\u0022\uD83D\uDCBE 让数据在文件中流动 —— 文件IO从入门到实践\u0022',
    badge: '\uD83D\uDCE6 实训项目7',
    type: 'cover'
  },
  // ====== 第2页：课程目标 ======
  {
    title: '\uD83C\uDFAF 本次课，你将学会',
    items: [
      '\u2705 用 File 类操作文件元数据\u2014\u2014exists/length/lastModified',
      '\u2705 用 Scanner 读取文本文件，逐行解析内容',
      '\u2705 用 PrintWriter 写入文本文件，掌握追加写入模式',
      '\u2705 用 try-catch 处理 FileNotFoundException 和 IOException',
      '\u2705 理解\u0022防御式编程\u0022\u2014\u2014操作前先检查文件是否存在',
      '\u2705 掌握三层架构：UI层 \u2194 业务层 \u2194 IO层分离设计'
    ]
  },
  // ====== 第3页：项目背景 ======
  {
    title: '\uD83D\uDCD6 项目背景',
    text: '\uD83C\uDFEB 2026年\u0022数字化校园\u0022建设在全国高校深入推进，学生日常信息管理逐渐从纸质记录转向电子化管理。但大多数同学仍依赖纸质笔记本或零散的 .txt 文件来记录信息\u2014\u2014没有统一的查看和管理工具，数据散落各处，备份更是无从谈起。',
    text2: '\uD83D\uDCCB 校学生会在调研中发现：\u2460 约 72% 的同学用零散记事本记录课堂笔记和日记；\u2461 超 4 成同学曾因误删或设备故障丢失过重要文件；\u2462 所有受访者都没有定期备份的习惯。',
    text3: '\uD83D\uDCA5 学生会据此发起\u0022校园数字笔记\u0022计划，作为试点项目，你需要开发一套基于 Java 文件 IO 的控制台版个人日记管理系统\u2014\u2014实现日记的撰写、查看、备份和日志记录功能。',
    text4: '\uD83C\uDFAF 你作为校学生会初级Java开发工程师，被分配到\u0022数字笔记\u0022项目组。需要在 180 分钟内，用 File、Scanner、PrintWriter 等 java.io 核心类，完成一个完整的日记管理原型系统，涵盖 6 个核心功能。',
    highlight: '\uD83C\uDF1F 核心产出物：可运行的日记管理系统 + 完整的文件操作轨迹（日志）'
  },
  // ====== 第4页：技术栈一览 ======
  {
    title: '\uD83D\uDEE0 技术栈一览',
    table: {
      headers: ['\u6280\u672F', '\u7528\u9014', '\u672C\u5B9E\u8BAD\u600E\u4E48\u7528'],
      rows: [
        ['File \u7C7B', '\u6587\u4EF6\u5143\u6570\u636E', '\u68C0\u67E5\u6587\u4EF6\u662F\u5426\u5B58\u5728/\u5927\u5C0F/\u6700\u540E\u4FEE\u6539\u65F6\u95F4\uFF0C\u521B\u5EFA\u76EE\u5F55'],
        ['Scanner \u6587\u4EF6\u8BFB\u53D6', '\u8BFB\u53D6\u6587\u4EF6', '\u9010\u884C\u8BFB\u53D6 diary.txt \u548C log.txt \u5185\u5BB9'],
        ['PrintWriter \u5199\u5165', '\u5199\u5165\u6587\u4EF6', '\u5199\u65E5\u8BB0\u3001\u6587\u4EF6\u590D\u5236\u3001\u8FFD\u52A0\u65E5\u5FD7\u5230 log.txt'],
        ['try-catch \u5F02\u5E38', '\u5F02\u5E38\u5904\u7406', '\u5904\u7406 FileNotFoundException \u548C IOException'],
        ['\u8FFD\u52A0\u5199\u5165\u6A21\u5F0F', '\u6587\u4EF6\u8FFD\u52A0', 'FileWriter(file, true) \u8FFD\u52A0\u5199\u65E5\u8BB0\u548C\u65E5\u5FD7'],
        ['try-with-resources', '\u81EA\u52A8\u5173\u95ED', 'try(Scanner;PrintWriter) \u81EA\u52A8\u91CA\u653E\u8D44\u6E90']
      ]
    },
    warn: '\u26A0\uFE0F \u6838\u5FC3\u8003\u70B9\uFF1A\u6587\u4EF6IO\u64CD\u4F5C\u524D\u5148\u68C0\u67E5\u3001\u64CD\u4F5C\u540E\u5173\u95ED\u3001\u5F02\u5E38\u5FC5\u987B\u6355\u83B7'
  },
  // ====== 第5页：知识点\u2460 File类 ======
  {
    title: '\uD83D\uDCD6 \u77E5\u8BC6\u70B9\u2460\uFF1AFile \u7C7B',
    h3: 'File \u5BF9\u8C61\u662F\u8DEF\u5F84\u7684\u62BD\u8C61\u8868\u793A\u2014\u2014\u4E0D\u76F4\u63A5\u8BFB\u5199\u5185\u5BB9\uFF0C\u4F46\u63D0\u4F9B\u5143\u6570\u636E\u64CD\u4F5C',
    text: '\u6838\u5FC3\u65B9\u6CD5\uFF1Aexists() \u2192 ...',
    code: 'File file = new File("diary.txt");\nSystem.out.println("-- check --");',
    warn: '\u26A0\uFE0F \u5148\u8C03\u7528 exists() \u518D\u8C03\u7528 length()',
    highlight: '\u2B50 \u5BB9\u6613\u4E0D\u5BB9\u6613\uFF1A\u5148\u68C0\u67E5\u518D\u64CD\u4F5C'
  }
];
const container = document.getElementById('slides');
let current = 0;
var umlSlideData = {};
function escapeHtml(text) {
  if (!text) return '';
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function buildFeatures(groups, order) {
  if (Array.isArray(groups)) {
    var flat = groups;
    var grouped = {};
    var moduleOrder = [];
    flat.forEach(function(f) {
      var mod = f.module || '\u5176\u4ED6';
      if (!grouped[mod]) { grouped[mod] = []; moduleOrder.push(mod); }
      grouped[mod].push(f);
    });
    groups = grouped;
    order = moduleOrder;
  }
  var html = '<div class="features">';
  order.forEach(function(mod) {
    if (!groups[mod]) return;
    html += '<div class="f-module">';
    html += '<div class="f-module-title">' + escapeHtml(mod) + '</div>';
    groups[mod].forEach(function(f) {
      var cls = ''; var badge = '';
      if (f.priority === 'high') { cls = ' p0'; badge = '<span class="f-badge">P0</span>'; }
      else if (f.priority === 'mid') { cls = ' p1'; badge = '<span class="f-badge">P1</span>'; }
      html += '<div class="f-item' + cls + '">' + badge + '<span class="f-name">' + escapeHtml(f.name) + '</span><span class="f-desc">' + escapeHtml(f.desc) + '</span></div>';
    });
    html += '</div>';
  });
  html += '</div>';
  return html;
}
function buildSteps(stepsArr) {
  if (!stepsArr || !stepsArr.length) return '';
  var stepColors = ['rgba(59,130,246,.25)','rgba(239,68,68,.25)','rgba(251,191,36,.25)','rgba(34,197,94,.25)','rgba(168,85,247,.25)','rgba(20,184,166,.25)'];
  var stepBorder = ['rgba(59,130,246,.4)','rgba(239,68,68,.4)','rgba(251,191,36,.4)','rgba(34,197,94,.4)','rgba(168,85,247,.4)','rgba(20,184,166,.4)'];
  var html = '<div class="steps-flow">';
  stepsArr.forEach(function(s, i) {
    var num = s.num || (i + 1);
    var color = stepColors[i % stepColors.length];
    var border = stepBorder[i % stepBorder.length];
    html += '<div class="step-card" style="border-color:' + border + ';background:' + color + '">'
      + '<div class="step-num">' + escapeHtml(String(num)) + '</div>'
      + '<div class="step-body">'
      + '<div class="step-name">' + escapeHtml(s.name) + '</div>'
      + '<div class="step-desc">' + escapeHtml(s.desc) + '</div>'
      + '<div class="step-time">\u23F1 ' + escapeHtml(s.time) + '</div>'
      + '</div>'
      + '</div>';
  });
  html += '</div>';
  return html;
}
function buildCode(codeText) {
  if (!codeText) return '';
  if (Array.isArray(codeText)) codeText = codeText.join('\n');
  function hl(text) {
    var tokens = []; var i = 0;
    while (i < text.length) {
      if (text.substr(i, 2) === '//') { tokens.push({t:'cm', v:text.substr(i)}); break; }
      if (text[i] === '"') { var end = i + 1; while (end < text.length && text[end] !== '"') { if (text[end] === '\\') end++; end++; } if (end < text.length) end++; tokens.push({t:'str', v:text.substr(i, end-i)}); i = end; continue; }
      if (/[0-9]/.test(text[i]) && (i===0 || /[^a-zA-Z_]/.test(text[i-1]))) { var end = i; while (end < text.length && /[0-9.]/.test(text[end])) end++; tokens.push({t:'num', v:text.substr(i, end-i)}); i = end; continue; }
      if (/[a-zA-Z_]/.test(text[i])) { var end = i; while (end < text.length && /[a-zA-Z0-9_]/.test(text[end])) end++; var w = text.substr(i, end-i); var isFun = end < text.length && text[end] === '('; var kw={abstract:1,assert:1,boolean:1,break:1,byte:1,case:1,catch:1,char:1,class:1,continue:1,default:1,do:1,double:1,else:1,enum:1,extends:1,final:1,finally:1,float:1,for:1,if:1,implements:1,import:1,instanceof:1,int:1,interface:1,long:1,native:1,new:1,package:1,private:1,protected:1,public:1,return:1,short:1,static:1,strictfp:1,super:1,switch:1,synchronized:1,this:1,throw:1,throws:1,transient:1,try:1,void:1,volatile:1,while:1,true:1,false:1,null:1,var:1,record:1,sealed:1,permits:1,yield:1}; var tp={String:1,Object:1,System:1,Scanner:1,List:1,ArrayList:1,Map:1,HashMap:1,Set:1,HashSet:1,Integer:1,Double:1,Boolean:1,Long:1,Float:1,Character:1,Byte:1,Short:1,Math:1,Arrays:1,Collections:1,Iterator:1,Comparable:1,File:1,PrintWriter:1,FileWriter:1,SimpleDateFormat:1,Date:1,DiaryManager:1,FileDemo:1,IOException:1,FileNotFoundException:1}; if(kw[w]) { tokens.push({t:'kw', v:w}); } else if(isFun) { tokens.push({t:'fn', v:w}); } else if(tp[w]) { tokens.push({t:'tp', v:w}); } else { tokens.push({t:'', v:w}); } i=end; continue; }
      if (i+1 < text.length) { var op2 = text.substr(i, 2); if (/^(==|!=|<=|>=|&&|\|\||->|::|\+\+|--|\+=|-=|\*=|\/=|\%=|&=|\|=|\^=|<<|>>)$/.test(op2)) { tokens.push({t:'op', v:op2}); i+=2; continue; } }
      if (/^[+\-*\/%=!<>&|^~?:;,.(){}[\]@#$`]/.test(text[i])) { tokens.push({t:'op', v:text[i]}); i++; continue; }
      tokens.push({t:'', v:text[i]}); i++;
    }
    var out = ''; for (var t = 0; t < tokens.length; t++) { if (tokens[t].t) out += '<span data-hl="' + tokens[t].t + '">' + escapeHtml(tokens[t].v) + '</span>'; else out += escapeHtml(tokens[t].v); } return out;
  }
  var lines = codeText.split('\n');
  var h = '<div data-hl="code-block">';
  for (var i = 0; i < lines.length; i++) { h += '<div data-hl="cl"><span data-hl="ln">' + (i+1) + '</span><span data-hl="lc">' + hl(lines[i]) + '</span></div>'; }
  h += '</div>'; return h;
}
function buildTree(data) { if (!data) return ''; function r(n,d) { if (!d) d=0; var h='<div class="tree-node tree-node-lvl-'+d+'">'+escapeHtml(n.name); if (n.desc) h+='<span class="tree-desc">'+escapeHtml(n.desc)+'</span>'; if (n.children && n.children.length) { h+='<div class="tree-children">'; n.children.forEach(function(c){h+=r(c,d+1)}); h+='</div>'; } h+='</div>'; return h; } return '<div class="tree-diagram">'+r(data)+'</div>'; }
function buildUML(data) { if (!data || !data.classes) return ''; var h='<div class="uml-diagram">'; data.classes.forEach(function(cls){ var tc=cls.type?' '+escapeHtml(cls.type):''; h+='<div class="uml-class'+tc+'" data-class="'+escapeHtml(cls.name)+'">'; h+='<div class="uml-class-name">'+escapeHtml(cls.name)+'</div>'; if(cls.stereotype)h+='<div class="uml-stereotype">'+escapeHtml(cls.stereotype)+'</div>'; if (cls.fields && cls.fields.length) { h+='<div class="uml-section">'; cls.fields.forEach(function(f){ h+='<div class="uml-field">'+escapeHtml(f.sig); if(f.note)h+=' <span class="uml-note">// '+escapeHtml(f.note)+'</span>'; h+='</div>'; }); h+='</div>'; } if (cls.methods && cls.methods.length) { h+='<div class="uml-section">'; cls.methods.forEach(function(m){ h+='<div class="uml-method">'+escapeHtml(m.sig); if(m.note)h+=' <span class="uml-note">// '+escapeHtml(m.note)+'</span>'; h+='</div>'; }); h+='</div>'; } h+='</div>'; }); h+='</div>'; return h; }
function drawUMLArrows(slideIdx) {
  var data = umlSlideData[slideIdx];
  if (!data || !data.calls || !data.classes) return;
  var slide = document.getElementById('slide-' + slideIdx);
  if (!slide) return;
  var diagram = slide.querySelector('.uml-diagram');
  if (!diagram) return;
  requestAnimationFrame(function() {
    var oldSvg = diagram.querySelector('.uml-lines');
    if (oldSvg) oldSvg.remove();
    function methodName(sig) {
      var m = sig.replace(/^[+-]\s*/, '').replace(/\s+\w+$/, '');
      m = m.replace(/\(.*\)/, '');
      return m.trim();
    }
    var methodOwner = {};
    data.classes.forEach(function(cls) {
      if (!cls.methods) return;
      cls.methods.forEach(function(m) { methodOwner[methodName(m.sig)] = cls.name; });
    });
    data.classes.forEach(function(cls) { methodOwner[cls.name] = cls.name; });
    var pairs = []; var pairKey = {};
    data.calls.forEach(function(r) {
      var fromName = r.from.replace(/\(\)/, '').trim();
      var toName = r.to.replace(/\(\)/, '').trim();
      var fromCls = methodOwner[fromName];
      var toCls = methodOwner[toName];
      if (!fromCls || !toCls || fromCls === toCls) return;
      if (toCls === 'Scanner' || toCls === 'PrintWriter' || toCls === 'File') return;
      var key = fromCls + '->' + toCls;
      if (!pairKey[key]) { pairKey[key] = { from: fromCls, to: toCls, calls: [] }; pairs.push(pairKey[key]); }
      pairKey[key].calls.push(r);
    });
    if (!pairs.length) return;
    var dRect = diagram.getBoundingClientRect();
    var dw = dRect.width, dh = dRect.height;
    if (dw < 10 || dh < 10) return;
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'uml-lines');
    svg.setAttribute('viewBox', '0 0 ' + dw + ' ' + dh);
    svg.setAttribute('width', dw);
    svg.setAttribute('height', dh);
    diagram.appendChild(svg);
    var defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    svg.appendChild(defs);
    var marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
    marker.setAttribute('id', 'arr-' + slideIdx);
    marker.setAttribute('markerWidth', '14');
    marker.setAttribute('markerHeight', '10');
    marker.setAttribute('refX', '13');
    marker.setAttribute('refY', '5');
    marker.setAttribute('orient', 'auto');
    var mp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    mp.setAttribute('d', 'M0,0 L14,5 L0,10 Z');
    mp.setAttribute('fill', 'rgba(167,139,250,0.5)');
    mp.setAttribute('stroke', 'rgba(167,139,250,0.7)');
    mp.setAttribute('stroke-width', '1.2');
    marker.appendChild(mp);
    defs.appendChild(marker);
    pairs.forEach(function(p) {
      var fromEl = diagram.querySelector('[data-class="' + p.from + '"]');
      var toEl = diagram.querySelector('[data-class="' + p.to + '"]');
      if (!fromEl || !toEl) return;
      var fRect = fromEl.getBoundingClientRect();
      var tRect = toEl.getBoundingClientRect();
      var fx = fRect.left - dRect.left, fy = fRect.top - dRect.top;
      var tx = tRect.left - dRect.left, ty = tRect.top - dRect.top;
      var fw = fRect.width, fh = fRect.height;
      var tw = tRect.width, th = tRect.height;
      var startX, startY, endX, endY;
      if (fx + fw <= tx) { startX = fx + fw; startY = fy + fh / 2; endX = tx; endY = ty + th / 2; }
      else if (tx + tw <= fx) { startX = fx; startY = fy + fh / 2; endX = tx + tw; endY = ty + th / 2; }
      else { startX = fx + fw / 2; startY = fy + fh; endX = tx + tw / 2; endY = ty; }
      var labelText = '';
      p.calls.forEach(function(c, ci) { if (ci > 0) labelText += ' / '; labelText += c.desc || c.from; });
      var dx = endX - startX; var dy = endY - startY;
      var cp = Math.min(60, Math.abs(dx) * 0.4);
      var cp1x = startX + cp; var cp1y = startY;
      var cp2x = endX - cp; var cp2y = endY;
      var archOffset = 0;
      if (dx > 200) { archOffset = -Math.min(24, Math.abs(dy) * 0.5 + 8); }
      cp1y = startY + archOffset; cp2y = endY + archOffset;
      var d = 'M' + startX + ',' + startY + ' C' + cp1x + ',' + cp1y + ' ' + cp2x + ',' + cp2y + ' ' + endX + ',' + endY;
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('stroke', 'rgba(167,139,250,0.55)');
      path.setAttribute('stroke-width', '2');
      path.setAttribute('stroke-dasharray', '6,5');
      path.setAttribute('fill', 'none');
      path.setAttribute('marker-end', 'url(#arr-' + slideIdx + ')');
      svg.appendChild(path);
      var midX = (startX + endX) / 2; var midY = (startY + endY) / 2 - 12 + archOffset;
      var text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', midX); text.setAttribute('y', midY);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('class', 'uml-line-label');
      var tn = document.createTextNode(labelText);
      text.appendChild(tn); svg.appendChild(text);
    });
  });
}
var _arrowTimer = null;
function buildTable(t) { if (!t) return ''; var h='<table><tr>'; t.headers.forEach(function(x) { h+='<th>'+escapeHtml(x)+'</th>'; }); h+='</tr>'; t.rows.forEach(function(r) { h+='<tr>'; r.forEach(function(c) { h+='<td>'+escapeHtml(c)+'</td>'; }); h+='</tr>'; }); return h+'</table>'; }
function loadSlideAudio() {}
function buildSlideHtml(idx) {
  var s = slides[idx];
  var particles = '<div class="particles">';
  for (var i = 1; i <= 8; i++) particles += '<div class="p"></div>';
  particles += '</div>';
  var body = '';
  if (s.type === 'cover') {
    body = '<div class="cover-badge">' + escapeHtml(s.badge) + '</div>'
      + '<div class="slide-title">' + escapeHtml(s.title) + '</div>'
      + '<div class="slide-sub">' + escapeHtml(s.subtitle) + '</div>'
      + '<div class="slide-meta">' + escapeHtml(s.meta) + '</div>'
      + '<div class="slide-tagline">' + escapeHtml(s.tagline) + '</div>';
    return '<div class="slide slide-cover" id="slide-' + idx + '">' + particles
      + '<div class="progress-bar" style="width:' + ((idx+1)/slides.length*100).toFixed(1) + '%"></div>'
      + '<div class="slide-body">' + body + '</div>'
      + '<div class="slide-footer"><span class="page-indicator">' + (idx+1) + ' / ' + slides.length + '</span>'
      + '<div class="footer-nav"><button class="nav-btn" data-action="prev"' + (idx===0?' disabled':'') + '>\u25C0 \u4E0A\u4E00\u9875</button>'
      + '<button class="nav-btn" data-action="next"' + (idx===slides.length-1?' disabled':'') + '>\u4E0B\u4E00\u9875 \u25B6</button></div></div></div>';
  }
  if (s.items) { body += '<ul>'; s.items.forEach(function(item) { body += '<li>' + escapeHtml(item) + '</li>'; }); body += '</ul>'; }
  if (s.text) body += '<p>' + escapeHtml(s.text).replace(/\\n/g, '<br>') + '</p>';
  if (s.text2) body += '<p>' + escapeHtml(s.text2).replace(/\\n/g, '<br>') + '</p>';
  if (s.text3) body += '<p>' + escapeHtml(s.text3).replace(/\\n/g, '<br>') + '</p>';
  if (s.text4) body += '<p>' + escapeHtml(s.text4).replace(/\\n/g, '<br>') + '</p>';
  if (s.h3) body += '<h3>' + escapeHtml(s.h3) + '</h3>';
  if (s.code) body += buildCode(s.code);
  if (s.code2) body += buildCode(s.code2);
  if (s.steps) body += buildSteps(s.steps);
  if (s.warn) body += '<div class="warn-box">' + escapeHtml(s.warn) + '</div>';
  if (s.highlight) body += '<div class="highlight-box">' + escapeHtml(s.highlight) + '</div>';
  if (s.tip) body += '<div class="tip-box">' + escapeHtml(s.tip) + '</div>';
  if (s.desc) body += '<div class="desc-box">' + escapeHtml(s.desc) + '</div>';
  if (s.diagram === 'tree' && s.treeData) {
    body = (s.features ? buildFeatures(s.features) : '') + buildTree(s.treeData);
  } else if (s.features) { body += buildFeatures(s.features); }
  if (s.diagram === 'uml' && s.umlData) { body += buildUML(s.umlData); umlSlideData[idx] = s.umlData; }
  return '<div class="slide" id="slide-' + idx + '">' + particles
    + '<div class="progress-bar" style="width:' + ((idx+1)/slides.length*100).toFixed(1) + '%"></div>'
    + '<div class="slide-header"><span class="slide-num">' + (idx+1) + '</span><span class="slide-title">' + escapeHtml(s.title) + '</span><span class="slide-subtitle">' + escapeHtml(s.subtitle||'') + '</span></div>'
    + '<div class="slide-body">' + body + '</div>'
    + '<div class="slide-footer"><span class="page-indicator">' + (idx+1) + ' / ' + slides.length + '</span>'
    + '<div class="footer-nav"><button class="nav-btn" data-action="prev"' + (idx===0?' disabled':'') + '>\u25C0 \u4E0A\u4E00\u9875</button>'
    + '<button class="nav-btn" data-action="next"' + (idx===slides.length-1?' disabled':'') + '>\u4E0B\u4E00\u9875 \u25B6</button></div></div></div>';
}
function renderAllSlides() {
  var html = '';
  for (var i = 0; i < slides.length; i++) html += buildSlideHtml(i);
  container.innerHTML = html;
  var el = document.getElementById('slide-0');
  if (el) el.classList.add('active');
  current = 0;
  setTimeout(function() { drawUMLArrows(0); }, 100);
}
function goTo(idx) {
  if (idx < 0 || idx >= slides.length) return;
  if (idx === current) return;
  if (container.classList.contains('paging')) return;
  var direction = idx > current ? 1 : -1;
  var oldEl = document.getElementById('slide-' + current);
  var newEl = document.getElementById('slide-' + idx);
  if (!oldEl || !newEl) return;
  container.classList.add('paging');
  newEl.classList.add('active');
  newEl.style.transform = 'translateX(' + (direction * 100) + '%)';
  newEl.style.opacity = '0';
  void newEl.offsetHeight;
  oldEl.style.transform = 'translateX(' + (-direction * 100) + '%)';
  oldEl.style.opacity = '0';
  newEl.style.transform = 'translateX(0)';
  newEl.style.opacity = '1';
  setTimeout(function() {
    oldEl.classList.remove('active');
    oldEl.style.transform = ''; oldEl.style.opacity = '';
    newEl.style.transform = ''; newEl.style.opacity = '';
    current = idx;
    container.classList.remove('paging');
    if (_arrowTimer) clearTimeout(_arrowTimer);
    _arrowTimer = setTimeout(function() { drawUMLArrows(idx); _arrowTimer = null; }, 50);
  }, 360);
}
document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); if (current < slides.length - 1) goTo(current + 1); }
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); if (current > 0) goTo(current - 1); }
  else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
  else if (e.key === 'End') { e.preventDefault(); goTo(slides.length - 1); }
});
document.addEventListener('click', function(e) {
  var btn = e.target.closest('.nav-btn');
  if (!btn || btn.disabled) return;
  if (btn.dataset.action === 'prev') goTo(current - 1);
  else if (btn.dataset.action === 'next') goTo(current + 1);
});
renderAllSlides();
window._slidesReady = true;
