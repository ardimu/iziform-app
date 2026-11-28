import io,re
p='style.css'
s=io.open(p,'r',encoding='utf-8').read()
# replace any content: '<non-ascii>'; margin-left: 0.45
s=re.sub(r"content: '[^']+'; margin-left: 0\.45","content: '\\\\2022'; margin-left: 0.45",s, count=1)
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('ok')
