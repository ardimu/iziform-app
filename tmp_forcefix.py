import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()

old=r'''  modal.classList.remove('hidden');
  modal.removeAttribute('hidden');
  modal.setAttribute('aria-hidden', 'false');
  modal.style.cssText = 'display:flex !important; visibility:visible !important; opacity:1 !important; z-index:1200 !important; pointer-events:auto !important;';
  document.body.classList.add('modal-open');
  const focusTarget = (readable && canAutofill && !loading) ? applyBtn : modal.querySelector('.modal-close');
  if (focusTarget && focusTarget.focus) setTimeout(() => { try { focusTarget.focus({ preventScroll: true }); } catch (_) {} }, 30);'''
new=r'''  modal.classList.remove('hidden');
  modal.removeAttribute('hidden');
  modal.setAttribute('aria-hidden', 'false');
  modal.style.setProperty('display', 'flex', 'important');
  modal.style.setProperty('visibility', 'visible', 'important');
  modal.style.setProperty('opacity', '1', 'important');
  modal.style.setProperty('z-index', '1200', 'important');
  modal.style.setProperty('pointer-events', 'auto', 'important');
  document.body.classList.add('modal-open');
  const focusTarget = (readable && canAutofill && !loading) ? applyBtn : modal.querySelector('.modal-close');
  if (focusTarget && focusTarget.focus) setTimeout(() => { try { focusTarget.focus({ preventScroll: true }); } catch (_) {} }, 30);'''
if old not in s:
    print('miss'); sys.exit(1)
s=s.replace(old,new)
old2=r'''  modal.classList.add('hidden');
  modal.setAttribute('hidden', '');
  modal.style.cssText = 'display:none !important;';
  modal.setAttribute('aria-hidden', 'true');'''
new2=r'''  modal.classList.add('hidden');
  modal.setAttribute('hidden', '');
  modal.style.setProperty('display', 'none', 'important');
  modal.style.removeProperty('visibility');
  modal.style.removeProperty('opacity');
  modal.style.removeProperty('z-index');
  modal.style.removeProperty('pointer-events');
  modal.setAttribute('aria-hidden', 'true');'''
if old2 not in s:
    print('miss2'); sys.exit(1)
s=s.replace(old2,new2)
io.open(p,'w',encoding='utf-8',newline='\n').write(s)
print('ok')
