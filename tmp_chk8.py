import io,sys
s=io.open('app.js','r',encoding='utf-8').read()
i=s.find('getHrSheetLanguageLabel')
sys.stdout.buffer.write((s[i:i+200]+'\n').encode('utf-8','replace'))
