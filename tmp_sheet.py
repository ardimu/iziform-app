import io,re
s=io.open('app.js','r',encoding='utf-8').read()
# find buildSheetPayload / sendToGoogleSheet / getHrSheetTabs or payload
for pat in ['function getHrSheetTabs','function buildHrSheetPayload','sendToGoogleSheet','function submitForm','buildSheetPayload','function getHrSheetTabColumns','getHrSheetOutputLanguage()','sheetOutputLanguage']:
    i=s.find(pat)
    if i!=-1:
        print(s[:i].count('\n')+1, pat)
