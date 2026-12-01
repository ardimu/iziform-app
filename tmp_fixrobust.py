import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()

old_start='async function handleFileInput(qId, file) {'
old_end='function handleDocLinkInput(qId, value) {'
start=s.index(old_start)
end=s.index(old_end)

new=r'''async function handleFileInput(qId, file) {
  if (!file) return;
  try { clearAdvanceTimer(); } catch (_) {}
  try { state.userResponses[qId] = { kind: 'upload', name: file.name, size: file.size, type: file.type, url: '', driveFileId: '' }; } catch (_) {}
  if (qId === 'recruit_cv') state.cvParse = null;
  try { renderCurrentQuestion(); } catch (e) { console.warn('renderCurrentQuestion before CV parse failed', e); }

  if (hasGoogleAccount()) {
    try {
      const uploaded = await uploadFileToHrDriveFolder(file);
      if (uploaded && uploaded.url) {
        const cur = state.userResponses[qId];
        if (cur && typeof cur === 'object') { cur.url = uploaded.url; cur.driveFileId = uploaded.id || ''; cur.driveName = uploaded.name || file.name; state.userResponses[qId] = cur; }
        try { renderCurrentQuestion(); } catch (_) {}
      }
    } catch (err) { console.warn('Drive upload skipped', err); }
  }

  if (qId !== 'recruit_cv') return;

  const canAutofill = typeof hasHrCapability === 'function' ? hasHrCapability('pro') : false;
  const req = typeof currentHrRequirement === 'function' ? currentHrRequirement() : {};
  const baseCv = {
    text: '', filled: [], matched: [], missing: [], score: 0,
    level: typeof t === 'function' ? t('cv.statusLow') : 'Low', status: 'low', role: req.position || '',
    requirement: req, profile: {}, fileName: file.name, readable: false,
    match: { matched: [], missing: [], score: 0, status: 'low', statusLabel: typeof t === 'function' ? t('cv.statusLow') : 'Low' },
    extracted: { name:'', email:'', phone:'', education:'', experience:'' },
    detected: [], missingExtract: ['name','email','phone','education','experience'], reason: 'loading'
  };

  try {
    state.cvParse = { ...baseCv };
    try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill, loading: true }); } catch (e) { console.error('openCvParseModal loading failed', e); }
    try { showToast(t('toast.pdfReading')); } catch (_) {}

    let result = { text: '', readable: false, reason: 'unreadable' };
    try {
      if (typeof CvParser !== 'undefined' && CvParser && typeof CvParser.extractText === 'function') result = await CvParser.extractText(file);
    } catch (e) { console.warn('CvParser.extractText failed', e); result = { text: '', readable: false, reason: 'error' }; }

    if (result && result.readable && result.text) {
      let profile = {};
      try { profile = CvParser.parseProfile(result.text) || {}; } catch (e) { console.warn('parseProfile failed', e); }
      let match = baseCv.match;
      try { match = HrMatcher.evaluate(result.text, req); } catch (e) { console.warn('HrMatcher.evaluate failed', e); }
      const extracted = {
        name: profile.name || '',
        email: profile.email || '',
        phone: profile.phone || '',
        education: profile.education || '',
        experience: profile.lastExperience || (profile.years ? `${profile.years}+ ${typeof t==='function'?t('cv.yearsUnit'):'years'}` : '')
      };
      const keys = ['name','email','phone','education','experience'];
      const detected = keys.filter((k) => String(extracted[k] || '').trim());
      const missingExtract = keys.filter((k) => !String(extracted[k] || '').trim());
      state.cvParse = {
        text: String(result.text || '').replace(/\s+/g, ' ').trim(), filled: [], matched: match.matched || [], missing: match.missing || [],
        score: Number(match.score) || 0, level: match.statusLabel || baseCv.level, status: match.status || 'low', role: req.position || '',
        requirement: req, profile, match, fileName: file.name, readable: true,
        extracted, detected, missingExtract
      };
      try { if (typeof HrCandidateAnalyzer !== 'undefined' && HrCandidateAnalyzer.build) state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, req); } catch (_) {}
      try { renderCvMatchPanel(); } catch (_) {}
      try { renderCandidatePortal(); } catch (_) {}
      try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal readable failed', e); }
    } else {
      state.cvParse = { ...baseCv, reason: (result && result.reason) || 'unreadable', readable: false };
      try { if (typeof HrCandidateAnalyzer !== 'undefined' && HrCandidateAnalyzer.build) state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, req); } catch (_) {}
      try { renderCvMatchPanel(); } catch (_) {}
      try { renderCandidatePortal(); } catch (_) {}
      try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal unreadable failed', e); }
      try { showToast(result && result.reason === 'doc_unsupported' ? t('toast.cvDocUnsupported') : t('toast.pdfUnreadable')); } catch (_) {}
    }
  } catch (err) {
    console.error('CV upload flow failed', err);
    state.cvParse = { ...baseCv, reason: 'error', readable: false };
    try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal error failed', e); }
    try { showToast(t('toast.pdfError')); } catch (_) {}
  }
}

'''
io.open(p,'w',encoding='utf-8',newline='\n').write(s[:start]+new+s[end:])
print('ok')
