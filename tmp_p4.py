import io
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {")
zh=s[zh_start:]
def ins(before, addition):
    global zh
    if before in zh and addition.strip().splitlines()[0].strip() not in zh:
        zh=zh.replace(before,before+'\n'+addition,1)
        print('ok')
    else:
        print('skip')

ins("    'hr.fontPairTemplate': '\\u8DDF\\u968F\\u6A21\\u677F\\uFF08\\u9ED8\\u8BA4\\uFF09',",
    "    'hr.fontPairStudio': 'Studio Grotesk',\n    'hr.fontPairEditorial': 'Editorial Serif',\n    'hr.fontPairExecutive': 'Executive Clean',\n    'hr.fontPairHeritage': 'Heritage Serif',")
ins("    'hr.packageBadgeActive': '{plan} \\u5957\\u9910\\u5DF2\\u6FC0\\u6D3B',",
    "    'hr.packageFreeLabel': '\\u514D\\u8D39\\u7248\\u5957\\u9910',")
ins("    'hr.pricingSubtitle': '\\u9009\\u62E9\\u9002\\u5408\\u60A8\\u62DB\\u8058\\u9700\\u6C42\\u7684\\u5957\\u9910\\u3002',",
    "    'hr.pricingTitle': '\\u9009\\u62E9\\u60A8\\u7684\\u5957\\u9910',")
ins("    'hr.sheetStatusEmpty': '\\u672A\\u586B\\u5199',",
    "    'hr.sheetStatusReady': '\\u5DF2\\u8FDE\\u63A5: {message}',")
ins("    'hr.starterTier': 'Starter',",
    "    'hr.starterName': 'iziForm HR Starter',")
ins("    'sync.webhookHint': '\\u4F7F\\u7528 Google Apps Script Web App URL\\u3002',",
    "    'sync.webhookPlaceholder': 'https://script.google.com/macros/s/.../exec',\n    'sync.headerConnected': 'Sheet \\u5DF2\\u8FDE\\u63A5',\n    'sync.headerSheetOnly': 'Sheet \\u672A\\u8FDE\\u63A5',\n    'sync.sheetWebhook': 'Sheet Webhook',")
s=s[:zh_start]+zh
io.open(p,'w',encoding='utf-8',newline='').write(s)
