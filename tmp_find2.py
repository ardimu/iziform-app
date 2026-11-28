import io,re
s=io.open('app.js','r',encoding='utf-8').read()
# find zh tier business note by actual unicode
idx=s.find('hr.tierBusinessNote')
# show the zh one (third occurrence)
c=0
for m in re.finditer(r"'hr\.tierBusinessNote': '([^']*)',",s):
    c+=1
    print(c,m.start(),m.group(0)[:80])
