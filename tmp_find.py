import io,re
s=io.open('app.js','r',encoding='utf-8').read()
m=re.search(r"hr\.tierBusinessNote.*\n.*hr\.packageRecommended",s)
print(m.group(0) if m else 'no')
m=re.search(r"hr\.fontPairLabel.*\n(?:.*\n){0,8}.*hr\.fontPairFriendly",s)
print('---')
print(m.group(0)[:400] if m else 'no')
