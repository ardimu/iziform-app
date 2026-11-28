import io
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {"); zh_end=s.index("\n};\n\nfunction t", zh_start)
zh=s[zh_start:zh_end]
old="""    'cv.levelGood': 'Cocok',
    'cv.levelFair': 'Cukup relevan',
    'cv.levelLow': 'Rendah',
    'cv.matchedLabel': 'Kata kunci yang cocok',
    'cv.noMatch': 'Belum ada kata kunci yang terdeteksi',
    'cv.fieldsFilled': 'Field terisi otomatis',
    'cv.autofilledBadge': 'Terisi otomatis',"""
new="""    'cv.levelGood': '\\u5339\\u914D',
    'cv.levelFair': '\\u90E8\\u5206\\u5339\\u914D',
    'cv.levelLow': '\\u4F4E',
    'cv.levelMedium': '\\u4E2D',
    'cv.levelHigh': '\\u9AD8',
    'cv.matchedLabel': '\\u5339\\u914D\\u5173\\u952E\\u8BCD',
    'cv.noMatch': '\\u672A\\u68C0\\u6D4B\\u5230\\u5173\\u952E\\u8BCD',
    'cv.fieldsFilled': '\\u81EA\\u52A8\\u586B\\u5145\\u5B57\\u6BB5',
    'cv.autofilledBadge': '\\u81EA\\u52A8\\u586B\\u5145',"""
if old in zh:
    zh=zh.replace(old,new)
    s=s[:zh_start]+zh+s[zh_end:]
    io.open(p,'w',encoding='utf-8',newline='').write(s)
    print('ok')
else:
    print('not found')
