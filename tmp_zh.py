import io,re
s=io.open('app.js','r',encoding='utf-8').read()
# check for literal ????
print('question_marks', len(re.findall(r'\?{3,}',s)))
# check for replacement char
print('replacement', s.count('\ufffd'))
# check zh block exists
m=re.search(r"I18N\.zh\s*=\s*\{",s)
print('zh_block', bool(m))
