import re

with open('逐字稿.txt', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Find all page separator indices
page_starts = []
for i, line in enumerate(lines):
    if re.match(r'^={5,}\s*$', line.strip()):
        # Check if next line contains page number
        if i + 1 < len(lines) and re.search(r'第\d+页', lines[i + 1]):
            page_starts.append(i)

print(f'找到 {len(page_starts)} 个页分隔符')

# Also find the end of the file
pages_raw = []
for idx, start in enumerate(page_starts):
    end = page_starts[idx + 1] if idx + 1 < len(page_starts) else len(lines)
    # Content starts after the ===== line and the page title line
    content_start = start + 2  # skip ===== line and page title
    if content_start < end:
        content_lines = lines[content_start:end]
        # Remove trailing ===== lines if any
        while content_lines and re.match(r'^={2,}', content_lines[-1].strip()):
            content_lines = content_lines[:-1]
        pages_raw.append(content_lines)

# Extract just the spoken content - skip lines that are page titles or separators
def extract_spoken_text(content_lines):
    result = []
    for line in content_lines:
        stripped = line.strip()
        # Skip separator lines
        if re.match(r'^={2,}\s*$', stripped):
            continue
        # Skip page title lines like "第X页（标题）"
        if re.match(r'^第\d+页', stripped):
            continue
        result.append(stripped)
    # Join, preserving paragraph breaks
    text = '\n'.join(result)
    # Collapse 3+ newlines to 2 (paragraph break)
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()

for i, page_lines in enumerate(pages_raw, 1):
    text = extract_spoken_text(page_lines)
    filename = f'slide_{i:02d}.txt'
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(text)
    word_count = len(text)
    print(f'第{i:02d}页: {filename} -> {word_count}字')
    # Show first 50 chars for verification
    preview = text[:60].replace('\n', ' ')
    print(f'  开头: {preview}...')
