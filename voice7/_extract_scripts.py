import re, pathlib

# Read the JS file and extract slideScripts content
with open('D:/AI项目/面向对象实训/实训平台网站/实训7_课堂演示.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Find slideScripts array - match from 'var slideScripts = [' to '];\n\n// ==='
m = re.search(r'var slideScripts\s*=\s*\[(.*?)\];\s*\n// ==', content, re.DOTALL)
if m:
    scripts_text = m.group(1)
    # Find all single-quoted strings
    strings = re.findall(r"'(?:[^'\\]|\\.)*'", scripts_text)
    print(f'Found {len(strings)} scripts')
    out_dir = pathlib.Path('D:/AI项目/面向对象实训/实训平台网站/voice7')
    out_dir.mkdir(exist_ok=True)
    for i, s in enumerate(strings):
        # Unescape the string
        txt = s[1:-1].replace("\\n", "\n").replace("\\'", "'").replace('\\"', '"').replace('\\\\', '\\')
        fname = f'slide_{i+1:02d}.txt'
        (out_dir / fname).write_text(txt, encoding='utf-8')
        print(f'  Written {fname} ({len(txt)} chars)')
    print('All txt files created successfully.')
else:
    print('Could not find slideScripts')
    # Debug: show the area around where it should be
    idx = content.find('slideScripts')
    if idx >= 0:
        print(f'Found slideScripts at index {idx}')
        print(content[idx:idx+200])
