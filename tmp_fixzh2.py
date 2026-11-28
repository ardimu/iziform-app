import io,re
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
zh_start=s.index("\n  zh: {\n    'meta.title':")
zh_end=s.index("\n};\n\nfunction t", zh_start)
zh=s[zh_start:zh_end]
# map of Indonesian->Chinese for common leaked values (targeted, safe)
R={
"    'common.copy': 'Salin',":"    'common.copy': '\\u590D\\u5236',",
"    'common.copyLink': 'Salin Link',":"    'common.copyLink': '\\u590D\\u5236\\u94FE\\u63A5',",
"    'common.close': 'Tutup',":"    'common.close': '\\u5173\\u95ED',",
"    'common.cancel': 'Batal',":"    'common.cancel': '\\u53D6\\u6D88',",
"    'common.chooseFile': 'Choose File',":"    'common.chooseFile': '\\u9009\\u62E9\\u6587\\u4EF6',",
"    'lang.aria': 'Pilih bahasa tampilan',":"    'lang.aria': '\\u9009\\u62E9\\u663E\\u793A\\u8BED\\u8A00',",
"    'controls.displayAria': 'Buka pengaturan tampilan',":"    'controls.displayAria': '\\u6253\\u5F00\\u5916\\u89C2\\u8BBE\\u7F6E',",
"    'controls.fontAria': 'Pilih font tampilan',":"    'controls.fontAria': '\\u9009\\u62E9\\u663E\\u793A\\u5B57\\u4F53',",
"    'hero.choose': 'Pilih Kategori',":"    'hero.choose': '\\u9009\\u62E9\\u5206\\u7C7B',",
"    'hero.connect': 'Hubungkan Sheet',":"    'hero.connect': '\\u8FDE\\u63A5 Sheet',",
"    'categories.eyebrow': 'Pilih Kategori',":"    'categories.eyebrow': '\\u9009\\u62E9\\u5206\\u7C7B',",
"    'categories.title': 'Satu kategori, satu alur form yang utuh.',":"    'categories.title': '\\u4E00\\u4E2A\\u5206\\u7C7B\\uFF0C\\u4E00\\u4E2A\\u5B8C\\u6574\\u7684\\u8868\\u5355\\u6D41\\u7A0B\\u3002',",
"    'categories.desc': 'Klik kartu untuk membuka form dan langsung masuk ke alur yang dipilih. Termasuk kategori Pilihan Sendiri.',":"    'categories.desc': '\\u70B9\\u51FB\\u5361\\u7247\\u6253\\u5F00\\u8868\\u5355\\u5E76\\u76F4\\u63A5\\u8FDB\\u5165\\u6240\\u9009\\u6D41\\u7A0B\\uFF0C\\u5305\\u542B\\u81EA\\u5B9A\\u4E49\\u5206\\u7C7B\\u3002',",
"    'categories.open': 'Buka Form',":"    'categories.open': '\\u6253\\u5F00\\u8868\\u5355',",
"    'custom.title': 'Pilih jalur custom yang paling pas.',":"    'custom.title': '\\u9009\\u62E9\\u6700\\u5408\\u9002\\u7684\\u81EA\\u5B9A\\u4E49\\u8DEF\\u5F84\\u3002',",
"    'custom.desc': 'Custom Sendiri dikerjakan mandiri; Custom Request memakai scope dan estimasi load yang terkunci sejak awal.',":"    'custom.desc': 'DIY \\u81EA\\u5B9A\\u4E49\\u7531\\u7528\\u6237\\u81EA\\u884C\\u5B8C\\u6210\\uFF1B\\u5B9A\\u5236\\u9700\\u6C42\\u4ECE\\u4E00\\u5F00\\u59CB\\u5C31\\u9501\\u5B9A\\u8303\\u56F4\\u548C\\u5DE5\\u4F5C\\u91CF\\u4F30\\u7B97\\u3002',",
"    'custom.options': 'Lihat Opsi Custom',":"    'custom.options': '\\u67E5\\u770B\\u81EA\\u5B9A\\u4E49\\u9009\\u9879',",
"    'custom.selfDesc': 'Pilih level dasar atau kapasitas mandiri yang lebih lengkap tanpa menunggu pengerjaan tim.',":"    'custom.selfDesc': '\\u9009\\u62E9\\u57FA\\u7840\\u7EA7\\u522B\\u6216\\u66F4\\u4E30\\u5BCC\\u7684\\u81EA\\u52A9\\u80FD\\u529B\\uFF0C\\u65E0\\u9700\\u7B49\\u5F85\\u56E2\\u961F\\u3002',",
"    'custom.startSelf': 'Buka Custom Sendiri',":"    'custom.startSelf': '\\u6253\\u5F00 DIY \\u81EA\\u5B9A\\u4E49',",
"    'hr.builderDesc': 'Atur detail lowongan dan batas requirement. Portal Kandidat menampilkan hasil akhir yang bersih dan siap dikirim.',":"    'hr.builderDesc': '\\u8BBE\\u7F6E\\u804C\\u4F4D\\u8BE6\\u60C5\\u548C\\u8981\\u6C42\\u8FB9\\u754C\\u3002Portal Kandidat \\u5C06\\u663E\\u793A\\u5E72\\u51C0\\u3001\\u53EF\\u53D1\\u9001\\u7684\\u6700\\u7EC8\\u7ED3\\u679C\\u3002',",
"    'hr.logoClear': 'Hapus Logo',":"    'hr.logoClear': '\\u79FB\\u9664 Logo',",
"    'hr.bannerClear': 'Hapus Banner',":"    'hr.bannerClear': '\\u79FB\\u9664 Banner',",
"    'hr.identityItemAdd': 'Tambah item detail',":"    'hr.identityItemAdd': '\\u6DFB\\u52A0\\u8BE6\\u60C5\\u9879',",
"    'hr.identityItemRemove': 'Hapus item',":"    'hr.identityItemRemove': '\\u5220\\u9664\\u9879\\u76EE',",
"    'hr.identityItemsEmpty': 'Belum ada item detail tambahan.',":"    'hr.identityItemsEmpty': '\\u6682\\u65E0\\u989D\\u5916\\u8BE6\\u60C5\\u9879\\u3002',",
"    'hr.uiTemplateSelect': 'Pilih template UI',":"    'hr.uiTemplateSelect': '\\u9009\\u62E9 UI \\u6A21\\u677F',",
"    'hr.noCandidateHint': 'Belum ada pengiriman dari Portal Kandidat. Bagikan link portal agar kandidat mulai masuk.',":"    'hr.noCandidateHint': '\\u6682\\u65E0 Portal Kandidat \\u63D0\\u4EA4\\u3002\\u5206\\u4EAB\\u94FE\\u63A5\\u4EE5\\u5F00\\u59CB\\u63A5\\u6536\\u5019\\u9009\\u4EBA\\u3002',",
"    'hr.packageSelect': 'Pilih',":"    'hr.packageSelect': '\\u9009\\u62E9',",
"    'hr.packageNotes': 'Catatan opsional',":"    'hr.packageNotes': '\\u53EF\\u9009\\u5907\\u6CE8',",
"    'hr.packageNotesPlaceholder': 'Contoh: kebutuhan kolom tambahan atau catatan tim',":"    'hr.packageNotesPlaceholder': '\\u4F8B\\u5982\\uFF1A\\u989D\\u5916\\u5217\\u9700\\u6C42\\u6216\\u56E2\\u961F\\u5907\\u6CE8',",
"    'hr.packageReceiptNotes': 'Catatan',":"    'hr.packageReceiptNotes': '\\u5907\\u6CE8',",
"    'hr.finishingDraft': 'Belum Selesai',":"    'hr.finishingDraft': '\\u672A\\u5B8C\\u6210',",
"    'hr.finishingPreview': 'Lihat Portal Pelamar',":"    'hr.finishingPreview': '\\u67E5\\u770B\\u5019\\u9009\\u4EBA\\u95E8\\u6237',",
"    'hr.finishingCopy': 'Salin Link Form',":"    'hr.finishingCopy': '\\u590D\\u5236\\u8868\\u5355\\u94FE\\u63A5',",
"    'hr.finishingCopyDone': 'Tersalin',":"    'hr.finishingCopyDone': '\\u5DF2\\u590D\\u5236',",
"    'hr.sheetConnect': 'Hubungkan Sheet',":"    'hr.sheetConnect': '\\u8FDE\\u63A5 Sheet',",
"    'hr.sheetTest': 'Tes Koneksi',":"    'hr.sheetTest': '\\u6D4B\\u8BD5\\u8FDE\\u63A5',",
"    'hr.sheetSave': 'Simpan Pengaturan',":"    'hr.sheetSave': '\\u4FDD\\u5B58\\u8BBE\\u7F6E',",
"    'hr.sheetSaved': 'Tersimpan',":"    'hr.sheetSaved': '\\u5DF2\\u4FDD\\u5B58',",
"    'form.back': 'Kembali ke Dashboard',":"    'form.back': '\\u8FD4\\u56DE\\u4EEA\\u8868\\u76D8',",
"    'form.change': 'Ganti Kategori',":"    'form.change': '\\u66F4\\u6362\\u5206\\u7C7B',",
"    'sync.save': 'Simpan & Hubungkan',":"    'sync.save': '\\u4FDD\\u5B58\\u5E76\\u8FDE\\u63A5',",
"    'sync.sheetNotLinked': 'Sheet belum terhubung',":"    'sync.sheetNotLinked': 'Sheet \\u672A\\u8FDE\\u63A5',",
"    'sync.sheetReady': 'Sheet siap',":"    'sync.sheetReady': 'Sheet \\u5DF2\\u5C31\\u7EEA',",
}
for o,n in R.items():
    if o in zh: zh=zh.replace(o,n)
s=s[:zh_start]+zh+s[zh_end:]
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
