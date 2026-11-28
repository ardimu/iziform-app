import re,io
for p in ['app.js','index.html','style.css']:
    s=io.open(p,'r',encoding='utf-8',errors='replace').read()
    moj=len(re.findall(r'Ã.|â..|�\?|Pak A�|A� IDR|A� USD|\uFFFD',s))
    print(p,'mojibake',moj)
