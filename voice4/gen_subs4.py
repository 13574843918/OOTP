import re, json
from pathlib import Path

base = Path("D:/AI项目/面向对象实训/实训平台网站/voice4")

def parse_srt(text):
    if not text.strip():
        return []
    blocks = re.split(r'\n\s*\n', text.strip())
    cues = []
    for block in blocks:
        lines = block.strip().split('\n')
        if len(lines) < 3:
            continue
        m = re.match(r'(\d+:\d+:\d+[.,]\d+)\s*-->\s*(\d+:\d+:\d+[.,]\d+)', lines[1])
        if not m:
            continue
        def to_sec(t):
            t = t.replace(',', '.')
            parts = t.split(':')
            return float(parts[0])*3600 + float(parts[1])*60 + float(parts[2])
        start = round(to_sec(m.group(1)), 3)
        end = round(to_sec(m.group(2)), 3)
        txt = '\n'.join(lines[2:])
        cues.append({'start': start, 'end': end, 'text': txt})
    return cues

def srt_to_cues(idx):
    p = base / f"slide_{idx:02d}.srt"
    if not p.exists():
        print(f"  [跳过] slide_{idx:02d}.srt 不存在")
        return []
    text = p.read_text(encoding='utf-8')
    cues = parse_srt(text)
    merged = []
    for c in cues:
        if merged:
            last = merged[-1]
            combined_lines = last['lines'] + [c['text']]
            if c['start'] - last['end'] < 0.3 and len(combined_lines) <= 2:
                last['end'] = c['end']
                last['lines'] = combined_lines
                continue
        lines = c['text'].split('\n')
        if len(lines) > 2:
            lines = [lines[0], ''.join(lines[1:])]
        merged.append({'start': c['start'], 'end': c['end'], 'lines': lines})
    return merged

# 处理所有页（22页）
total_pages = 22
all_cues = []
for i in range(total_pages):
    all_cues.append(srt_to_cues(i+1))

# 写入 JS 文件
out = base / "slide_subtitles.js"
with open(out, 'w', encoding='utf-8') as f:
    f.write("const slideSubtitles = [\n")
    for i, cues in enumerate(all_cues):
        f.write(f"  [ // page {i+1}\n")
        for c in cues:
            lines_str = ', '.join(json.dumps(l, ensure_ascii=False) for l in c['lines'])
            f.write(f"    {{ start: {c['start']:.3f}, end: {c['end']:.3f}, lines: [{lines_str}] }},\n")
        f.write("  ],\n")
    f.write("];\n")

total_segments = sum(len(c) for c in all_cues)
print(f"✅ {out}")
print(f"共 {total_pages} 页，{total_segments} 个字幕段")
