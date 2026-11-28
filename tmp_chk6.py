import io,re
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {")
zh_end=s.index("\n};\n\nfunction t", zh_start)
zh=s[zh_start:zh_end]
# find cv.levelLow in zh
i=zh.find("'cv.levelLow'")
print(zh[i-80:i+200])
