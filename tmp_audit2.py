import io,re
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
# correct I18N.zh extraction
m=re.search(r"const I18N\s*=\s*\{\n  id: \{",s)
id_start=m.start()
en_start=s.index("\n  en: {", id_start)
zh_start=s.index("\n  zh: {\n    'meta.title':", id_start) # I18N zh, not HR_BASE_COPY zh
zh_end=s.index("\n};\n\nfunction t", zh_start)
def keys(block):
    return set(re.findall(r"^\s+'([^']+)'\s*:", block, re.M))
idk=keys(s[id_start:en_start]); enk=keys(s[en_start:zh_start]); zhk=keys(s[zh_start:zh_end])
print(len(idk),len(enk),len(zhk))
print('missing in zh vs id', len(idk-zhk))
print(sorted(idk-zhk)[:40])
