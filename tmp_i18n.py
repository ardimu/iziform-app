import io, re, json
p='app.js'
s=io.open(p,'r',encoding='utf-8').read()
# extract I18N keys per lang by rough parsing
def keys(lang):
    # find block I18N.lang = { ... };
    m=re.search(rf"I18N\.{lang}\s*=\s*\{{(.*?)\n\s*\}};", s, re.S)
    if not m: return set()
    block=m.group(1)
    return set(re.findall(r"'([^']+)'\s*:", block))
idk,enk,zhk=keys('id'),keys('en'),keys('zh')
print('id',len(idk),'en',len(enk),'zh',len(zhk))
print('missing in zh vs id', len(idk-zhk))
print('missing in zh vs en', len(enk-zhk))
print('missing in en vs id', len(idk-enk))
for k in sorted((idk|enk)-zhk)[:60]:
    print('MISSING_ZH',k)
