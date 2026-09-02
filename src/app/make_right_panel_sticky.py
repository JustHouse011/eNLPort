from pathlib import Path

path = Path(r'C:\Users\nomba\OneDrive\Pictures\Grant\Web\New folder\enl user dashboard\src\app\components\LandingPage.tsx')
text = path.read_text(encoding='utf-8')
old_wrapper = 'relative hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden'
new_wrapper = 'relative hidden lg:flex lg:w-1/2 items-start justify-center overflow-visible'
text = text.replace(old_wrapper, new_wrapper)
old_box = 'className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white"'
new_box = 'className="sticky top-24 w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white"'
text = text.replace(old_box, new_box)
path.write_text(text, encoding='utf-8')
print('Updated onboarding right-panel glass boxes')
