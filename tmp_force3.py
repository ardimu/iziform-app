import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''function closeCvParseModal() {
  const modal = document.getElementById('cv-parse-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('hidden', '');
  modal.style.setProperty('display', 'none', 'important');
  modal.setAttribute('aria-hidden', 'true');
  state.pendingCvParse = null;
  if (!document.querySelector('.modal-overlay:not(.hidden)')) document.body.classList.remove('modal-open');
}'''
new=r'''function closeCvParseModal() {
  const modal = document.getElementById('cv-parse-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('hidden', '');
  modal.style.cssText = 'display:none !important;';
  modal.setAttribute('aria-hidden', 'true');
  state.pendingCvParse = null;
  if (!document.querySelector('.modal-overlay:not(.hidden)')) document.body.classList.remove('modal-open');
}'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
