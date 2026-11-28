import io,re
p='style.css'
s=io.open(p,'r',encoding='utf-8',errors='replace').read()
for m in re.finditer(r'.{0,15}(â..).{0,15}',s):
    print(repr(m.group(0)))
