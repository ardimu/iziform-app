import io,re
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {")
zh=s[zh_start:]
patches=[
("    'hr.tierFreeBenefit4': '\\u652F\\u6301 1 \\u4E2A\\u6D3B\\u8DC3\\u8868\\u5355',",
 "    'hr.tierFreeLabel': '\\u514D\\u8D39',\n    'hr.tierFreeCta': '\\u5F00\\u59CB\\u514D\\u8D39\\u7248',\n    'hr.tierProCta': '\\u9009\\u62E9 Pro',\n    'hr.tierBusinessCta': '\\u9009\\u62E9 Business',"),
("    'hr.packageSelectedHint': '\\u60A8\\u53EF\\u4EE5\\u968F\\u65F6\\u66F4\\u6539\\u5957\\u9910\\u3002',",
 "    'hr.packageFreeLabel': '\\u514D\\u8D39\\u7248\\u5957\\u9910',"),
("    'hr.sheetStatusSaved': '\\u914D\\u7F6E\\u5DF2\\u4FDD\\u5B58\\uFF0C\\u5C1A\\u672A\\u6D4B\\u8BD5\\u3002',",
 "    'hr.sheetStatusReady': '\\u5DF2\\u8FDE\\u63A5\uFF1A{message}',"),
("    'hr.starterPrice': 'IDR 29K',",
 "    'hr.starterName': 'iziForm HR Starter',\n    'hr.pricingTitle': '\\u9009\\u62E9\\u60A8\\u7684\\u5957\\u9910',"),
("    'hr.fontPairLabel': '\\u5B57\\u4F53\\u7EC4\\u5408',\n    'hr.fontPairTemplate': 'Ikuti template',",
 "    'hr.fontPairLabel': '\\u5B57\\u4F53\\u7EC4\\u5408',\n    'hr.fontPairTemplate': '\\u8DDF\\u968F\\u6A21\\u677F\\uFF08\\u9ED8\\u8BA4\\uFF09',\n    'hr.fontPairStudio': 'Studio Grotesk',\n    'hr.fontPairEditorial': 'Editorial Serif',\n    'hr.fontPairExecutive': 'Executive Clean',\n    'hr.fontPairHeritage': 'Heritage Serif',"),
("    'pricing.freeScope': '\\u514D\\u8D39\\u7248',",
 "    'pricing.free': 'Free',\n    'pricing.pro': 'Pro',\n    'pricing.proRibbon': 'Pro',\n    'pricing.business': 'Business',\n    'pricing.businessRibbon': 'Business',\n    'pricing.promoBadge': 'PROMO \\u65B0\\u4E0A\\u7EBF',"),
("    'qris.merchant': '\\u5546\\u6237\\u540D\\u79F0 / QMID',",
 "    'qris.merchant': '\\u5546\\u6237\\u540D\\u79F0 / QMID',\n    'qris.merchantFallback': 'IZIFORM-QRIS',"),
("    'support.webHint': '\\u5728\\u6700\\u7EC8\\u652F\\u4ED8\\u94FE\\u63A5\\u53EF\\u7528\\u524D\\uFF0C\\u8FD9\\u662F\\u4E00\\u4E2A\\u7ED3\\u8D26\\u5360\\u4F4D\\u94FE\\u63A5\\u3002',",
 "    'support.qris': 'QRIS (IDR)',\n    'support.web': 'Web / Global ($)',\n    'support.webHint': '\\u5728\\u6700\\u7EC8\\u652F\\u4ED8\\u94FE\\u63A5\\u53EF\\u7528\\u524D\\uFF0C\\u8FD9\\u662F\\u4E00\\u4E2A\\u7ED3\\u8D26\\u5360\\u4F4D\\u94FE\\u63A5\\u3002',"),
("    'sync.webhookUrl': 'Google Sheet Webhook URL',",
 "    'sync.webhookUrl': 'Google Sheet Webhook URL',\n    'sync.emailPlaceholder': 'nama@email.com',\n    'sync.webhookPlaceholder': 'https://script.google.com/macros/s/.../exec',\n    'sync.headerConnected': 'Sheet \\u5DF2\\u8FDE\\u63A5',\n    'sync.headerSheetOnly': 'Sheet \\u672A\\u8FDE\\u63A5',\n    'sync.sheetWebhook': 'Sheet Webhook',"),
]
for o,n in patches:
    if o in zh:
        # avoid duplicate by checking first added key
        first_new=n.splitlines()[0]
        if first_new.strip() in zh and first_new.strip()!=o.strip():
            print('dup', first_new[:30])
        else:
            zh=zh.replace(o,n,1)
            print('ok')
    else:
        print('miss')
s=s[:zh_start]+zh
io.open(p,'w',encoding='utf-8',newline='').write(s)
