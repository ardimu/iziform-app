import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''function openCvParseModal(cvParse, options = {}) {
  const modal = document.getElementById('cv-parse-modal');
  const summary = document.getElementById('cv-parse-modal-summary');
  const desc = document.getElementById('cv-parse-modal-desc');
  const applyBtn = document.getElementById('cv-parse-apply-btn');
  if (!modal || !summary) return;
  const cv = cvParse && typeof cvParse === 'object' ? cvParse : (state.cvParse || {});
  state.pendingCvParse = { ...cv, options: { ...options } };
  const { extractHtml, missingExtract, missingExtractText } = buildCvExtractSummaryHtml(cv);
  const readable = cv.readable !== false && Boolean(CvParser.normalizeText(cv.text || ''));
  const fileName = escapeHtml(cv.fileName || t('cv.unknownFile'));
  if (desc) desc.textContent = readable ? t('cv.modalDesc') : t('cv.modalDescUnreadable');
  summary.innerHTML = `
    <div class="cv-parse-file"><b>${escapeHtml(t('cv.modalFile'))}</b><span>${fileName}</span></div>
    <div class="cv-extract-card cv-extract-card-modal">
      <div class="cv-extract-head"><b>${escapeHtml(t('cv.extractTitle'))}</b><span>${escapeHtml(t('cv.extractHint'))}</span></div>
      <div class="cv-extract-grid">${extractHtml}</div>
      <p class="cv-extract-note ${missingExtract.length ? 'is-warn' : 'is-ok'}">${escapeHtml(readable ? (missingExtract.length ? t('cv.extractMissingManual', { fields: missingExtractText }) : t('cv.extractAllOk')) : t('cv.modalUnreadableNote'))}</p>
    </div>`;
  if (applyBtn) {
    applyBtn.disabled = !readable;
    applyBtn.textContent = readable ? t('cv.modalApply') : t('cv.modalCloseOnly');
  }
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  const focusTarget = readable ? applyBtn : modal.querySelector('.modal-close');
  if (focusTarget && focusTarget.focus) focusTarget.focus({ preventScroll: true });
}'''
new=r'''function openCvParseModal(cvParse, options = {}) {
  const modal = document.getElementById('cv-parse-modal');
  const summary = document.getElementById('cv-parse-modal-summary');
  const desc = document.getElementById('cv-parse-modal-desc');
  const applyBtn = document.getElementById('cv-parse-apply-btn');
  if (!modal || !summary) { showToast(t('toast.pdfError')); return; }
  const cv = cvParse && typeof cvParse === 'object' ? cvParse : (state.cvParse || {});
  const canAutofill = options.canAutofill !== false;
  state.pendingCvParse = { ...cv, options: { ...options, canAutofill } };
  const { extractHtml, missingExtract, missingExtractText } = buildCvExtractSummaryHtml(cv);
  const readable = cv.readable !== false && Boolean(CvParser.normalizeText(cv.text || ''));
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
  }
  modal.classList.remove('hidden');
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden', 'false');
  const focusTarget = (readable && canAutofill) ? applyBtn : modal.querySelector('.modal-close');
  if (focusTarget && focusTarget.focus) focusTarget.focus({ preventScroll: true });
}'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
