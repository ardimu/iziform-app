import io
p='i18n.js'; s=io.open(p,'r',encoding='utf-8').read()
repls={
 "  'portal.cvEmpty': 'Belum ada CV diunggah',": "  'portal.cvStatusTitle': 'Unggah CV di bagian Dokumen',\n  'portal.cvStatusHint': 'Gunakan satu kolom unggah CV pada langkah Dokumen. Setelah file dipilih, hasil baca CV akan muncul otomatis.',\n  'portal.cvEmpty': 'Belum ada CV diunggah',",
 "  'portal.cvEmpty': 'No CV uploaded yet',": "  'portal.cvStatusTitle': 'Upload CV in the Documents step',\n  'portal.cvStatusHint': 'Use the single CV upload field in Documents. After selecting a file, the CV read summary will appear automatically.',\n  'portal.cvEmpty': 'No CV uploaded yet',",
 "  'portal.cvEmpty': '\\u5C1A\\u65E0\\u6587\\u4EF6',": "  'portal.cvStatusTitle': '\\u5728\\u6587\\u4EF6\\u6B65\\u9AA4\\u4E0A\\u4F20 CV',\n  'portal.cvStatusHint': '\\u8BF7\\u5728\\u6587\\u4EF6\\u6B65\\u9AA4\\u4F7F\\u7528\\u552F\\u4E00\\u7684 CV \\u4E0A\\u4F20\\u5B57\\u6BB5\\u3002\\u9009\\u62E9\\u6587\\u4EF6\\u540E\\uFF0CCV \\u8BFB\\u53D6\\u6458\\u8981\\u5C06\\u81EA\\u52A8\\u663E\\u793A\\u3002',\n  'portal.cvEmpty': '\\u5C1A\\u65E0\\u6587\\u4EF6',",
}
for o,n in repls.items():
    if o in s: s=s.replace(o,n); print('ok')
    else: print('miss')
io.open(p,'w',encoding='utf-8',newline='\n').write(s)
