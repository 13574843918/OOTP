#!/usr/bin/env python3
"""gen_subs.py — 解析 edge-tts 生成的 SRT，输出 JS 字幕数据"""
import re, json
from pathlib import Path

base = Path("D:/AI项目/面向对象实训/实训平台网站/voice7")
PAGE_COUNT = 19

def parse_srt(text):
    """解析 SRT 文本为 cue 列表"""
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

def split_sentences(text):
    """按语句边界拆分文本"""
    sents = re.split(r'(?<=[。！？；!?;])\s*', text.strip())
    sents = [s.strip() for s in sents if s.strip()]
    if not sents:
        return [text.strip()]
    return sents

def srt_to_cues(idx):
    """将第 idx 页的 SRT 转为字幕段——以语句为单位，每组1-2句"""
    p = base / f"slide_{idx:02d}.srt"
    if not p.exists():
        print(f"  [SKIP] slide_{idx:02d}.srt not found")
        return []
    text = p.read_text(encoding='utf-8')
    cues = parse_srt(text)
    segments = []

    for c in cues:
        duration = c['end'] - c['start']
        if duration <= 0:
            continue

        sentences = split_sentences(c['text'])

        if len(sentences) <= 1:
            alt = re.split(r'(?<=[，、；])\s*', c['text'])
            alt = [a.strip() for a in alt if a.strip() and len(a.strip()) > 4]
            if len(alt) > 1:
                sentences = alt

        n = len(sentences)
        per_sentence = duration / n

        i = 0
        while i < n:
            chunk = sentences[i:i+2]
            seg_start = c['start'] + i * per_sentence
            seg_end   = c['start'] + (i + len(chunk)) * per_sentence
            segments.append({
                'start': round(seg_start, 3),
                'end':   round(seg_end, 3),
                'lines': chunk
            })
            i += len(chunk)

    return segments

# 处理所有页
all_cues = []
for i in range(PAGE_COUNT):
    cues = srt_to_cues(i+1)
    all_cues.append(cues)
    print(f"  Page {i+1:02d}: {len(cues)} subtitle segments")

# 写入 JS 文件
out = base / "slide_subtitles.js"
with open(out, 'w', encoding='utf-8') as f:
    f.write("var slideSubtitles = [\n")
    for i, cues in enumerate(all_cues):
        f.write(f"  [ // page {i+1}\n")
        for c in cues:
            lines_str = ', '.join(json.dumps(l, ensure_ascii=False) for l in c['lines'])
            f.write(f"    {{ start: {c['start']:.3f}, end: {c['end']:.3f}, lines: [{lines_str}] }},\n")
        f.write("  ],\n")
    f.write("];\n")

total_segments = sum(len(c) for c in all_cues)
print(f"\nOK: {out}")
print(f"Total: {total_segments} subtitle segments across {PAGE_COUNT} pages")
