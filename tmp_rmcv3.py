import io,sys,re
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
# remove openCandidateCvPicker..handleCvDrop block
pat=r"function openCandidateCvPicker\(\) \{[\s\S]*?function handleCvDrop\(event\) \{[\s\S]*?handleFileInput\('recruit_cv', file\);\n\}\n\n"
m=re.search(pat,s)
if not m:
    print('miss')
else:
    s=s[:m.start()] + s[m.end():]
    io.open(p,'w',encoding='utf-8',newline='\n').write(s)
    print('ok')
