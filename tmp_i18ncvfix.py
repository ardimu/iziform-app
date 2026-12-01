import io,sys
p='i18n.js'; s=io.open(p,'r',encoding='utf-8').read()
repls={
  "  'portal.cvDropTitle': 'Tarik & lepas CV PDF di sini',\n  'portal.cvDropHint': 'atau klik untuk memilih berkas \\u2022 auto-fill otomatis',\n  'portal.cvDropHintFree': 'atau klik untuk memilih berkas \\u2022 unggah dokumen dasar',\n  'portal.cvDragActive': 'Lepaskan untuk memindai CV',":"  'portal.cvStatusTitle': 'Unggah CV di bagian Dokumen',\n  'portal.cvStatusHint': 'Gunakan satu kolom unggah CV pada langkah Dokumen. Setelah file dipilih, hasil baca CV akan muncul otomatis.',",
  "  'portal.jumpCv': 'Isi CV',":"  'portal.jumpCv': 'Buka Unggah CV',",
  "  'portal.cvDropTitle': 'Drag & drop your PDF CV here',\n  'portal.cvDropHint': 'or click to choose a file \\u2022 automatic auto-fill',\n  'portal.cvDropHintFree': 'or click to choose a file \\u2022 basic document upload',\n  'portal.cvDragActive': 'Release to scan the CV',":"  'portal.cvStatusTitle': 'Upload CV in the Documents step',\n  'portal.cvStatusHint': 'Use the single CV upload field in Documents. After selecting a file, the CV read summary will appear automatically.',",
  "  'portal.jumpCv': 'Fill CV',":"  'portal.jumpCv': 'Open CV Upload',",
  "  'portal.cvDropTitle': '\\u5C06 PDF \\u7B80\\u5386\\u62D6\\u5230\\u6B64\\u5904\\u6216\\u6D4F\\u89C8',\n  'portal.cvDropHint': '\\u652F\\u6301\\u6587\\u4EF6 \\u2022 \\u53EF\\u7C98\\u8D34\\u94FE\\u63A5',\n  'portal.cvDropHintFree': '\\u652F\\u6301\\u6587\\u4EF6 \\u2022 \\u57FA\\u7840\\u6A21\\u5F0F',\n  'portal.cvDragActive': '\\u677E\\u5F00\\u5373\\u53EF\\u9644\\u52A0 PDF',":"  'portal.cvStatusTitle': '\\u5728\\u6587\\u4EF6\\u6B65\\u9AA4\\u4E0A\\u4F20 CV',\n  'portal.cvStatusHint': '\\u8BF7\\u5728\\u6587\\u4EF6\\u6B65\\u9AA4\\u4F7F\\u7528\\u552F\\u4E00\\u7684 CV \\u4E0A\\u4F20\\u5B57\\u6BB5\\u3002\\u9009\\u62E9\\u6587\\u4EF6\\u540E\\uFF0CCV \\u8BFB\\u53D6\\u6458\\u8981\\u5C06\\u81EA\\u52A8\\u663E\\u793A\\u3002',",
  "  'portal.jumpCv': '\\u8DF3\\u8F6C\\u5230\\u7B80\\u5386',":"  'portal.jumpCv': '\\u6253\\u5F00 CV \\u4E0A\\u4F20',",
}
for o,n in repls.items():
    if o in s: s=s.replace(o,n); print('ok')
    else: print('miss')
io.open(p,'w',encoding='utf-8',newline='\n').write(s)
