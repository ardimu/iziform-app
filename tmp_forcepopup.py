import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''function openCvParseModal(cvParse, options = {}) {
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
  }
  modal.classList.remove('hidden');
  modal.removeAttribute('hidden');
  modal.setAttribute('aria-hidden', 'false');
  modal.style.setProperty('display','flex','important');
  document.body.classList.add('modal-open');
  const focusTarget = (readable && canAutofill) ? applyBtn : modal.querySelector('.modal-close');
  if (focusTarget && focusTarget.focus) setTimeout(() => { try { focusTarget.focus({ preventScroll: true }); } catch (_) {} }, 30);
}'''
new=r'''function ensureCvParseModalElement() {
  let modal = document.getElementById('cv-parse-modal');
  if (modal) return modal;
  modal = document.createElement('div');
  modal.id = 'cv-parse-modal';
  modal.className = 'modal-overlay hidden';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `
    <div class="modal-card cv-parse-modal-card" role="dialog" aria-modal="true" aria-labelledby="cv-parse-modal-title">
      <button type="button" class="modal-close" onclick="closeCvParseModal()" data-i18n-aria="common.close" aria-label="Close">&#10005;</button>
      <span class="modal-eyebrow" data-i18n="cv.modalEyebrow"></span>
      <h3 class="modal-title" id="cv-parse-modal-title" data-i18n="cv.modalTitle"></h3>
      <p class="modal-description" id="cv-parse-modal-desc" data-i18n="cv.modalDesc"></p>
      <div id="cv-parse-modal-summary" class="cv-parse-modal-summary"></div>
      <div class="modal-actions-row cv-parse-modal-actions">
        <button type="button" class="modal-secondary" onclick="closeCvParseModal()" data-i18n="common.close"></button>
        <button type="button" class="modal-primary" id="cv-parse-apply-btn" onclick="applyCvParseModal()" data-i18n="cv.modalApply"></button>
      </div>
    </div>`;
  document.body.appendChild(modal);
  try { applyTranslations(); } catch (_) {}
  return modal;
}

function openCvParseModal(cvParse, options = {}) {
  const modal = ensureCvParseModalElement();
  const summary = document.getElementById('cv-parse-modal-summary');
  const desc = document.getElementById('cv-parse-modal-desc');
  const applyBtn = document.getElementById('cv-parse-apply-btn');
  if (!modal || !summary) { console.warn('CV modal missing'); showToast(t('toast.pdfError')); return; }
  const cv = cvParse && typeof cvParse === 'object' ? cvParse : (state.cvParse || {});
  const canAutofill = options.canAutofill !== false;
  state.pendingCvParse = { ...cv, options: { ...options, canAutofill } };
  const { extractHtml, missingExtract, missingExtractText } = buildCvExtractSummaryHtml(cv);
  const readable = cv.readable !== false && Boolean(CvParser.normalizeText(cv.text || ''));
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
  }
  modal.classList.remove('hidden');
  modal.removeAttribute('hidden');
  modal.setAttribute('aria-hidden', 'false');
  modal.style.setProperty('display','flex','important');
  modal.style.setProperty('visibility','visible','important');
  modal.style.setProperty('opacity','1','important');
  document.body.classList.add('modal-open');
  const focusTarget = (readable && canAutofill) ? applyBtn : modal.querySelector('.modal-close');
  if (focusTarget && focusTarget.focus) setTimeout(() => { try { focusTarget.focus({ preventScroll: true }); } catch (_) {} }, 30);
}'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
