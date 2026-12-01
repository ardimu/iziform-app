import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''  modal.classList.remove('hidden');
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden', 'false');
  const focusTarget = (readable && canAutofill) ? applyBtn : modal.querySelector('.modal-close');
  if (focusTarget && focusTarget.focus) focusTarget.focus({ preventScroll: true });'''
new=r'''  modal.classList.remove('hidden');
  modal.removeAttribute('hidden');
  modal.style.setProperty('display', 'flex', 'important');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  const focusTarget = (readable && canAutofill) ? applyBtn : modal.querySelector('.modal-close');
  if (focusTarget && focusTarget.focus) setTimeout(() => { try { focusTarget.focus({ preventScroll: true }); } catch (_) {} }, 30);'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
