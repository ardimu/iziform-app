import io
p='index.html'
s=io.open(p,'r',encoding='utf-8').read()
s=s.replace(' data-i18n="lang.allTiers">Bahasa sistem ID / EN / ?? tersedia untuk semua tier &amp; kedua sisi</span>',' data-i18n="lang.allTiers" class="hidden"></span>')
# also remove the attribute duplicate class issue carefully
s=s.replace('<span id="language-plan-note" class="language-plan-note" data-i18n="lang.allTiers" class="hidden"></span>',
            '<span id="language-plan-note" class="language-plan-note hidden" data-i18n="lang.allTiers"></span>')
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
