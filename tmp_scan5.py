import re,io
for p in ['app.js','index.html','style.css']:
    s=io.open(p,'r',encoding='utf-8',errors='replace').read()
    moj=len(re.findall(r'Ã.|â[\x80-\xBF]{1,3}|�\?|\uFFFD',s))
    print(p,moj)
