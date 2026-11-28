import io
p='style.css'
s=io.open(p,'r',encoding='utf-8',errors='replace').read()
s=s.replace("content: '•'; margin-left: 0.45", "content: '\\2022'; margin-left: 0.45")
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
