from pathlib import Path
path = Path(r'C:\Users\nomba\OneDrive\Pictures\Grant\Web\New folder\enl user dashboard\src\app\components\LandingPage.tsx')
text = path.read_text(encoding='utf-8')
changes = 0
old = 'className="flex min-h-screen flex-col bg-white lg:flex-row"'
new = 'className="flex min-h-screen flex-col bg-white lg:flex-row overflow-x-hidden"'
if old in text:
    text = text.replace(old, new)
    changes += 1
old = '        <div className="mt-16 hidden gap-6 sm:grid sm:grid-cols-2 lg:gap-8 xl:gap-10 justify-center items-center">'
new = '        <div className="mt-16 hidden gap-6 sm:grid sm:grid-cols-2 lg:gap-8 xl:gap-10 justify-center items-stretch">'
if old in text:
    text = text.replace(old, new)
    changes += 1
old = '            className="group mx-auto w-full max-w-sm lg:max-w-md xl:max-w-lg overflow-hidden rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-3 shadow-2xl shadow-black/20 transition-transform duration-300 transform-gpu hover:-translate-y-2 hover:scale-105 hover:border-[#7d3aaa] hover:bg-[#662E91]/28 hover:shadow-2xl hover:shadow-[#7d3aaa]/30 cursor-pointer text-white"'
new = '            className="group mx-auto w-full max-w-sm lg:max-w-md xl:max-w-lg h-full flex flex-col overflow-hidden rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-3 shadow-2xl shadow-black/20 transition-transform duration-300 transform-gpu hover:-translate-y-2 hover:scale-105 hover:border-[#7d3aaa] hover:bg-[#662E91]/28 hover:shadow-2xl hover:shadow-[#7d3aaa]/30 cursor-pointer text-white"'
if old in text:
    text = text.replace(old, new)
    changes += 1
old = '            className="group mx-auto w-full max-w-sm lg:max-w-md xl:max-w-lg overflow-hidden rounded-[13px] border border-[#662E91]/30 bg-[#662E91]/12 p-3 shadow-2xl shadow-black/20 transition-transform duration-300 transform-gpu hover:-translate-y-2 hover:scale-105 hover:border-[#7d3aaa] hover:bg-[#662E91]/20 hover:shadow-2xl hover:shadow-[#7d3aaa]/30 cursor-pointer text-white"'
new = '            className="group mx-auto w-full max-w-sm lg:max-w-md xl:max-w-lg h-full flex flex-col overflow-hidden rounded-[13px] border border-[#662E91]/30 bg-[#662E91]/12 p-3 shadow-2xl shadow-black/20 transition-transform duration-300 transform-gpu hover:-translate-y-2 hover:scale-105 hover:border-[#7d3aaa] hover:bg-[#662E91]/20 hover:shadow-2xl hover:shadow-[#7d3aaa]/30 cursor-pointer text-white"'
if old in text:
    text = text.replace(old, new)
    changes += 1
if changes == 0:
    print('No changes made')
else:
    path.write_text(text, encoding='utf-8')
    print(f'Applied {changes} replacements')
