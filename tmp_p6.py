import io
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {"); zh=s[zh_start:]
patches=[
("    'hr.jobTypeContract': '\\u5408\\u540C\\u5236',",
 "    'hr.jobTypeContract': '\\u5408\\u540C\\u5236',\n    'hr.jobTypeInternship': '\\u5B9E\\u4E60',"),
("    'cv.levelLow': '\\u4F4E',",
 "    'cv.levelLow': '\\u4F4E',\n    'cv.levelMedium': '\\u4E2D',\n    'cv.levelHigh': '\\u9AD8',"),
("    'form.backShort': '\\u8FD4\\u56DE',",
 "    'form.backShort': '\\u8FD4\\u56DE',\n    'form.continue': '\\u7EE7\\u7EED',"),
("    'modal.save': '\\u4FDD\\u5B58\\u8BBE\\u7F6E',",
 "    'modal.save': '\\u4FDD\\u5B58\\u8BBE\\u7F6E',\n    'modal.eyebrow': '\\u8D26\\u6237\\u4E0E Sheet \\u8BBE\\u7F6E',\n    'modal.resetSheet': '\\u65AD\\u5F00 / \\u91CD\\u7F6E Sheet',"),
("    'success.sent': '\\u5DF2\\u53D1\\u9001',",
 "    'success.sent': '\\u5DF2\\u53D1\\u9001',\n    'success.failed': '\\u5931\\u8D25',"),
("    'qris.merchant': '\\u5546\\u6237\\u540D\\u79F0 / QMID',",
 "    'qris.merchant': '\\u5546\\u6237\\u540D\\u79F0 / QMID',\n    'qris.merchantFallback': 'IZIFORM-QRIS',"),
]
for o,n in patches:
    if o in zh:
        first=n.splitlines()[1].strip() if len(n.splitlines())>1 else ''
        if first and first in zh: print('dup')
        else: zh=zh.replace(o,n,1); print('ok')
    else: print('miss')
s=s[:zh_start]+zh
# fix any remaining corrupted zh label
s=s.replace("zh: '�,-�-� (ZH)'","zh: '\\u4E2D\\u6587 (ZH)'")
io.open(p,'w',encoding='utf-8',newline='').write(s)
