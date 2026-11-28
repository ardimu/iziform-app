import io,re
s=io.open('app.js','r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {"); zh_end=s.index("\n};\n\nfunction t", zh_start)
zh=s[zh_start:zh_end]
# also check for Indonesian strings leaked in zh: look for common ID words
for pat in [r"'Kembali",r"'Pilih",r"'Simpan",r"'Lanjut",r"'Portal HR",r"Indonesia \(ID\)'",r"Tersedia di Pro/Business'"]:
    m=re.search(pat,zh)
    if m: print('LEAK',pat,zh[max(0,m.start()-20):m.start()+80])
# check missing keys
m=re.search(r"const I18N\s*=\s*\{",s)
def extract(lang,next_lang=None):
    start=s.index(f"\n  {lang}: {{", m.start())
    if next_lang: end=s.index(f"\n  {next_lang}: {{", start+1)
    else: end=s.index("\n};\n\nfunction t", start)
    return set(re.findall(r"^\s+'([^']+)'\s*:", s[start:end], re.M))
idk,enk,zhk=extract('id','en'),extract('en','zh'),extract('zh')
print('missing',sorted(idk-zhk))
