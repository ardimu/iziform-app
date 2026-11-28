import io,re,sys
for p in ['app.js','index.html','style.css']:
    s=io.open(p,'r',encoding='utf-8').read()
    qm=len(re.findall(r'\?{3,}',s))
    uff=s.count('\ufffd')
    moj=len(re.findall(r'Ã.|â[\x80-\xBF]{1,3}',s))
    sys.stdout.buffer.write(f'{p} qm={qm} ufffd={uff} moj={moj}\n'.encode('utf-8'))
