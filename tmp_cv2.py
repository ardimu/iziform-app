import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''  state.cvParse = {
    ...previous, text: CvParser.normalizeText(text), filled, matched: match.matched, missing: match.missing,
    score: match.score, level: match.statusLabel, status: match.status, role: currentHrRequirement().position || '',
    requirement: currentHrRequirement(), profile, match, fileName: options.fileName || previous.fileName || '', readable: true
  };
  state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, currentHrRequirement());
  renderCurrentQuestion();
  return { applied: true, filled, match };'''
new=r'''  const extracted = {
    name: getHrAnswerValue('recruit_name') || profile.name || '',
    email: getHrAnswerValue('recruit_email') || profile.email || '',
    phone: getHrAnswerValue('recruit_wa') || profile.phone || '',
    education: getHrAnswerValue('recruit_education') || profile.education || '',
    experience: getHrAnswerValue('recruit_experience') || profile.lastExperience || (profile.years ? `${profile.years}+ ${t('cv.yearsUnit')}` : '')
  };
  const detected = ['name','email','phone','education','experience'].filter((k) => CvParser.normalizeText(extracted[k]));
  const missingExtract = ['name','email','phone','education','experience'].filter((k) => !CvParser.normalizeText(extracted[k]));
  state.cvParse = {
    ...previous, text: CvParser.normalizeText(text), filled, matched: match.matched, missing: match.missing,
    score: match.score, level: match.statusLabel, status: match.status, role: currentHrRequirement().position || '',
    requirement: currentHrRequirement(), profile, match, fileName: options.fileName || previous.fileName || '', readable: true,
    extracted, detected, missingExtract
  };
  state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, currentHrRequirement());
  renderCurrentQuestion();
  return { applied: true, filled, match, extracted, detected, missingExtract };'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
