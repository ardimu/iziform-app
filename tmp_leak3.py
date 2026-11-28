import io,re
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
# find zh block in I18N
zh_start=s.index("\n  zh: {\n    'meta.title':")
zh_end=s.index("\n};\n\nfunction t", zh_start)
zh=s[zh_start:zh_end]
# check leaked Indonesian fragments
pats=[r'Belum ada',r'Simpan &',r'Lihat ',r'Tambah ',r'Hapus ',r'Pilih ',r'Buka ',r'Kirim ',r'Bagikan ',r'Belum Selesai',r'Tersalin',r'Tersimpan']
for pat in pats:
    for m in re.finditer(pat,zh):
        print(pat,'=>',zh[m.start()-30:m.start()+70])
