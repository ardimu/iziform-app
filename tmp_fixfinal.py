import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''async function handleFileInput(qId, file) {
  if (!file) return;
  clearAdvanceTimer();
  state.userResponses[qId] = { kind: 'upload', name: file.name, size: file.size, type: file.type, url: '', driveFileId: '' };
  if (qId === 'recruit_cv') state.cvParse = null;
  renderCurrentQuestion();

  if (hasGoogleAccount()) {
    try {
      const uploaded = await uploadFileToHrDriveFolder(file);
      if (uploaded && uploaded.url) {
        const cur = state.userResponses[qId];
        if (cur && typeof cur === 'object') { cur.url = uploaded.url; cur.driveFileId = uploaded.id || ''; cur.driveName = uploaded.name || file.name; state.userResponses[qId] = cur; }
        renderCurrentQuestion();
      }
    } catch (err) { console.warn('Drive upload skipped', err); }
  }

  if (qId !== 'recruit_cv') return;
  const canAutofill = hasHrCapability('pro');
  state.cvParse = {
    text: '', filled: [], matched: [], missing: [], score: 0,
    level: t('cv.statusLow'), status: 'low', role: currentHrRequirement().position || '',
    requirement: currentHrRequirement(), profile: {}, fileName: file.name, readable: false,
    match: HrMatcher.evaluate('', currentHrRequirement()),
    extracted: { name:'', email:'', phone:'', education:'', experience:'' },
    detected: [], missingExtract: ['name','email','phone','education','experience'], reason: 'loading'
  };
  openCvParseModal(state.cvParse, { fileName: file.name, canAutofill, loading: true });
  showToast(t('toast.pdfReading'));
  try {
    const result = await CvParser.extractText(file);
    if (result.readable && result.text) {
      const profile = CvParser.parseProfile(result.text);
      const match = HrMatcher.evaluate(result.text, currentHrRequirement());
      const extracted = {
        name: profile.name || '',
        email: profile.email || '',
        phone: profile.phone || '',
        education: profile.education || '',
        experience: profile.lastExperience || (profile.years ? `${profile.years}+ ${t('cv.yearsUnit')}` : '')
      };
      const detected = ['name','email','phone','education','experience'].filter((k) => CvParser.normalizeText(extracted[k]));
      const missingExtract = ['name','email','phone','education','experience'].filter((k) => !CvParser.normalizeText(extracted[k]));
      state.cvParse = {
        text: CvParser.normalizeText(result.text), filled: [], matched: match.matched, missing: match.missing,
        score: match.score, level: match.statusLabel, status: match.status, role: currentHrRequirement().position || '',
        requirement: currentHrRequirement(), profile, match, fileName: file.name, readable: true,
        extracted, detected, missingExtract
      };
      state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, currentHrRequirement());
      renderCvMatchPanel();
      renderCandidatePortal();
      openCvParseModal(state.cvParse, { fileName: file.name, canAutofill });
    } else {
      state.cvParse = {
        text: '', filled: [], matched: [], missing: [], score: 0,
        level: t('cv.statusLow'), status: 'low', role: currentHrRequirement().position || '',
        requirement: currentHrRequirement(), profile: {}, fileName: file.name, readable: false,
        match: HrMatcher.evaluate('', currentHrRequirement()),
        extracted: { name:'', email:'', phone:'', education:'', experience:'' },
        detected: [], missingExtract: ['name','email','phone','education','experience'], reason: result.reason || 'unreadable'
      };
      state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, currentHrRequirement());
      renderCvMatchPanel();
      renderCandidatePortal();
      openCvParseModal(state.cvParse, { fileName: file.name, canAutofill });
      showToast(result.reason === 'doc_unsupported' ? t('toast.cvDocUnsupported') : t('toast.pdfUnreadable'));
    }
  } catch (err) {
    console.warn('CV parse failed', err);
    state.cvParse = {
      text: '', filled: [], matched: [], missing: [], score: 0,
      level: t('cv.statusLow'), status: 'low', role: currentHrRequirement().position || '',
      requirement: currentHrRequirement(), profile: {}, fileName: file.name, readable: false,
      match: HrMatcher.evaluate('', currentHrRequirement()),
      extracted: { name:'', email:'', phone:'', education:'', experience:'' },
      detected: [], missingExtract: ['name','email','phone','education','experience'], reason: 'error'
    };
    state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, currentHrRequirement());
    renderCvMatchPanel();
    renderCandidatePortal();
    openCvParseModal(state.cvParse, { fileName: file.name, canAutofill });
    showToast(t('toast.pdfError'));
  }
}'''
new=r'''async function handleFileInput(qId, file) {
  if (!file) return;
  clearAdvanceTimer();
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
  const baseCv = {
    text: '', filled: [], matched: [], missing: [], score: 0,
    level: typeof t === 'function' ? t('cv.statusLow') : 'Low', status: 'low', role: (typeof currentHrRequirement === 'function' ? currentHrRequirement().position : '') || '',
    requirement: typeof currentHrRequirement === 'function' ? currentHrRequirement() : {},
    profile: {}, fileName: file.name, readable: false,
    match: typeof HrMatcher !== 'undefined' && HrMatcher.evaluate ? HrMatcher.evaluate('', typeof currentHrRequirement === 'function' ? currentHrRequirement() : {}) : {},
    extracted: { name:'', email:'', phone:'', education:'', experience:'' },
    detected: [], missingExtract: ['name','email','phone','education','experience'], reason: 'loading'
  };
  state.cvParse = baseCv;
  try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill, loading: true }); } catch (e) { console.warn('openCvParseModal loading failed', e); }
  try { showToast(t('toast.pdfReading')); } catch (_) {}

  try {
    const result = typeof CvParser !== 'undefined' && CvParser.extractText ? await CvParser.extractText(file) : { text: '', readable: false, reason: 'unreadable' };
    if (result && result.readable && result.text) {
      const profile = CvParser.parseProfile(result.text);
      const req = typeof currentHrRequirement === 'function' ? currentHrRequirement() : {};
      const match = HrMatcher.evaluate(result.text, req);
      const extracted = {
        name: profile.name || '',
        email: profile.email || '',
        phone: profile.phone || '',
        education: profile.education || '',
        experience: profile.lastExperience || (profile.years ? `${profile.years}+ ${t('cv.yearsUnit')}` : '')
      };
      const keys = ['name','email','phone','education','experience'];
      const detected = keys.filter((k) => CvParser.normalizeText(extracted[k]));
      const missingExtract = keys.filter((k) => !CvParser.normalizeText(extracted[k]));
      state.cvParse = {
        text: CvParser.normalizeText(result.text), filled: [], matched: match.matched || [], missing: match.missing || [],
        score: match.score || 0, level: match.statusLabel || baseCv.level, status: match.status || 'low', role: req.position || '',
        requirement: req, profile, match, fileName: file.name, readable: true,
        extracted, detected, missingExtract
      };
      try { state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, req); } catch (_) {}
      try { renderCvMatchPanel(); } catch (_) {}
      try { renderCandidatePortal(); } catch (_) {}
      openCvParseModal(state.cvParse, { fileName: file.name, canAutofill });
    } else {
      state.cvParse = {
        ...baseCv, reason: (result && result.reason) || 'unreadable', readable: false
      };
      try { state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, baseCv.requirement); } catch (_) {}
      try { renderCvMatchPanel(); } catch (_) {}
      try { renderCandidatePortal(); } catch (_) {}
      openCvParseModal(state.cvParse, { fileName: file.name, canAutofill });
      try { showToast(result && result.reason === 'doc_unsupported' ? t('toast.cvDocUnsupported') : t('toast.pdfUnreadable')); } catch (_) {}
    }
  } catch (err) {
    console.warn('CV parse failed', err);
    state.cvParse = { ...baseCv, reason: 'error', readable: false };
    try { state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, baseCv.requirement); } catch (_) {}
    try { renderCvMatchPanel(); } catch (_) {}
    try { renderCandidatePortal(); } catch (_) {}
    try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal failed', e); alert(t('toast.pdfError')); }
    try { showToast(t('toast.pdfError')); } catch (_) {}
  }
}'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
