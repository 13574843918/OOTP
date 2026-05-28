"""
gen_subs.py - 解析 SRT 字幕文件，生成 slide_subtitles.js
按语句为单位拆分，每组 1-2 句
"""
import re, json, os, sys

voice_dir = os.path.dirname(__file__)
out_js = os.path.join(voice_dir, 'slide_subtitles.js')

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

def srt_to_cues(slide_num):
    """将第 slide_num 页的 SRT 转为字幕段"""
    p = os.path.join(voice_dir, 'slide_%02d.srt' % slide_num)
    with open(p, 'r', encoding='utf-8') as f:
        text = f.read()
    cues = parse_srt(text)
    segments = []
    for c in cues:
        duration = c['end'] - c['start']
        if duration <= 0:
            continue
        # 按句子边界拆分
        sentences = split_sentences(c['text'])
        # 如果无法拆分成多个句子，尝试按逗号/顿号拆分
        if len(sentences) <= 1:
            alt = re.split(r'(?<=[，、；])\s*', c['text'])
            alt = [a.strip() for a in alt if a.strip() and len(a.strip()) > 4]
            if len(alt) > 1:
                sentences = alt
        n = len(sentences)
        per_sentence = duration / n
        i = 0
        while i < n:
            chunk = sentences[i:i+2]  # 每组最多2句
            seg_start = c['start'] + i * per_sentence
            seg_end = c['start'] + (i + len(chunk)) * per_sentence
            segments.append({
                'start': round(seg_start, 3),
                'end': round(seg_end, 3),
                'lines': chunk
            })
            i += len(chunk)
    return segments

# 处理所有页 (19 slides)
all_cues = []
for i in range(1, 20):
    cues = srt_to_cues(i)
    all_cues.append(cues)
    print('Page %02d: %d subtitle segments' % (i, len(cues)))

# 写入 JS 文件
with open(out_js, 'w', encoding='utf-8') as f:
    f.write('const slideSubtitles = [\n')
    for i, cues in enumerate(all_cues):
        f.write('  [ // page %d\n' % (i+1))
        for c in cues:
            lines_str = ', '.join(json.dumps(l, ensure_ascii=False) for l in c['lines'])
            f.write('    { start: %.3f, end: %.3f, lines: [%s] },\n' % (c['start'], c['end'], lines_str))
        f.write('  ],\n')
    f.write('];\n')

print('\nOK: %s' % out_js)
print('Total: %d subtitle segments across 19 pages' % sum(len(c) for c in all_cues))
