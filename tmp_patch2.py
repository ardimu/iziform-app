import io,sys
path='app.js'
text=io.open(path,'r',encoding='utf-8').read()
old='''    'hr.fontPairLabel': '\u5B57\u4F53\u7EC4\u5408',
    'hr.fontPairTemplate': '\u8DDF\u968F\u6A21\u677F\uFF08\u9ED8\u8BA4\uFF09',
    'hr.fontPairClean': '\u73B0\u4EE3\u7B80\u6D01',
    'hr.fontPairFriendly': '\u53CB\u597D\u79D1\u6280','''
new='''    'hr.fontPairLabel': '\u5B57\u4F53\u7EC4\u5408',
    'hr.fontPairTemplate': '\u8DDF\u968F\u6A21\u677F\uFF08\u9ED8\u8BA4\uFF09',
    'hr.fontPairStudio': 'Studio Grotesk',
    'hr.fontPairEditorial': 'Editorial Serif',
    'hr.fontPairExecutive': 'Executive Clean',
    'hr.fontPairHeritage': 'Heritage Serif',
    'hr.fontPairClean': '\u73B0\u4EE3\u7B80\u6D01',
    'hr.fontPairFriendly': '\u53CB\u597D\u79D1\u6280','''
if old not in text:
    print('not found')
    sys.exit(1)
io.open(path,'w',encoding='utf-8',newline='').write(text.replace(old,new))
print('ok')
