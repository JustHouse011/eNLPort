from pathlib import Path

path = Path('src/app/components/LandingPage.tsx')
text = path.read_text(encoding='utf-8')
lines = text.splitlines()
modified = False

for i, line in enumerate(lines):
    if line.strip() == '          {renderProgressTracker()}' and i > 0:
        # Ensure this tracker is currently placed before the absolute overlay inside the wrapper.
        if i + 1 < len(lines) and '            <div className="absolute inset-0' in lines[i + 1]:
            # Find the card wrapper line after this overlay and move the tracker inside it.
            for j in range(i + 2, min(i + 15, len(lines))):
                if lines[j].strip().startswith('<div className="relative rounded'):
                    tracker_line = lines.pop(i)
                    insert_indent = ' ' * (len(lines[j]) - len(lines[j].lstrip()) + 2)
                    lines.insert(j + 1, f'{insert_indent}{tracker_line.strip()}')
                    modified = True
                    break

if modified:
    path.write_text('\n'.join(lines), encoding='utf-8')
    print('modified')
else:
    print('none')
