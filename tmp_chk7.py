import io,re
s=io.open('app.js','r',encoding='utf-8').read()
# check mojibake/corrupted question marks
print('qm',len(re.findall(r'\?{3,}',s)))
print('ufffd',s.count('\ufffd'))
# check zh in sheet lang label
i=s.find('getHrSheetLanguageLabel')
print(s[i:i+200])
