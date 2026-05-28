import subprocess, os, time, sys

voice_dir = r'D:\AI项目\面向对象实训\实训平台网站\voice'
log_file = os.path.join(voice_dir, 'gen_log.txt')

def log(msg):
    ts = time.strftime('%H:%M:%S')
    line = '[%s] %s' % (ts, str(msg))
    print(line, flush=True)
    with open(log_file, 'a', encoding='utf-8') as f:
        f.write(line + '\n')

# Clean log
if os.path.exists(log_file):
    os.remove(log_file)

log('=== Starting batch generation via CLI ===')

for i in range(1, 20):
    n = '%02d' % i
    txt = os.path.join(voice_dir, 'slide_%s.txt' % n)
    mp3 = os.path.join(voice_dir, 'slide_%s.mp3' % n)
    srt = os.path.join(voice_dir, 'slide_%s.srt' % n)
    
    # Read text content
    with open(txt, 'r', encoding='utf-8') as f:
        text = f.read().strip()
    
    if not text:
        log('[%s] SKIP: empty text' % n)
        continue
    
    log('[%s] %d chars - starting...' % (n, len(text)))
    
    cmd = [
        'python', '-m', 'edge_tts',
        '--voice', 'zh-CN-XiaoxiaoNeural',
        '--rate', '+0%',
        '--text', text,
        '--write-media', mp3,
        '--write-subtitles', srt
    ]
    
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
        if result.returncode == 0:
            mp3_sz = os.path.getsize(mp3)
            srt_sz = os.path.getsize(srt)
            log('[%s] OK - MP3:%db SRT:%db' % (n, mp3_sz, srt_sz))
        else:
            log('[%s] ERROR: %s' % (n, result.stderr[:200]))
    except Exception as e:
        log('[%s] EXCEPTION: %s' % (n, str(e)[:200]))

log('=== ALL DONE ===')
sys.stdout.write('=== ALL DONE ===\n')
