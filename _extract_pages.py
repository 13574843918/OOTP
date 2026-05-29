import os, sys, json, re
from pathlib import Path

# Get config file path from env, or use default
config_path = os.environ.get('PY_CFG')
if config_path and os.path.exists(config_path):
    cfg = json.load(open(config_path, 'r', encoding='utf-8-sig'))
    md_path = cfg['md']
    out_dir = cfg['out']
else:
    print("FATAL: PY_CFG not set or config file not found", file=sys.stderr)
    sys.exit(1)

log_path = os.path.join(out_dir, '..', '_extract_py.log')
log = open(log_path, 'w', encoding='utf-8')

def w(s):
    log.write(str(s) + '\n')
    log.flush()

w("=== START ===")

p = Path(md_path)
w(f"md exists: {p.exists()}")
if not p.exists():
    w("ERROR: file not found")
    log.close()
    sys.exit(1)

text = p.read_text(encoding='utf-8')
w(f"Read {len(text)} chars")

parts = re.split(r'^## \u7b2c\d+\u9875.*$', text, flags=re.MULTILINE)
w(f"Split into {len(parts)} parts")

out_p = Path(out_dir)
out_p.mkdir(parents=True, exist_ok=True)

count = 0
for i, content in enumerate(parts[1:], start=1):
    lines = []
    for line in content.split('\n'):
        s = line.strip()
        if s in ('', '---'):
            continue
        if s.startswith('> '):
            continue
        lines.append(s)
    
    t = '\n'.join(lines)
    t = re.sub(r'\*\*(.+?)\*\*', r'\1', t)
    
    out_f = out_p / f"slide_{i:02d}.txt"
    out_f.write_text(t, encoding='utf-8')
    w(f"  Page {i:02d}: {len(t)} chars -> {out_f.name}")
    count += 1

w(f"Done! {count} pages")
log.close()
print(f"DONE: {count} pages")
