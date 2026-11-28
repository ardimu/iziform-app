import re,io,glob
for p in ['app.js','index.html','style.css']:
    s=io.open(p,'r',encoding='utf-8',errors='replace').read()
    moj=len(re.findall(r'Ã.|â..|�\?|\uFFFD',s))
    aks=s.count('Aksen UI')
    bah=s.count('Bahasa sistem ID/EN')
    note=s.count('lang.allTiers')
    print(p,'mojibake',moj,'AksenUI',aks,'BahasaSistem',bah,'lang.allTiers',note)
