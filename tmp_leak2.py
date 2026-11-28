import io,re
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {\n    'meta.title':")
zh_end=s.index("\n};\n\nfunction t", zh_start)
zh=s[zh_start:zh_end]
# remaining leaks: find strings with Indonesian words not in brand names
leaks=[]
for m in re.finditer(r"^\s+'([^']+)': '([^']+)'",zh,re.M):
    v=m.group(2)
    if re.search(r'\b(Belum|Sudah|Lihat|Tambah|Hapus|Pilih|Buka|Simpan|Kirim|Tutup|Batal|Salin|Atur|Bagikan|Hubungkan|Ganti|Tersedia|Wajib|Opsional|Contoh|Catatan|Lanjutkan|Pratinjau|Pengaturan|Kandidat|Pelamar|Paket|Tampilan)\b',v):
        if not re.search(r'Portal HR|Portal Kandidat',v): leaks.append((m.group(1),v[:70]))
print(len(leaks))
for k,v in leaks[:50]: print(k,'=>',v)
