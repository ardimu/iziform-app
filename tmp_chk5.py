import io
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {"); zh=s[zh_start:]
# cv.levelLow in zh?
print('cv.levelLow', 'cv.levelLow' in zh)
print('cv.levelMedium', 'cv.levelMedium' in zh)
# find levelLow
i=zh.find('cv.levelLow')
print(zh[i-20:i+120])
