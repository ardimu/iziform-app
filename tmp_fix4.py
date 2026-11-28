import io
p='index.html'
s=io.open(p,'r',encoding='utf-8').read()
# brute remove any remaining "Bahasa sistem..." sentences
import re
s2=re.sub(r'Bahasa sistem ID/EN/[^<]*?tersedia[^<]*?\.?\s*','',s)
io.open(p,'w',encoding='utf-8',newline='').write(s2)
print('changed', s!=s2)
