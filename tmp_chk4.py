import io,re
s=io.open('app.js','r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {"); zh=s[zh_start:]
for k in ['hr.tierFreeCta','hr.tierProCta','hr.tierBusinessCta','hr.packageFreeLabel','hr.sheetStatusReady','hr.starterName','hr.pricingTitle','hr.fontPairStudio','pricing.free','pricing.pro','pricing.business','pricing.promoBadge','support.qris','support.web']:
    print(k, k in zh)
