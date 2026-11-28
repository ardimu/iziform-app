import io
p='app.js'
s=io.open(p,'r',encoding='utf-8').read()
old='''  const languageNote = document.getElementById('language-plan-note');
  if (languageNote) {
    const note = t('lang.allTiers');
    languageNote.textContent = note;
    languageNote.classList.toggle('hidden', !note);
    languageNote.classList.remove('locked');
  }

  applyFontStack();'''
new='''  const languageNote = document.getElementById('language-plan-note');
  if (languageNote) {
    languageNote.textContent = '';
    languageNote.classList.add('hidden');
    languageNote.classList.remove('locked');
  }

  applyFontStack();'''
if old in s:
    io.open(p,'w',encoding='utf-8',newline='').write(s.replace(old,new))
    print('ok')
else:
    print('not found')
