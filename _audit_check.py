import os, sys

html = os.path.join(os.path.dirname(__file__), '实训5_课堂演示.html')
voice_dir = os.path.join(os.path.dirname(__file__), 'voice')

with open(html, 'r', encoding='utf-8') as f:
    content = f.read()

results = []
def check(name, condition):
    results.append((name, condition))

check('1.1 DOCTYPE', '<!DOCTYPE html>' in content)
check('1.2 lang=zh-CN', 'lang="zh-CN"' in content)
check('1.3 charset UTF-8', 'charset="UTF-8"' in content)
check('1.4 viewport', 'viewport' in content)
check('1.5 title', '实训5' in content and '课堂讲解PPT' in content)
check('1.6 slides容器', 'id="slides"' in content)
check('1.7 字幕浮层', 'subtitle-text' in content)
check('1.8 讲解按钮', 'global-audio-btn' in content)
check('1.9 错误诊断', 'window.onerror' in content)
check('1.10 JS入口', 'init()' in content)
check('字幕数据加载', 'slide_subtitles.js' in content)
check('就绪标志', '_slidesReady' in content)
check('渲染主函数', 'buildSlideHtml' in content)
check('键盘翻页', 'ArrowRight' in content and 'keydown' in content)
check('Audio对象', 'new Audio' in content)
check('语速调节', 'currentSpeed' in content)
check('RAF循环', 'requestAnimationFrame' in content)
check('loadSlideAudio', 'loadSlideAudio' in content)
check('togglePlay', 'togglePlay' in content)
check('setSpeed', 'setSpeed' in content)
check('goSlide翻页加载音频', 'loadSlideAudio(idx + 1)' in content)

# Check files
mp3s = [f for f in os.listdir(voice_dir) if f.endswith('.mp3')]
srts = [f for f in os.listdir(voice_dir) if f.endswith('.srt')]
js_exists = os.path.exists(os.path.join(voice_dir, 'slide_subtitles.js'))

check('19 MP3 files', len(mp3s) == 19)
check('19 SRT files', len(srts) == 19)
check('slide_subtitles.js', js_exists)

print('AUDIT RESULTS')
print('='*40)
passed = sum(1 for n,c in results if c)
failed = sum(1 for n,c in results if not c)
for n,c in results:
    print(f'  {"OK" if c else "FAIL"}  {n}')
print('='*40)
print(f'Passed: {passed}/{len(results)}')
print(f'Failed: {failed}/{len(results)}')
