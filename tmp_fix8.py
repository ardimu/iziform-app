import io
p='style.css'
s=io.open(p,'r',encoding='utf-8').read()
# these are mojibake in comments and content; replace safely
s=s.replace('iziForm 3.0 — Complete Standalone','iziForm 3.0 - Complete Standalone')
s=s.replace("content: '•';","content: '\\2022';")
io.open(p,'w',encoding='utf-8',newline='').write(s)
print(s.count('Ã'), s.count('â€¢'), s.count('\ufffd'))
