import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''    if (result.readable && result.text) {
      const out = applyCvAutofill(result.text, { fileName: file.name, auto: true });
      showToast(out && out.filled && out.filled.length ? t('toast.cvAutofilledCheck') : t('toast.pdfAutofilled'));
    }'''
new=r'''    if (result.readable && result.text) {
      const out = autoFillFromParsedCv(result.text, { fileName: file.name, auto: true, onlyEmpty: true });
      if (out && out.missingExtract && out.missingExtract.length) showToast(t('toast.cvAutofilledPartial'));
      else showToast(out && out.filled && out.filled.length ? t('toast.cvAutofilledCheck') : t('toast.pdfAutofilled'));
    }'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
