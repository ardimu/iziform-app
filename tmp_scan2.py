import io,re
p='style.css'
s=io.open(p,'r',encoding='utf-8',errors='replace').read()
for m in re.finditer(r'.{0,20}(Ã.|â..|\uFFFD).{0,20}',s):
    i=m.start()
    line=s[:i].count('\n')+1
    print(line, repr(m.group(0)))
