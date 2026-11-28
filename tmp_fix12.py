import io,re
p='style.css'
s=io.open(p,'r',encoding='utf-8').read()
s=s.replace("content: '\u2022';","content: '\\2022';")
# fallback: replace the actual unicode char in file
s=s.replace("content: '•';","content: '\\2022';")
io.open(p,'w',encoding='utf-8',newline='').write(s)
print([m.group(0) for m in re.finditer(r"content: '.{1,3}'; margin-left: 0.45",s)])
