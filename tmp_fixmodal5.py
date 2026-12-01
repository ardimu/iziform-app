import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''  const readable = cv.readable !== false && Boolean(CvParser.normalizeText(cv.text || ''));
  const fileName = escapeHtml(cv.fileName || t('cv.unknownFile'));
  if (desc) desc.textContent = readable ? t('cv.modalDesc') : t('cv.modalDescUnreadable');
  const lockNote = (!canAutofill && readable) ? `<p class="cv-extract-note is-warn">${escapeHtml(t('cv.modalLockedNote'))}</p>` : '';
  summary.innerHTML = `
    <div class="cv-parse-file"><b>${escapeHtml(t('cv.modalFile'))}</b><span>${fileName}</span></div>
    <div class="cv-extract-card cv-extract-card-modal">
      <div class="cv-extract-head"><b>${escapeHtml(t('cv.extractTitle'))}</b><span>${escapeHtml(t('cv.extractHint'))}</span></div>
      <div class="cv-extract-grid">${extractHtml}</div>
      <p class="cv-extract-note ${missingExtract.length ? 'is-warn' : 'is-ok'}">${escapeHtml(readable ? (missingExtract.length ? t('cv.extractMissingManual', { fields: missingExtractText }) : t('cv.extractAllOk')) : t('cv.modalUnreadableNote'))}</p>
      ${lockNote}
    </div>`;
  if (applyBtn) {
    const disabled = !readable || !canAutofill;
    applyBtn.disabled = disabled;
    applyBtn.textContent = !readable ? t('cv.modalCloseOnly') : (!canAutofill ? t('cv.modalApplyLocked') : t('cv.modalApply'));
  }'''
new=r'''  const readable = cv.readable !== false && Boolean(CvParser.normalizeText(cv.text || ''));
  const loading = options.loading === true;
  const fileName = escapeHtml(cv.fileName || t('cv.unknownFile'));
  if (desc) desc.textContent = loading ? t('cv.modalDescLoading') : (readable ? t('cv.modalDesc') : t('cv.modalDescUnreadable'));
  const lockNote = (!canAutofill && readable && !loading) ? `<p class="cv-extract-note is-warn">${escapeHtml(t('cv.modalLockedNote'))}</p>` : '';
  summary.innerHTML = `
    <div class="cv-parse-file"><b>${escapeHtml(t('cv.modalFile'))}</b><span>${fileName}</span></div>
    <div class="cv-extract-card cv-extract-card-modal">
      <div class="cv-extract-head"><b>${escapeHtml(t('cv.extractTitle'))}</b><span>${escapeHtml(loading ? t('cv.modalLoadingBadge') : t('cv.extractHint'))}</span></div>
      <div class="cv-extract-grid">${extractHtml}</div>
      <p class="cv-extract-note ${loading ? 'is-warn' : (missingExtract.length ? 'is-warn' : 'is-ok')}">${escapeHtml(loading ? t('cv.modalLoadingNote') : (readable ? (missingExtract.length ? t('cv.extractMissingManual', { fields: missingExtractText }) : t('cv.extractAllOk')) : t('cv.modalUnreadableNote')))}</p>
      ${lockNote}
    </div>`;
  if (applyBtn) {
    const disabled = loading || !readable || !canAutofill;
    applyBtn.disabled = disabled;
    applyBtn.textContent = loading ? t('cv.modalLoadingBtn') : (!readable ? t('cv.modalCloseOnly') : (!canAutofill ? t('cv.modalApplyLocked') : t('cv.modalApply')));
  }'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
