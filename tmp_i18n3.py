import io,re
s=io.open('app.js','r',encoding='utf-8').read()
# proper key extraction from nested I18N
m=re.search(r"const I18N\s*=\s*\{",s)
# find each lang block by looking for "  id: {" "  en: {" "  zh: {"
def extract(lang, next_lang=None):
    start=s.index(f"\n  {lang}: {{", m.start())
    if next_lang:
        end=s.index(f"\n  {next_lang}: {{", start+1)
    else:
        # zh ends before "};" after zh block - find "\n};\n\nfunction t"
        end=s.index("\n};\n\nfunction t", start)
    block=s[start:end]
    return set(re.findall(r"^\s+'([^']+)'\s*:", block, re.M))
idk=extract('id','en')
enk=extract('en','zh')
zhk=extract('zh')
print(len(idk),len(enk),len(zhk))
print('zh missing vs id', sorted(idk-zhk)[:30])
print('zh missing vs en', sorted(enk-zhk)[:30])
print('zh extra', sorted(zhk-idk)[:20])
