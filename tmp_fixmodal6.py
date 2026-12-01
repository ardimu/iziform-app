import io
p='i18n.js'; s=io.open(p,'r',encoding='utf-8').read()
repls={
 "  'cv.modalDesc': 'Berikut ringkasan data yang terdeteksi dari CV. Data kosong bisa dilengkapi manual.',": "  'cv.modalDesc': 'Berikut ringkasan data yang terdeteksi dari CV. Data kosong bisa dilengkapi manual.',\n  'cv.modalDescLoading': 'CV sedang dibaca. Ringkasan bukti akan diperbarui setelah proses selesai.',\n  'cv.modalLoadingBadge': 'Memproses...',\n  'cv.modalLoadingNote': 'Sedang membaca isi CV. Mohon tunggu sebentar.',\n  'cv.modalLoadingBtn': 'Memproses CV...',",
 "  'cv.modalDesc': 'Here is a summary of data detected from the CV. Empty fields can be completed manually.',": "  'cv.modalDesc': 'Here is a summary of data detected from the CV. Empty fields can be completed manually.',\n  'cv.modalDescLoading': 'The CV is being read. The proof summary will update when processing finishes.',\n  'cv.modalLoadingBadge': 'Processing...',\n  'cv.modalLoadingNote': 'Reading CV content. Please wait a moment.',\n  'cv.modalLoadingBtn': 'Processing CV...',",
 "  'cv.modalDesc': '\\u4EE5\\u4E0B\\u662F\\u4ECE CV \\u68C0\\u6D4B\\u5230\\u7684\\u6570\\u636E\\u6458\\u8981\\u3002\\u7A7A\\u767D\\u5B57\\u6BB5\\u53EF\\u624B\\u52A8\\u8865\\u5145\\u3002',": "  'cv.modalDesc': '\\u4EE5\\u4E0B\\u662F\\u4ECE CV \\u68C0\\u6D4B\\u5230\\u7684\\u6570\\u636E\\u6458\\u8981\\u3002\\u7A7A\\u767D\\u5B57\\u6BB5\\u53EF\\u624B\\u52A8\\u8865\\u5145\\u3002',\n  'cv.modalDescLoading': '\\u6B63\\u5728\\u8BFB\\u53D6 CV\\u3002\\u5904\\u7406\\u5B8C\\u6210\\u540E\\u5C06\\u66F4\\u65B0\\u8BC1\\u660E\\u6458\\u8981\\u3002',\n  'cv.modalLoadingBadge': '\\u5904\\u7406\\u4E2D...',\n  'cv.modalLoadingNote': '\\u6B63\\u5728\\u8BFB\\u53D6 CV \\u5185\\u5BB9\\uFF0C\\u8BF7\\u7A0D\\u5019\\u3002',\n  'cv.modalLoadingBtn': '\\u6B63\\u5728\\u5904\\u7406 CV...',",
}
for o,n in repls.items():
    if o in s: s=s.replace(o,n); print('ok')
    else: print('miss')
io.open(p,'w',encoding='utf-8',newline='\n').write(s)
