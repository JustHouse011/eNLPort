from pathlib import Path

path = Path("c:/Users/nomba/OneDrive/Pictures/Grant/Web/New folder/enl user dashboard/src/app/components/LandingPage.tsx")
text = path.read_text(encoding="utf-8")
old_new_pairs = [
    (
        'className="w-full max-w-[28rem] rounded-[13px] border border-white/15 bg-white/10 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl"',
        'className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white"',
    ),
    (
        'className="flex items-start gap-4 rounded-[13px] border border-white/10 bg-white/10 p-3 backdrop-blur-sm"',
        'className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white"',
    ),
    (
        'className="mt-8 space-y-4 rounded-[13px] border border-white/10 bg-white/10 p-4 backdrop-blur-sm"',
        'className="mt-8 space-y-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white"',
    ),
]
replacements = 0
for old, new in old_new_pairs:
    count = text.count(old)
    if count:
        text = text.replace(old, new)
        replacements += count
        print(f"Replaced {count} occurrences of: {old[:60]}...")

path.write_text(text, encoding="utf-8")
print(f"Total replacements: {replacements}")
