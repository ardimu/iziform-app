import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''    if (e.key === 'Escape' && activeModal) {
      e.preventDefault();
      if (activeModal.id === 'hr-package-modal') { closeHrPackageModal(); return; }
      if (activeModal.id === 'hr-finishing-modal') { closeHrFinishingModal(); return; }
      if (activeModal.id === 'paste-link-modal') { closePasteModal(); return; }
      if (activeModal.id === 'hr-template-preview-modal') { closeHrTemplatePreviewModal(); return; }
      if (activeModal.id === 'payment-qris-modal') { closeQrisModal(); return; }
      const closeBtn = activeModal.querySelector('.modal-close, [data-hr-package-close], [data-hr-finishing-close]');
      if (closeBtn) closeBtn.click();
      return;
    }'''
new=r'''    if (e.key === 'Escape' && activeModal) {
      e.preventDefault();
      if (activeModal.id === 'hr-package-modal') { closeHrPackageModal(); return; }
      if (activeModal.id === 'hr-finishing-modal') { closeHrFinishingModal(); return; }
      if (activeModal.id === 'paste-link-modal') { closePasteModal(); return; }
      if (activeModal.id === 'hr-template-preview-modal') { closeHrTemplatePreviewModal(); return; }
      if (activeModal.id === 'payment-qris-modal') { closeQrisModal(); return; }
      if (activeModal.id === 'cv-parse-modal') { closeCvParseModal(); return; }
      const closeBtn = activeModal.querySelector('.modal-close, [data-hr-package-close], [data-hr-finishing-close]');
      if (closeBtn) closeBtn.click();
      return;
    }'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
