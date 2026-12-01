import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''  parseProfile(text) {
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
new=r'''  parseProfile(text) {
    const clean = this.normalizeText(text);
    const raw = String(text || '').replace(/\r/g, '');
    const lines = raw.split(/\n+/).map((l) => this.normalizeText(l)).filter(Boolean);
    const emailMatch = clean.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    const phoneMatch = clean.match(/(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,4}\)?[\s.-]?)?\d{3,4}[\s.-]?\d{3,4}/);
    const cityMatch = clean.match(/(?:domisili|lokasi|location|kota|city|alamat|address)[\s:.-]*([A-Za-z\u00C0-\u024F'. ,]{2,50})/i);
    const educationMatch = clean.match(/(?:pendidikan terakhir|last education|pendidikan|education|degree|jurusan|major|\u5B66\u5386|\u6559\u80B2)[\s:.-]*([A-Za-z\u00C0-\u024F0-9/,&(). -]{3,90})/i)
      || clean.match(/((?:S1|S2|S3|D3|D4|Bachelor|Master|Diploma|Sarjana|Magister|B\.?Sc|M\.?Sc|B\.?A|M\.?A|Ph\.?D)[A-Za-z\u00C0-\u024F0-9/,&(). -]{0,80})/i);
    const yearMatch = clean.match(/(\d{1,2})\+?\s*(?:tahun|years?|yrs?|thn|\u5E74)/i);
    const skillsMatch = clean.match(/(?:skill|skills|keahlian|kemampuan|tools?|kompetensi)[\s:.-]*([A-Za-z0-9,+#/(). -]{3,140})/i);
    const expLabel = raw.match(/(?:pengalaman terakhir|posisi terakhir|last experience|latest position|current position|most recent role|position applied|jabatan terakhir|jabatan|posisi|pekerjaan terakhir|\u6700\u8FD1\u5DE5\u4F5C|\u6700\u8FD1\u804C\u4F4D|\u804C\u4F4D)[\s:.-]*([^\n\r]{3,90})/i);
    const expLine = !expLabel ? raw.match(/([A-Za-z\u00C0-\u024F/&(). -]{3,60}(?:Engineer|Developer|Designer|Manager|Analyst|Specialist|Officer|Staff|Lead|Intern|Consultant|Supervisor|Administrator|Coordinator|Recruiter|HR|Marketing|Sales|Accountant|Teacher|Nurse|Doctor|Programmer|Architect|Product|Operations|Finance)[A-Za-z\u00C0-\u024F/&(). -]{0,40})/i) : null;

    const isBadName = (v) => {
      const n = this.normalizeText(v);
      if (!n || n.length < 3 || n.length > 60) return true;
      if (/@/.test(n) || /\d{4,}/.test(n)) return true;
      if (/^(curriculum vitae|resume|cv|daftar riwayat hidup|profil|profile|personal data|data pribadi|informasi kontak|contact information|ringkasan|summary|objective|pendidikan|education|pengalaman|experience|skill|keahlian)$/i.test(n)) return true;
      if (/^(nama lengkap|full name|nama|name|email|phone|telepon|hp|wa|whatsapp|alamat|address|domisili|linkedin|github|portfolio)$/i.test(n.replace(/[:.-]/g,'').trim())) return true;
      if (!/[A-Za-z\u00C0-\u024F]/.test(n)) return true;
      const words = n.split(/\s+/).filter(Boolean);
      if (words.length < 2 || words.length > 5) return true;
      return false;
    };
    let name = '';
    const labeledName = clean.match(/(?:nama lengkap|full name|name|nama)\s*[:.-]\s*([A-Za-z\u00C0-\u024F'. ]{3,60})/i);
    if (labeledName && !isBadName(labeledName[1])) name = this.normalizeText(labeledName[1]);
    if (!name) {
      for (const line of lines.slice(0, 12)) {
        const candidate = line.replace(/^(nama lengkap|full name|name|nama)\s*[:.-]\s*/i, '').trim();
        if (!isBadName(candidate) && !/[:]/.test(candidate) && !/\b(jalan|street|jl\.?|rt|rw|kota|city)\b/i.test(candidate)) { name = candidate; break; }
      }
    }

    const lastExperience = this.normalizeText((expLabel && expLabel[1]) || (expLine && expLine[1]) || '');
    return {
      name,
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
