import io,re
s=io.open('app.js','r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {")
zh=s[zh_start:]
# Check presence
for k in ['hr.fontPairStudio','hr.fontPairTemplate','hr.packageFreeLabel','hr.pricingTitle','hr.sheetStatusReady','hr.starterName','sync.emailPlaceholder','sync.webhookPlaceholder','sync.headerConnected','sync.headerSheetOnly','sync.sheetWebhook']:
    print(k, k in zh)
# show around fontPairTemplate
i=zh.find("hr.fontPairTemplate")
print(zh[i:i+200])
