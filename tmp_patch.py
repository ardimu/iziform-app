import io,sys
path='app.js'
text=io.open(path,'r',encoding='utf-8').read()
old='''    'hr.tierBusinessNote': '\u9002\u5408\u5927\u89C4\u6A21\u62DB\u8058\u548C\u591A\u89D2\u8272\u5C4F\u9009\u3002',
    'hr.packageRecommended': '\u63A8\u8350','''
new='''    'hr.tierBusinessNote': '\u9002\u5408\u5927\u89C4\u6A21\u62DB\u8058\u548C\u591A\u89D2\u8272\u5C4F\u9009\u3002',
    'hr.tierFreeLabel': '\u514D\u8D39',
    'hr.tierFreeCta': '\u5F00\u59CB\u514D\u8D39\u7248',
    'hr.tierProCta': '\u9009\u62E9 Pro',
    'hr.tierBusinessCta': '\u9009\u62E9 Business',
    'hr.packageFreeLabel': '\u514D\u8D39\u7248\u5957\u9910',
    'hr.packageRecommended': '\u63A8\u8350','''
if old not in text:
    print('not found')
    sys.exit(1)
io.open(path,'w',encoding='utf-8',newline='').write(text.replace(old,new))
print('ok')
