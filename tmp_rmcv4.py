import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
s=s.replace("  const cvDropHint = document.getElementById('candidate-cv-drop-hint');\n  if (cvDropHint) cvDropHint.textContent = autofillEnabled ? t('portal.cvDropHint') : t('portal.cvDropHintFree');\n", "",1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s)
print('ok' if "candidate-cv-drop-hint" not in s else 'still')
