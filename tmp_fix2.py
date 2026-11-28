import io
p='app.js'
s=io.open(p,'r',encoding='utf-8').read()
# remove remaining lang.allTiers in en (corrupted) and any others by key
import re
n, c = re.subn(r"\s*'lang\.allTiers':\s*'[^']*',\n", "\n", s)
io.open(p,'w',encoding='utf-8',newline='').write(n)
print('replaced', c)
