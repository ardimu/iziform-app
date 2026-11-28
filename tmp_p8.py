import io
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {"); zh_end=s.index("\n};\n\nfunction t", zh_start)
zh=s[zh_start:zh_end]
# replace just the specific lines
zh=zh.replace("    'cv.levelGood': 'Cocok',", "    'cv.levelGood': '\\u5339\\u914D',",1)
zh=zh.replace("    'cv.levelFair': 'Cukup relevan',", "    'cv.levelFair': '\\u90E8\\u5206\\u5339\\u914D',",1)
zh=zh.replace("    'cv.levelLow': 'Rendah',", "    'cv.levelLow': '\\u4F4E',\n    'cv.levelMedium': '\\u4E2D',\n    'cv.levelHigh': '\\u9AD8',",1)
zh=zh.replace("    'cv.matchedLabel': 'Kata kunci yang cocok',", "    'cv.matchedLabel': '\\u5339\\u914D\\u5173\\u952E\\u8BCD',",1)
zh=zh.replace("    'cv.noMatch': 'Belum ada kata kunci yang terdeteksi',", "    'cv.noMatch': '\\u672A\\u68C0\\u6D4B\\u5230\\u5173\\u952E\\u8BCD',",1)
zh=zh.replace("    'cv.fieldsFilled': 'Field terisi otomatis',", "    'cv.fieldsFilled': '\\u81EA\\u52A8\\u586B\\u5145\\u5B57\\u6BB5',",1)
zh=zh.replace("    'cv.autofilledBadge': 'Terisi otomatis',", "    'cv.autofilledBadge': '\\u81EA\\u52A8\\u586B\\u5145',",1)
s=s[:zh_start]+zh+s[zh_end:]
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
