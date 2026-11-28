import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
repls={
"    'hr.tierBusinessNote': '\\u9002\\u5408\\u5927\\u89C4\\u6A21\\u62DB\\u8058\\u548C\\u591A\\u89D2\\u8272\\u5C4F\\u9009\\u3002',":
"    'hr.tierBusinessNote': '\\u9002\\u5408\\u5927\\u89C4\\u6A21\\u62DB\\u8058\\u548C\\u591A\\u89D2\\u8272\\u5C4F\\u9009\\u3002',\n    'hr.tierFreeLabel': '\\u514D\\u8D39',\n    'hr.tierFreeCta': '\\u5F00\\u59CB\\u514D\\u8D39\\u7248',\n    'hr.tierProCta': '\\u9009\\u62E9 Pro',\n    'hr.tierBusinessCta': '\\u9009\\u62E9 Business',\n    'hr.packageFreeLabel': '\\u514D\\u8D39\\u7248\\u5957\\u9910',",
}
for o,n in repls.items():
    if o not in s:
        print('MISS',o[:40]); sys.exit(1)
    s=s.replace(o,n)
io.open(p,'w',encoding='utf-8',newline='').write(s); print('ok')
