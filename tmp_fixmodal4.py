import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''  if (qId !== 'recruit_cv') return;
  const canAutofill = hasHrCapability('pro');
  showToast(t('toast.pdfReading'));
  try {
    const result = await CvParser.extractText(file);'''
new=r'''  if (qId !== 'recruit_cv') return;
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
    const result = await CvParser.extractText(file);'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
