import io,re
p='style.css'
s=io.open(p,'r',encoding='utf-8').read()
# the bullet was replaced to literal bullet char maybe; normalize to escaped or safe
s=s.replace("content: '•';","content: '\\2022';") # if already literal
# handle actual bullet
s=s.replace("content: '\u2022';","content: '\\2022';")
io.open(p,'w',encoding='utf-8',newline='').write(s)
# show actual bytes context
idx=s.find("content:")
# check
for m in re.finditer(r"content:.*?margin-left: 0.45",s):
    print(repr(m.group(0)))
