import io,re
s=io.open('app.js','r',encoding='utf-8').read()
# find I18N object
m=re.search(r"const I18N\s*=\s*\{",s)
print(m.start() if m else 'no')
# count keys by locating '  id: {' style at top level of I18N
# rough: find '  zh: {' after I18N
i=s.find('const I18N')
# get chunk
chunk=s[i:i+2000]
print(chunk[:500])
