import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''  panel.innerHTML = `
    <span class="cv-badge">${escapeHtml(t('cv.badge'))}</span>
    <strong class="cv-title">${escapeHtml(t('cv.title'))}</strong>
    <span class="cv-subtitle">${escapeHtml(t('cv.subtitle'))}</span>
    <div class="cv-score-row">
      ${isBusiness ? `<span class="cv-score">${escapeHtml(String(match.score))}%</span>` : `<span class="cv-score cv-score-status">${escapeHtml(match.statusLabel)}</span>`}
      <span class="cv-score-label">${isBusiness ? `${escapeHtml(t('cv.scoreLabel'))} \u00B7 ${escapeHtml(match.statusLabel)}` : escapeHtml(t('cv.scoreLabel'))}</span>
    </div>
    <div class="cv-match-track"><span style="width:${Math.max(0, Math.min(100, match.score))}%"></span></div>
    ${isBusiness ? `<p class="cv-meta"><b>${escapeHtml(t('cv.matchedLabel'))}:</b> ${escapeHtml(match.matched.length ? match.matched.join(' \u00B7 ') : t('cv.noMatch'))}</p>
    <p class="cv-meta"><b>${escapeHtml(t('cv.missingLabel'))}:</b> ${escapeHtml(missing)}</p>` : `<p class="cv-meta"><b>${escapeHtml(t('cv.missingLabel'))}:</b> ${escapeHtml(missing)}</p>`}
    <div class="cv-analysis-grid ${isBusiness ? '' : 'cv-analysis-grid-simple'}">
      <div class="cv-analysis-card"><b>${escapeHtml(t('cv.analysisStrengths'))}</b><ul>${strengths.map((i) => `<li>${escapeHtml(i)}</li>`).join('') || `<li>-</li>`}</ul></div>
      <div class="cv-analysis-card"><b>${escapeHtml(t('cv.analysisNotes'))}</b><ul>${notes.map((i) => `<li>${escapeHtml(i)}</li>`).join('') || `<li>-</li>`}</ul></div>
      ${isBusiness ? `<div class="cv-analysis-card"><b>${escapeHtml(t('cv.analysisSummary'))}</b><p>${escapeHtml(analysis.summary || '-')}</p></div>` : ''}
    </div>
    ${!isBusiness ? `<div class="cv-business-teaser"><b>${escapeHtml(t('hr.businessUpsellTitle'))}</b><p>${escapeHtml(t('hr.businessUpsellDesc'))}</p><button type="button" class="cv-business-teaser-btn" onclick="openHrBusinessUpsell()">${escapeHtml(t('hr.businessUpsellCta'))}</button></div>` : ''}
    <p class="cv-disclaimer">${escapeHtml(t('cv.disclaimer'))}</p>`;'''
new=r'''  const extracted = cv.extracted || {};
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
  const missingExtractText = missingExtract.length ? missingExtract.map((k) => extractRows.find(r => r[0] === k)?.[1] || k).join(', ') : '';
  panel.innerHTML = `
    <span class="cv-badge">${escapeHtml(t('cv.badge'))}</span>
    <strong class="cv-title">${escapeHtml(t('cv.title'))}</strong>
    <span class="cv-subtitle">${escapeHtml(t('cv.subtitle'))}</span>
    <div class="cv-extract-card">
      <div class="cv-extract-head"><b>${escapeHtml(t('cv.extractTitle'))}</b><span>${escapeHtml(t('cv.extractHint'))}</span></div>
      <div class="cv-extract-grid">${extractHtml}</div>
      <p class="cv-extract-note ${missingExtract.length ? 'is-warn' : 'is-ok'}">${escapeHtml(missingExtract.length ? t('cv.extractMissingManual', { fields: missingExtractText }) : t('cv.extractAllOk'))}</p>
    </div>
    <div class="cv-score-row">
      ${isBusiness ? `<span class="cv-score">${escapeHtml(String(match.score))}%</span>` : `<span class="cv-score cv-score-status">${escapeHtml(match.statusLabel)}</span>`}
      <span class="cv-score-label">${isBusiness ? `${escapeHtml(t('cv.scoreLabel'))} \u00B7 ${escapeHtml(match.statusLabel)}` : escapeHtml(t('cv.scoreLabel'))}</span>
    </div>
    <div class="cv-match-track"><span style="width:${Math.max(0, Math.min(100, match.score))}%"></span></div>
    ${isBusiness ? `<p class="cv-meta"><b>${escapeHtml(t('cv.matchedLabel'))}:</b> ${escapeHtml(match.matched.length ? match.matched.join(' \u00B7 ') : t('cv.noMatch'))}</p>
    <p class="cv-meta"><b>${escapeHtml(t('cv.missingLabel'))}:</b> ${escapeHtml(missing)}</p>` : `<p class="cv-meta"><b>${escapeHtml(t('cv.missingLabel'))}:</b> ${escapeHtml(missing)}</p>`}
    <div class="cv-analysis-grid ${isBusiness ? '' : 'cv-analysis-grid-simple'}">
      <div class="cv-analysis-card"><b>${escapeHtml(t('cv.analysisStrengths'))}</b><ul>${strengths.map((i) => `<li>${escapeHtml(i)}</li>`).join('') || `<li>-</li>`}</ul></div>
      <div class="cv-analysis-card"><b>${escapeHtml(t('cv.analysisNotes'))}</b><ul>${notes.map((i) => `<li>${escapeHtml(i)}</li>`).join('') || `<li>-</li>`}</ul></div>
      ${isBusiness ? `<div class="cv-analysis-card"><b>${escapeHtml(t('cv.analysisSummary'))}</b><p>${escapeHtml(analysis.summary || '-')}</p></div>` : ''}
    </div>
    ${!isBusiness ? `<div class="cv-business-teaser"><b>${escapeHtml(t('hr.businessUpsellTitle'))}</b><p>${escapeHtml(t('hr.businessUpsellDesc'))}</p><button type="button" class="cv-business-teaser-btn" onclick="openHrBusinessUpsell()">${escapeHtml(t('hr.businessUpsellCta'))}</button></div>` : ''}
    <p class="cv-disclaimer">${escapeHtml(t('cv.disclaimer'))}</p>`;'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
