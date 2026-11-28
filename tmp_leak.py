import io,re
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {"); zh_end=s.index("\n};\n\nfunction t", zh_start)
zh=s[zh_start:zh_end]
# more leaked Indonesian in zh - scan for common words
leaks=[]
for m in re.finditer(r"'([^']+)': '([^']*[A-Za-z]{2,}[^']*)'",zh):
    v=m.group(2)
    # skip values that are intentionally English/brand/URLs/codes/placeholders
    if re.search(r'https?://|Google|Sheet|iziForm|QRIS|HR|CV|PDF|IDR|USD|Pro|Business|Free|Starter|PROMO|Webhook|Drive|WhatsApp|Nadia|Silicon|Midnight|Cyber|Terracotta|Jakarta|Outfit|Space Grotesk|Playfair|Plus|Inter|Fraunces|DM Sans|Space Mono|Source Serif|Work Sans|IBM Plex|Libre Baskerville|Manrope|Sora|General Sans|Space Grotesk',v,re.I): 
        continue
    # detect Indonesian/common leaks
    if re.search(r'\b(Kembali|Pilih|Simpan|Lanjut|Buka|Tutup|Kirim|Hapus|Tambah|Atur|Lihat|Hubungkan|Salin|Bagikan|Tersedia|Belum|Sudah|Wajib|Opsional|Contoh|Catatan|Kirim)\b',v):
        leaks.append((m.group(1),v[:60]))
print('leaks',len(leaks))
for k,v in leaks[:30]:
    print(k,'=>',v)
