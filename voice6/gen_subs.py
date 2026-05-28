"""解析 SRT → 生成 slide_subtitles.js（供课堂演示HTML使用）"""
import re, json
from pathlib import Path

base = Path(r"D:\AI项目\面向对象实训\实训平台网站\voice6")
NUM_PAGES = 17

def parse_srt(text):
    """解析 edge-tts 的 JSON-Line SRT 格式"""
    cues = []
    for line in text.strip().split('\n'):
        line = line.strip()
        if not line:
            continue
        try:
            obj = json.loads(line)
            if obj.get('type') != 'SentenceBoundary':
                continue
            offset_tick = obj.get('offset', 0)       # 100ns ticks (Azure Speech API)
            duration_tick = obj.get('duration', 0)   # 100ns ticks
            txt = obj.get('text', '')
            if not txt:
                continue
            # 1 tick = 100ns = 0.1µs → 除以 10_000_000 转成秒
            start = offset_tick / 10_000_000
            duration = duration_tick / 10_000_000
            end = start + duration
            cues.append({'start': round(start, 3), 'end': round(end, 3), 'text': txt})
        except json.JSONDecodeError:
            continue
    return cues

def split_sentences(text):
    """按语句边界拆分文本（句号、问号、感叹号、分号、省略号）"""
    sents = re.split(r'(?<=[。！？；!?;])\s*', text.strip())
    sents = [s.strip() for s in sents if s.strip()]
    if not sents:
        return [text.strip()]
    return sents

def srt_to_cues(idx):
    """将第 idx 页的 SRT 转为字幕段——以语句为单位，每组1-2句"""
    p = base / f"slide_{idx:02d}.srt"
    text = p.read_text(encoding='utf-8')
    cues = parse_srt(text)
    segments = []

    for c in cues:
        duration = c['end'] - c['start']
        if duration <= 0:
            continue

        # 第一步：按句子边界拆分
        sentences = split_sentences(c['text'])

        # 如果无法拆分，尝试按逗号/顿号拆分为短句
        if len(sentences) <= 1:
            alt = re.split(r'(?<=[，、；])\s*', c['text'])
            alt = [a.strip() for a in alt if a.strip() and len(a.strip()) > 4]
            if len(alt) > 1:
                sentences = alt

        n = len(sentences)
        per_sentence = duration / n

        # 第二步：按 1-2 句分组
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
for i in range(NUM_PAGES):
    all_cues.append(srt_to_cues(i+1))

# 写入 JS 文件
out = base / "slide_subtitles.js"
with open(out, 'w', encoding='utf-8') as f:
    f.write("// 实训6 字幕数据（由 edge-tts SRT 自动生成）\n")
    f.write("var slideSubtitles = [\n")
    for i, cues in enumerate(all_cues):
        f.write(f"  [ // page {i+1}\n")
        for c in cues:
            lines_str = ', '.join(json.dumps(l, ensure_ascii=False) for l in c['lines'])
            f.write(f"    {{ start: {c['start']:.3f}, end: {c['end']:.3f}, lines: [{lines_str}] }},\n")
        f.write("  ],\n")
    f.write("];\n")

total_segments = sum(len(c) for c in all_cues)
print(f"OK: {out}")
print(f"共 {total_segments} 个字幕段，覆盖 {NUM_PAGES} 页")

# 打印每页摘要
for i, cues in enumerate(all_cues):
    print(f"  第{i+1:2d}页: {len(cues):3d} 段")
