import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''function closeCvParseModal() {
  const modal = document.getElementById('cv-parse-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  state.pendingCvParse = null;
}

function applyCvParseModal() {
  const pending = state.pendingCvParse;
  if (!pending || !pending.text) { closeCvParseModal(); return; }
  const out = autoFillFromParsedCv(pending.text, { fileName: pending.fileName || '', auto: true, onlyEmpty: true });
  closeCvParseModal();
  if (out && out.missingExtract && out.missingExtract.length) showToast(t('toast.cvAutofilledPartial'));
  else showToast(out && out.filled && out.filled.length ? t('toast.cvAutofilledCheck') : t('toast.pdfAutofilled'));
}'''
new=r'''function closeCvParseModal() {
  const modal = document.getElementById('cv-parse-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
  state.pendingCvParse = null;
}

function applyCvParseModal() {
  const pending = state.pendingCvParse;
  if (!pending || !pending.text) { closeCvParseModal(); return; }
  if (pending.options && pending.options.canAutofill === false) { showToast(t('toast.cvAutofillLocked')); return; }
  const out = autoFillFromParsedCv(pending.text, { fileName: pending.fileName || '', auto: true, onlyEmpty: true });
  closeCvParseModal();
  if (out && out.missingExtract && out.missingExtract.length) showToast(t('toast.cvAutofilledPartial'));
  else showToast(out && out.filled && out.filled.length ? t('toast.cvAutofilledCheck') : t('toast.pdfAutofilled'));
}'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
