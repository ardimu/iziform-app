import io
p='i18n.js'; s=io.open(p,'r',encoding='utf-8').read()
repls={
 "  'cv.modalCloseOnly': 'Tutup & Isi Manual',": "  'cv.modalCloseOnly': 'Tutup & Isi Manual',\n  'cv.modalApplyLocked': 'Tersedia di Pro/Business',\n  'cv.modalLockedNote': 'Ringkasan baca CV ditampilkan sebagai bukti. Auto-isi ke form tersedia pada paket Pro/Business.',",
 "  'cv.modalCloseOnly': 'Close & Fill Manually',": "  'cv.modalCloseOnly': 'Close & Fill Manually',\n  'cv.modalApplyLocked': 'Available on Pro/Business',\n  'cv.modalLockedNote': 'CV read summary is shown as proof. Auto-fill to form is available on Pro/Business plans.',",
 "  'cv.modalCloseOnly': '\\u5173\\u95ED\\u5E76\\u624B\\u52A8\\u586B\\u5199',": "  'cv.modalCloseOnly': '\\u5173\\u95ED\\u5E76\\u624B\\u52A8\\u586B\\u5199',\n  'cv.modalApplyLocked': 'Pro/Business \\u53EF\\u7528',\n  'cv.modalLockedNote': '\\u5DF2\\u663E\\u793A CV \\u8BFB\\u53D6\\u6458\\u8981\\u4F5C\\u4E3A\\u8BC1\\u660E\\u3002\\u81EA\\u52A8\\u586B\\u5145\\u5230\\u8868\\u5355\\u529F\\u80FD\\u9002\\u7528\\u4E8E Pro/Business \\u5957\\u9910\\u3002',",
}
for o,n in repls.items():
    if o in s: s=s.replace(o,n); print('ok')
    else: print('miss')
io.open(p,'w',encoding='utf-8',newline='\n').write(s)
