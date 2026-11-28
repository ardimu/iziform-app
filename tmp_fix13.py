import io
p='style.css'
b=io.open(p,'rb').read()
# replace the UTF-8 bytes for bullet U+2022 in that context
old=b"content: '\xe2\x80\xa2'; margin-left: 0.45"
new=b"content: '\\2022'; margin-left: 0.45"
print(old in b)
b=b.replace(old,new)
io.open(p,'wb').write(b)
