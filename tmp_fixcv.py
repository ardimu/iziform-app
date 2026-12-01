import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()

old=r'''  if (qId !== 'recruit_cv') return;
  if (!hasHrCapability('pro')) {
    showToast(t('toast.cvAutofillLocked'));
    return;
  }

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
      openCvParseModal(state.cvParse, { fileName: file.name });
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
      openCvParseModal(state.cvParse, { fileName: file.name });
      showToast(result.reason === 'doc_unsupported' ? t('toast.cvDocUnsupported') : t('toast.pdfUnreadable'));
    }
  } catch (_) {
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
    openCvParseModal(state.cvParse, { fileName: file.name });
    showToast(t('toast.pdfError'));
  }'''
new=r'''  if (qId !== 'recruit_cv') return;
  const canAutofill = hasHrCapability('pro');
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
  }'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
