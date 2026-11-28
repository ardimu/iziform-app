import io
p='index.html'; s=io.open(p,'r',encoding='utf-8').read()
s=s.replace('Fitur bahasa output Sheet pelamar (ID/EN/??) tersedia di paket Pro &amp; Business. Bahasa sistem tetap tersedia untuk semua tier.','Fitur bahasa output Sheet pelamar (ID/EN/中文) tersedia di paket Pro &amp; Business. Bahasa sistem tetap tersedia untuk semua tier &amp; kedua sisi.')
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
