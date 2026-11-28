import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
# fix sheet language label mojibake
s=s.replace("return ({ id: 'Indonesia (ID)', en: 'English (EN)', zh: '�,-�-� (ZH)' })[lang] || 'Indonesia (ID)';",
            "return ({ id: 'Indonesia (ID)', en: 'English (EN)', zh: '\\u4E2D\\u6587 (ZH)' })[lang] || 'Indonesia (ID)';",1)
# add missing zh keys
ins={
"    'hr.tierBusinessNote': '\\u9009\\u62E9 Business \\u5373\\u53EF\\u9884\\u89C8\\uFF1B\\u652F\\u4ED8\\u540E\\u624D\\u80FD\\u6FC0\\u6D3B\\u6A21\\u677F\\u548C\\u5B8C\\u6574\\u529F\\u80FD\\u3002',":
"    'hr.tierBusinessNote': '\\u9009\\u62E9 Business \\u5373\\u53EF\\u9884\\u89C8\\uFF1B\\u652F\\u4ED8\\u540E\\u624D\\u80FD\\u6FC0\\u6D3B\\u6A21\\u677F\\u548C\\u5B8C\\u6574\\u529F\\u80FD\\u3002',\n    'hr.tierFreeLabel': '\\u514D\\u8D39',\n    'hr.tierFreeCta': '\\u5F00\\u59CB\\u514D\\u8D39\\u7248',\n    'hr.tierProCta': '\\u9009\\u62E9 Pro',\n    'hr.tierBusinessCta': '\\u9009\\u62E9 Business',\n    'hr.packageFreeLabel': '\\u514D\\u8D39\\u7248\\u5957\\u9910',",
"    'hr.fontPairLabel': '\\u5B57\\u4F53\\u7EC4\\u5408',\n    'hr.fontPairTemplate': '\\u8DDF\\u968F\\u6A21\\u677F\\uFF08\\u9ED8\\u8BA4\\uFF09',\n    'hr.fontPairClean': '\\u73B0\\u4EE3\\u7B80\\u6D01',\n    'hr.fontPairFriendly': '\\u53CB\\u597D\\u79D1\\u6280',":
"    'hr.fontPairLabel': '\\u5B57\\u4F53\\u7EC4\\u5408',\n    'hr.fontPairTemplate': '\\u8DDF\\u968F\\u6A21\\u677F\\uFF08\\u9ED8\\u8BA4\\uFF09',\n    'hr.fontPairStudio': 'Studio Grotesk',\n    'hr.fontPairEditorial': 'Editorial Serif',\n    'hr.fontPairExecutive': 'Executive Clean',\n    'hr.fontPairHeritage': 'Heritage Serif',\n    'hr.fontPairClean': '\\u73B0\\u4EE3\\u7B80\\u6D01',\n    'hr.fontPairFriendly': '\\u53CB\\u597D\\u79D1\\u6280',",
"    'hr.jobTypeFullTime': '\\u5168\\u804C',\n    'hr.jobTypePartTime': '\\u517C\\u804C',\n    'hr.jobTypeContract': '\\u5408\\u540C\\u5236',\n    'hr.jobTypeRemote': '\\u8FDC\\u7A0B',\n    'hr.jobTypeHybrid': '\\u6DF7\\u5408\u529E\u516C',":
"    'hr.jobTypeFullTime': '\\u5168\\u804C',\n    'hr.jobTypePartTime': '\\u517C\\u804C',\n    'hr.jobTypeContract': '\\u5408\\u540C\\u5236',\n    'hr.jobTypeInternship': '\\u5B9E\\u4E60',\n    'hr.jobTypeRemote': '\\u8FDC\\u7A0B',\n    'hr.jobTypeHybrid': '\\u6DF7\\u5408\\u529E\\u516C',",
"    'hr.sheetStatusEmpty': '\\u672A\u586B\u5199',":
"    'hr.sheetStatusEmpty': '\\u672A\\u586B\\u5199',\n    'hr.sheetStatusReady': '\\u5DF2\\u8FDE\\u63A5: {message}',",
"    'hr.starterTier': 'Starter',":
"    'hr.starterTier': 'Starter',\n    'hr.starterName': 'iziForm HR Starter',\n    'hr.pricingTitle': '\\u9009\\u62E9\\u60A8\\u7684\\u5957\\u9910',",
"    'pricing.compactNote': '\\u4E00\\u6B21\\u6027\\u4ED8\\u6B3E \u00B7 \\u65E0\\u9700\\u8BA2\\u9605 \\u00B7 \\u514D\\u8D39\\u7248\\u4ECD\\u53EF\\u7528',":
"    'pricing.compactNote': '\\u4E00\\u6B21\\u6027\\u4ED8\\u6B3E \u00B7 \\u65E0\\u9700\\u8BA2\\u9605 \\u00B7 \\u514D\\u8D39\\u7248\\u4ECD\\u53EF\\u7528',\n    'pricing.promoBadge': 'PROMO \u65B0\u4E0A\u7EBF',\n    'pricing.free': 'Free',\n    'pricing.pro': 'Pro',\n    'pricing.proRibbon': 'Pro',\n    'pricing.business': 'Business',\n    'pricing.businessRibbon': 'Business',",
"    'qris.merchant': '\\u5546\\u6237\\u540D\\u79F0 / QMID',":
"    'qris.merchant': '\\u5546\\u6237\\u540D\\u79F0 / QMID',\n    'qris.merchantFallback': 'IZIFORM-QRIS',",
"    'modal.save': '\\u4FDD\\u5B58\\u8BBE\\u7F6E',":
"    'modal.save': '\\u4FDD\\u5B58\\u8BBE\\u7F6E',\n    'modal.eyebrow': '\\u8D26\\u6237\\u4E0E Sheet \\u8BBE\\u7F6E',\n    'modal.resetSheet': '\\u65AD\\u5F00 / \\u91CD\\u7F6E Sheet',",
"    'success.sent': '\\u5DF2\\u53D1\\u9001',":
"    'success.sent': '\\u5DF2\\u53D1\\u9001',\n    'success.failed': '\\u5931\\u8D25',",
"    'support.webDesc': '\\u901A\\u8FC7 Web / Global \\u9875\\u9762\\uFF0C\\u4F7F\\u7528\\u4FE1\\u7528\\u5361\\u6216\\u56FD\\u9645\\u652F\\u4ED8\\u65B9\\u5F0F\\u652F\\u6301\\u6211\\u4EEC\u3002',":
"    'support.webDesc': '\\u901A\\u8FC7 Web / Global \\u9875\\u9762\\uFF0C\\u4F7F\\u7528\\u4FE1\\u7528\\u5361\\u6216\\u56FD\\u9645\\u652F\\u4ED8\\u65B9\\u5F0F\\u652F\\u6301\\u6211\\u4EEC\u3002',\n    'support.qris': 'QRIS (IDR)',\n    'support.web': 'Web / Global ($)',",
"    'sync.emailPlaceholder': 'nama@email.com',":
"    'sync.emailPlaceholder': 'nama@email.com',",
"    'cv.levelLow': '\\u4F4E',":
"    'cv.levelLow': '\\u4F4E',\n    'cv.levelMedium': '\\u4E2D',\n    'cv.levelHigh': '\\u9AD8',",
"    'form.backShort': '\\u8FD4\\u56DE',":
"    'form.backShort': '\\u8FD4\\u56DE',\n    'form.continue': '\\u7EE7\\u7EED',",
}
for o,n in ins.items():
    if o not in s:
        print('MISS',o[:60])
    else:
        s=s.replace(o,n)
        print('OK',o[:40])
io.open(p,'w',encoding='utf-8',newline='').write(s)
