from pathlib import Path
import re

path = Path('src/app/components/LandingPage.tsx')
text = path.read_text(encoding='utf-8')
lines = text.splitlines()
modified = False
header_re = re.compile(r'<div className="[^"]*flex[^"]*items-center[^"]*justify-between')

tracker_indices = [i for i, line in enumerate(lines) if line.strip() == '{renderProgressTracker()}']
for i in tracker_indices:
    # Find nearest preceding header start
    header_start = None
    for j in range(i - 1, -1, -1):
        if header_re.search(lines[j]):
            header_start = j
            break
    if header_start is None:
        continue
    # Find header close at same indentation level after tracker
    header_indent = len(lines[header_start]) - len(lines[header_start].lstrip())
    close_index = None
    for k in range(i + 1, len(lines)):
        if lines[k].strip() == '</div>' and len(lines[k]) - len(lines[k].lstrip()) == header_indent:
            close_index = k
            break
        # if another header starts before close, skip this tracker
        if header_re.search(lines[k]):
            close_index = None
            break
    if close_index is None:
        continue
    # Only move if tracker is inside header row (i between header_start and close_index)
    if not (header_start < i < close_index):
        continue
    tracker_line = lines.pop(i)
    insertion_index = close_index  # after closing </div>
    # After removing line, closing index shifts down by 1 if tracker before it
    if i < close_index:
        insertion_index -= 1
    lines.insert(insertion_index + 1, ' ' * header_indent + tracker_line.strip())
    modified = True

if modified:
    path.write_text('\n'.join(lines), encoding='utf-8')
    print('modified')
else:
    print('none')
