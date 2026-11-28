import io
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {"); zh_end=s.index("\n};\n\nfunction t", zh_start)
zh=s[zh_start:zh_end]
repls = {
"    'panel.back': 'Kembali ke Kategori',": "    'panel.back': '\\u8FD4\\u56DE\\u5206\\u7C7B',",
"    'panel.demoDesc': 'Pilih alur interaktif di bawah untuk mencoba form dengan data contoh tanpa mengubah pengaturan Sheet Anda.',": "    'panel.demoDesc': '\\u9009\\u62E9\\u4E0B\\u65B9\\u4EA4\\u4E92\\u6D41\\u7A0B\\uFF0C\\u4F7F\\u7528\\u793A\\u4F8B\\u6570\\u636E\\u4F53\\u9A8C\\u8868\\u5355\\uFF0C\\u4E0D\\u4F1A\\u66F4\\u6539\\u60A8\\u7684 Sheet \\u8BBE\\u7F6E\\u3002',",
"    'hr.finishCta': 'Simpan & Tinjau Form',": "    'hr.finishCta': '\\u4FDD\\u5B58\\u5E76\\u67E5\\u770B\\u8868\\u5355',",
"    'hr.packageViewFinishing': 'Lihat Ringkasan & Tindak Lanjut',": "    'hr.packageViewFinishing': '\\u67E5\\u770B\\u6458\\u8981\\u4E0E\\u540E\\u7eed\\u6B65\\u9AA4',",
"    'hr.packageContinue': 'Lanjutkan paket ini',": "    'hr.packageContinue': '\\u7EE7\\u7EED\\u6B64\\u5957\\u9910',",
"    'hr.packageContinueCheckout': 'Lanjutkan ke setup HR',": "    'hr.packageContinueCheckout': '\\u524D\\u5F80 HR \\u8BBE\\u7F6E',",
"    'hr.sideA': 'Portal HR',": "    'hr.sideA': 'Portal HR',",
"    'hr.sideB': 'Portal Kandidat',": "    'hr.sideB': 'Portal Kandidat',",
"    'hr.sheetOutputLanguageLocked': 'Tersedia di Pro/Business',": "    'hr.sheetOutputLanguageLocked': 'Pro/Business \\u529F\\u80FD',",
}
for o,n in repls.items():
    if o in zh: zh=zh.replace(o,n); print('ok')
    else: print('miss',o[:30])
s=s[:zh_start]+zh+s[zh_end:]
io.open(p,'w',encoding='utf-8',newline='').write(s)
