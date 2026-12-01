import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''  if (profile.years) setValue('recruit_experience', `${profile.years}+ ${t('cv.yearsUnit')}`);
  if (match.matched.length) setValue('recruit_skills', match.matched.join(', '));
  else if (profile.skillsText) setValue('recruit_skills', profile.skillsText);'''
new=r'''  const experienceText = profile.lastExperience || (profile.years ? `${profile.years}+ ${t('cv.yearsUnit')}` : '');
  setValue('recruit_experience', experienceText);
  if (match.matched.length) setValue('recruit_skills', match.matched.join(', '));
  else if (profile.skillsText) setValue('recruit_skills', profile.skillsText);'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
