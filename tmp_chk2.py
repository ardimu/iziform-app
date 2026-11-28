import io,re
s=io.open('app.js','r',encoding='utf-8').read()
m=re.search(r"const I18N\s*=\s*\{",s)
def extract(lang,next_lang=None):
    start=s.index(f"\n  {lang}: {{", m.start())
    if next_lang: end=s.index(f"\n  {next_lang}: {{", start+1)
    else: end=s.index("\n};\n\nfunction t", start)
    return set(re.findall(r"^\s+'([^']+)'\s*:", s[start:end], re.M))
idk,enk,zhk=extract('id','en'),extract('en','zh'),extract('zh')
print(len(idk),len(enk),len(zhk))
print(sorted(idk-zhk))
