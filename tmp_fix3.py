import io
p='index.html'
s=io.open(p,'r',encoding='utf-8').read()
s=s.replace('Bahasa sistem ID/EN/�,-�-� tersedia di semua paket &amp; kedua sisi. ','')
s=s.replace('Bahasa sistem ID/EN/�,-�-� tersedia di semua paket & kedua sisi. ','')
s=s.replace('Bisa. Bahasa sistem ID/EN/�,-�-� tersedia sejak awal untuk semua tier dan kedua sisi. Fitur bahasa output di Google Sheet pelamar (ID/EN/�,-�-�) tersedia pada paket Pro dan Business.','Bisa. Fitur bahasa output di Google Sheet pelamar (ID/EN/中文) tersedia pada paket Pro dan Business.')
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
