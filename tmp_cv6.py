import io
p='i18n.js'; s=io.open(p,'r',encoding='utf-8').read()
repls={
 "  'toast.cvAutofilledCheck': 'CV terbaca. Kolom kosong terisi otomatis, mohon cek kembali.',": "  'toast.cvAutofilledCheck': 'CV terbaca. Kolom kosong terisi otomatis, mohon cek kembali.',\n  'toast.cvAutofilledPartial': 'CV terbaca. Beberapa data terisi otomatis, tapi ada field yang belum terdeteksi - silakan lengkapi manual.',",
 "  'toast.cvAutofilledCheck': 'CV parsed. Empty fields were auto-filled, please review.',": "  'toast.cvAutofilledCheck': 'CV parsed. Empty fields were auto-filled, please review.',\n  'toast.cvAutofilledPartial': 'CV parsed. Some fields were auto-filled, but some could not be detected - please complete manually.',",
 "  'toast.cvAutofilledCheck': 'CV \\u5DF2\\u8BFB\\u53D6\\u3002\\u7A7A\\u767D\\u5B57\\u6BB5\\u5DF2\\u81EA\\u52A8\\u586B\\u5199\\uFF0C\\u8BF7\\u68C0\\u67E5\\u786E\\u8BA4\\u3002',": "  'toast.cvAutofilledCheck': 'CV \\u5DF2\\u8BFB\\u53D6\\u3002\\u7A7A\\u767D\\u5B57\\u6BB5\\u5DF2\\u81EA\\u52A8\\u586B\\u5199\\uFF0C\\u8BF7\\u68C0\\u67E5\\u786E\\u8BA4\\u3002',\n  'toast.cvAutofilledPartial': 'CV \\u5DF2\\u8BFB\\u53D6\\u3002\\u90E8\\u5206\\u5B57\\u6BB5\\u5DF2\\u81EA\\u52A8\\u586B\\u5199\\uFF0C\\u4F46\\u6709\\u4E9B\\u672A\\u80FD\\u68C0\\u6D4B\\u5230 - \\u8BF7\\u624B\\u52A8\\u8865\\u5145\\u3002',",
}
for o,n in repls.items():
    if o in s: s=s.replace(o,n); print('ok')
    else: print('miss')
io.open(p,'w',encoding='utf-8',newline='\n').write(s)
