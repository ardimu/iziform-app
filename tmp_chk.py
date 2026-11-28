import io,re
p='style.css'
s=io.open(p,'r',encoding='utf-8').read()
# check the resulting line
m=re.search(r"content: .*?; margin-left: 0\.45",s)
print(m.group(0).encode('unicode_escape'))
