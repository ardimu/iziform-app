import io
p='app.js'
s=io.open(p,'r',encoding='utf-8').read()
s=s.replace("'pricing.desc': 'Bahasa sistem ID/EN/?? tersedia di semua paket & kedua sisi. Paket Pro/Business menambah output bahasa di Google Sheet pelamar. Data tetap masuk ke Google Sheet akun Anda sendiri.',",
            "'pricing.desc': 'Paket Pro/Business menambah output bahasa di Google Sheet pelamar. Data tetap masuk ke Google Sheet akun Anda sendiri.',")
s=s.replace("'toast.languageLocked': 'Bahasa sistem ID/EN/?? tersedia.',","'toast.languageLocked': 'Bahasa sistem ID/EN/\\u4E2D\\u6587 tersedia.',")
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
