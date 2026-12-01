import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''function renderCvMatchPanel() {
  const panel = document.getElementById('cv-match-panel');
  if (!panel) return;
  const hasUpload = Boolean(state.userResponses['recruit_cv']);
  if (state.activePresetKey !== 'recruit' || !hasHrCapability('pro') || !hasUpload || !state.cvParse) {
    panel.classList.add('hidden'); panel.innerHTML = ''; return;
  }
  const cv = state.cvParse;
  const match = cv.match || HrMatcher.evaluate(cv.text || '', currentHrRequirement());
  const analysis = cv.analysis || HrCandidateAnalyzer.build({ ...cv, match }, currentHrRequirement());
  cv.match = match; cv.analysis = analysis; cv.level = match.statusLabel; cv.score = match.score; cv.status = match.status;
  const isBusiness = hasHrCapability('business');
  const strengths = (analysis.strengths || []).slice(0, isBusiness ? 5 : 2);
  const notes = (analysis.notes || []).slice(0, isBusiness ? 5 : 2);
  const missing = match.missing.length ? match.missing.slice(0, isBusiness ? 8 : 4).join(', ') : t('cv.noneMissing');
  const extracted = cv.extracted || {};
  const missingExtract = Array.isArray(cv.missingExtract) ? cv.missingExtract : [];
  const extractRows = [
    ['name', t('label.name')],
    ['email', t('label.email')],
    ['phone', t('label.phone')],
    ['education', t('label.education')],
    ['experience', t('label.experience')]
  ];
  const extractHtml = extractRows.map(([k, label]) => {
    const val = CvParser.normalizeText(extracted[k]);
    const ok = Boolean(val);
    return `<div class="cv-extract-row ${ok ? 'is-ok' : 'is-missing'}"><span class="cv-extract-label">${escapeHtml(label)}</span><span class="cv-extract-value">${escapeHtml(ok ? val : t('cv.extractNotDetected'))}</span></div>`;
  }).join('');
  const missingExtractText = missingExtract.length ? missingExtract.map((k) => extractRows.find(r => r[0] === k)?.[1] || k).join(', ') : '';'''
new=r'''function buildCvExtractSummaryHtml(cvParse) {
  const cv = cvParse && typeof cvParse === 'object' ? cvParse : {};
  const extracted = cv.extracted || {};
  const missingExtract = Array.isArray(cv.missingExtract) ? cv.missingExtract : [];
  const extractRows = [
    ['name', t('label.name')],
    ['email', t('label.email')],
    ['phone', t('label.phone')],
    ['education', t('label.education')],
    ['experience', t('label.experience')]
  ];
  const extractHtml = extractRows.map(([k, label]) => {
    const val = CvParser.normalizeText(extracted[k]);
    const ok = Boolean(val);
    return `<div class="cv-extract-row ${ok ? 'is-ok' : 'is-missing'}"><span class="cv-extract-label">${escapeHtml(label)}</span><span class="cv-extract-value">${escapeHtml(ok ? val : t('cv.extractNotDetected'))}</span><span class="cv-extract-badge ${ok ? 'is-ok' : 'is-missing'}">${escapeHtml(ok ? t('cv.extractDetected') : t('cv.extractManual'))}</span></div>`;
  }).join('');
  const missingExtractText = missingExtract.length ? missingExtract.map((k) => extractRows.find(r => r[0] === k)?.[1] || k).join(', ') : '';
  return { extractHtml, missingExtract, missingExtractText, extractRows };
}

function openCvParseModal(cvParse, options = {}) {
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
}

function closeCvParseModal() {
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
}

function renderCvMatchPanel() {
  const panel = document.getElementById('cv-match-panel');
  if (!panel) return;
  const hasUpload = Boolean(state.userResponses['recruit_cv']);
  if (state.activePresetKey !== 'recruit' || !hasHrCapability('pro') || !hasUpload || !state.cvParse) {
    panel.classList.add('hidden'); panel.innerHTML = ''; return;
  }
  const cv = state.cvParse;
  const match = cv.match || HrMatcher.evaluate(cv.text || '', currentHrRequirement());
  const analysis = cv.analysis || HrCandidateAnalyzer.build({ ...cv, match }, currentHrRequirement());
  cv.match = match; cv.analysis = analysis; cv.level = match.statusLabel; cv.score = match.score; cv.status = match.status;
  const isBusiness = hasHrCapability('business');
  const strengths = (analysis.strengths || []).slice(0, isBusiness ? 5 : 2);
  const notes = (analysis.notes || []).slice(0, isBusiness ? 5 : 2);
  const missing = match.missing.length ? match.missing.slice(0, isBusiness ? 8 : 4).join(', ') : t('cv.noneMissing');
  const { extractHtml, missingExtract, missingExtractText } = buildCvExtractSummaryHtml(cv);'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
