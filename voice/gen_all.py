import asyncio, edge_tts, os, sys, time

voice_dir = os.path.dirname(__file__)
log_file = os.path.join(voice_dir, 'gen_log.txt')

def log(msg):
    ts = time.strftime('%H:%M:%S')
    line = '[%s] %s' % (ts, str(msg))
    with open(log_file, 'a', encoding='utf-8') as f:
        f.write(line + '\n')
    print(line, flush=True)

async def gen_one(slide_num):
    txt_path = os.path.join(voice_dir, 'slide_%02d.txt' % slide_num)
    mp3_path = os.path.join(voice_dir, 'slide_%02d.mp3' % slide_num)
    srt_path = os.path.join(voice_dir, 'slide_%02d.srt' % slide_num)
    
    with open(txt_path, 'r', encoding='utf-8') as f:
        text = f.read().strip()
    
    log('Slide %02d: %d chars - starting...' % (slide_num, len(text)))
    
    try:
        comm = edge_tts.Communicate(text, voice='zh-CN-XiaoxiaoNeural', rate='+0%')
        submaker = edge_tts.SubMaker()
        with open(mp3_path, 'wb') as f:
            async for chunk in comm.stream():
                if chunk['type'] == 'audio':
                    f.write(chunk['data'])
                elif chunk['type'] == 'WordBoundary':
                    submaker.feed(chunk)
        
        srt_content = submaker.get_srt()
        with open(srt_path, 'w', encoding='utf-8') as f:
            f.write(srt_content)
        
        mp3_sz = os.path.getsize(mp3_path)
        log('Slide %02d OK - MP3:%db SRT:%dchars' % (slide_num, mp3_sz, len(srt_content)))
    except Exception as e:
        log('Slide %02d ERROR: %s' % (slide_num, str(e)))

async def main():
    # Clean log
    if os.path.exists(log_file):
        os.remove(log_file)
    log('=== Starting batch generation for 19 slides ===')
    for i in range(1, 20):
        await gen_one(i)
    log('=== ALL DONE ===')

asyncio.run(main())
