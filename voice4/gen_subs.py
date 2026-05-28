#!/usr/bin/env python3
"""解析 voice4/ SRT 文件 → JS 字幕数据"""
import re, json, sys
from pathlib import Path

base = Path(__file__).parent  # voice4/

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

def merge_cues(cues):
    """合并相邻短句为 1-2 行的字幕段"""
    merged = []
    for c in cues:
        if merged:
            last = merged[-1]
            combined = last['lines'] + [c['text']]
            if c['start'] - last['end'] < 0.3 and len(combined) <= 2:
                last['end'] = c['end']
                last['lines'] = combined
                continue
        merged.append({'start': c['start'], 'end': c['end'], 'lines': [c['text']]})
    return merged

# 处理 22 页
total = 22
all_cues = []
for i in range(1, total + 1):
    srt_file = base / f"slide_{i:02d}.srt"
    if not srt_file.exists():
        print(f"  [跳过] slide_{i:02d}.srt 不存在")
        all_cues.append([])
        continue
    text = srt_file.read_text(encoding='utf-8')
    cues = parse_srt(text)
    merged = merge_cues(cues)
    all_cues.append(merged)

# 写入 JS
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
print(f"✅ 生成 {out}")
print(f"共 {total} 页，{total_segments} 个字幕段")
