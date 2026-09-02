from pathlib import Path
import re

root = Path('src')
repair_count = 0
for path in sorted(root.rglob('*.tsx')):
    text = path.read_text(encoding='utf-8')
    imports = [m.start() for m in re.finditer(r"import \* as React", text)]
    if len(imports) > 1:
        # backup
        bak = path.with_suffix(path.suffix + '.bak')
        bak.write_text(text, encoding='utf-8')
        # keep from second import onwards
        new_text = text[imports[1]:].lstrip()
        path.write_text(new_text, encoding='utf-8')
        print(f"Rewrote {path} (kept from 2nd import); backup at {bak}")
        repair_count += 1

print(f"Done. Files repaired: {repair_count}")
