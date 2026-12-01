import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''  parseProfile(text) {
    const clean = this.normalizeText(text);
    const nameMatch = clean.match(/(?:nama lengkap|full name|nama|name)[\s:.-]*([A-Za-z\u00C0-\u024F'. ]{3,60})/i);
    const emailMatch = clean.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    const phoneMatch = clean.match(/(?:\+?62|0)[\d\s().-]{8,18}/);
    const cityMatch = clean.match(/(?:domisili|lokasi|location|kota|city)[\s:.-]*([A-Za-z\u00C0-\u024F'. ]{2,40})/i);
    const educationMatch = clean.match(/(?:pendidikan|education|degree|jurusan|major|\u5b66\u5386)[\s:.-]*([A-Za-z\u00C0-\u024F0-9/,&(). -]{3,80})/i);
    const yearMatch = clean.match(/(\d{1,2})\+?\s*(?:tahun|years?|yrs?|thn|\u5e74)/i);
    const skillsMatch = clean.match(/(?:skill|skills|keahlian|kemampuan|tools?)[\s:.-]*([A-Za-z0-9,+#/(). -]{3,120})/i);
    return {
      name: nameMatch ? this.normalizeText(nameMatch[1]) : '',
      email: emailMatch ? emailMatch[0] : '',
      phone: phoneMatch ? this.normalizeText(phoneMatch[0]) : '',
      domicile: cityMatch ? this.normalizeText(cityMatch[1]) : '',
      education: educationMatch ? this.normalizeText(educationMatch[1]) : '',
      years: yearMatch ? Number(yearMatch[1]) : 0,
      skillsText: skillsMatch ? this.normalizeText(skillsMatch[1]) : ''
    };
  }'''
new=r'''  parseProfile(text) {
    const clean = this.normalizeText(text);
    const raw = String(text || '').replace(/\r/g, '');
    const nameMatch = clean.match(/(?:nama lengkap|full name|nama|name)[\s:.-]*([A-Za-z\u00C0-\u024F'. ]{3,60})/i);
    const emailMatch = clean.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    const phoneMatch = clean.match(/(?:\+?62|0)[\d\s().-]{8,18}/);
    const cityMatch = clean.match(/(?:domisili|lokasi|location|kota|city)[\s:.-]*([A-Za-z\u00C0-\u024F'. ]{2,40})/i);
    const educationMatch = clean.match(/(?:pendidikan terakhir|last education|pendidikan|education|degree|jurusan|major|\u5B66\u5386)[\s:.-]*([A-Za-z\u00C0-\u024F0-9/,&(). -]{3,80})/i);
    const yearMatch = clean.match(/(\d{1,2})\+?\s*(?:tahun|years?|yrs?|thn|\u5E74)/i);
    const skillsMatch = clean.match(/(?:skill|skills|keahlian|kemampuan|tools?)[\s:.-]*([A-Za-z0-9,+#/(). -]{3,120})/i);
    const expLabel = raw.match(/(?:pengalaman terakhir|posisi terakhir|last experience|latest position|current position|position|jabatan|posisi|pekerjaan terakhir|\u6700\u8FD1\u5DE5\u4F5C|\u804C\u4F4D)[\s:.-]*([^\n\r]{3,90})/i);
    const expLine = !expLabel ? raw.match(/([A-Za-z\u00C0-\u024F/&(). -]{3,60}(?:Engineer|Developer|Designer|Manager|Analyst|Specialist|Officer|Staff|Lead|Intern|Consultant|Supervisor|Administrator|Coordinator|Recruiter|HR|Marketing|Sales|Accountant|Teacher|Nurse|Doctor)[A-Za-z\u00C0-\u024F/&(). -]{0,40})/i) : null;
    const lastExperience = this.normalizeText((expLabel && expLabel[1]) || (expLine && expLine[1]) || '');
    return {
      name: nameMatch ? this.normalizeText(nameMatch[1]) : '',
      email: emailMatch ? emailMatch[0] : '',
      phone: phoneMatch ? this.normalizeText(phoneMatch[0]) : '',
      domicile: cityMatch ? this.normalizeText(cityMatch[1]) : '',
      education: educationMatch ? this.normalizeText(educationMatch[1]) : '',
      years: yearMatch ? Number(yearMatch[1]) : 0,
      skillsText: skillsMatch ? this.normalizeText(skillsMatch[1]) : '',
      lastExperience
    };
  }'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
