"""解析所有 SRT 文件，生成 slide_subtitles.js"""
import re
from pathlib import Path

def time_to_sec(t):
    """将 00:00:00.100 格式转为秒数"""
    parts = t.replace(',', '.').split(':')
    return int(parts[0]) * 3600 + int(parts[1]) * 60 + float(parts[2])

def parse_srt(text):
    """将SRT文本解析为[{start, end, text, lines}]列表，start/end为秒数"""
    blocks = re.split(r'\n\s*\n', text.strip())
    result = []
    for block in blocks:
        block_lines = block.strip().split('\n')
        if len(block_lines) < 3:
            continue
        time_match = re.match(r'(\d+:\d+:\d+[.,]\d+)\s*-->\s*(\d+:\d+:\d+[.,]\d+)', block_lines[1])
        if not time_match:
            continue
        start = time_to_sec(time_match.group(1))
        end = time_to_sec(time_match.group(2))
        text = '\n'.join(block_lines[2:])
        lines = block_lines[2:]  # 数组格式，用于 sub.lines
        result.append({'start': start, 'end': end, 'text': text, 'lines': lines})
    return result

voice_dir = Path(__file__).resolve().parent
lines = []
lines.append('// slide_subtitles.js -- 自动生成，请勿手动编辑')
lines.append('// 由 edge-tts 生成的 SRT 文件解析而来')
lines.append('// 共19页，每页包含该页配音的字幕片段')
lines.append('var slideSubtitles = [')

titles = [
    '封面', '课程目标', '项目背景', '技术栈总览', '知识点① ArrayList',
    '知识点② 泛型', '知识点③ 增强for循环', '知识点④ 迭代器',
    '知识点⑤~⑦ 排序+重写+封装', '系统功能结构', '类设计（上）UML类图',
    '类设计（下）职责说明', 'Item类详解', 'ShoppingCart类详解',
    '编码步骤总览', '编码步骤② Item.java', '编码步骤③ ShoppingCart.java',
    '测试要求', '提交要求+进阶挑战'
]

for i in range(1, 20):
    n = f'{i:02d}'
    srt_file = voice_dir / f'slide_{n}.srt'
    title = titles[i-1]

    if not srt_file.exists():
        lines.append(f'  [],  // 第{i}页：{title} [无字幕数据]')
        continue

    srt_text = srt_file.read_text(encoding='utf-8')
    entries = parse_srt(srt_text)

    lines.append(f'  [  // 第{i}页：{title}')
    for e in entries:
        text_escaped = e['text'].replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n')
        lines_escaped = [l.replace('\\', '\\\\').replace("'", "\\'") for l in e['lines']]
        lines_joined = "', '".join(lines_escaped)
        lines.append(f'    {{start:{e["start"]}, end:{e["end"]}, text:\'{text_escaped}\', lines:[\'{lines_joined}\']}},')
    lines.append('  ],')

lines.append('];')
lines.append('')
lines.append('// 按页面索引获取字幕')
lines.append('function getSubtitles(pageIndex) {')
lines.append('  if (pageIndex >= 0 && pageIndex < slideSubtitles.length) {')
lines.append('    return slideSubtitles[pageIndex];')
lines.append('  }')
lines.append('  return [];')
lines.append('}')
lines.append('')
lines.append('// 获取字幕总时长（秒）')
lines.append('function getSubtitleDuration(pageIndex) {')
lines.append('  var subs = getSubtitles(pageIndex);')
lines.append('  if (subs.length === 0) return 0;')
lines.append('  return subs[subs.length - 1].end;')
lines.append('}')

output_path = voice_dir / 'slide_subtitles.js'
output_path.write_text('\n'.join(lines), encoding='utf-8')

# 统计
total_entries = 0
for i in range(1, 20):
    n = f'{i:02d}'
    srt_file = voice_dir / f'slide_{n}.srt'
    if srt_file.exists():
        srt_text = srt_file.read_text(encoding='utf-8')
        entries = parse_srt(srt_text)
        total_entries += len(entries)
        print(f'  第{i:02d}页：{len(entries):3d} 条字幕')

print(f'\n已生成 slide_subtitles.js，共19页，{total_entries} 条字幕片段')
