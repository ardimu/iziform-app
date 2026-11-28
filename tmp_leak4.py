import io,re,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {\n    'meta.title':")
zh_end=s.index("\n};\n\nfunction t", zh_start)
zh=s[zh_start:zh_end]
# show keys with Indonesian-looking words
for m in re.finditer(r"^\s+'([^']+)': '([^']*)',",zh,re.M):
    v=m.group(2)
    if re.search(r'[A-Za-z]{3,}',v) and re.search(r'\b(Simpan|Pilih|Lihat|Tambah|Hapus|Belum|Sudah|Kirim|Buka|Tutup|Batal|Salin|Bagikan|Hubungkan|Ganti|Tersedia|Wajib|Opsional|Contoh|Catatan|Lanjutkan|Pratinjau|Pengaturan)\b',v):
        if not re.search(r'Portal HR|Portal Kandidat|Google|Sheet|iziForm|QRIS|IDR|USD|PDF|CV|HR|WhatsApp|Pro|Business|Free',v):
            sys.stdout.buffer.write((m.group(1)+' => '+v+'\n').encode('utf-8','replace'))
