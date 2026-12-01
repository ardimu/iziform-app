import io,sys,re
p='index.html'; s=io.open(p,'r',encoding='utf-8').read()
pat=r'<input type="file" id="candidate-cv-picker"[\s\S]*?<button type="button" onclick="jumpToQuestionById\(\'recruit_cv\'\)" class="btn btn-secondary" data-i18n="portal.jumpCv">Isi CV</button>\s*</div>\s*</div>'
m=re.search(pat,s)
if not m:
    print('miss'); sys.exit(1)
new=r'''<div id="candidate-cv-status-card" class="candidate-cv-card candidate-cv-status-card">
            <div class="candidate-cv-drop-icon">CV</div>
            <div class="candidate-cv-drop-copy">
              <strong data-i18n="portal.cvStatusTitle">Unggah CV di bagian Dokumen</strong>
              <span data-i18n="portal.cvStatusHint">Gunakan satu kolom unggah CV pada langkah Dokumen. Setelah file dipilih, hasil baca CV akan muncul otomatis.</span>
              <p id="candidate-cv-state" data-i18n="portal.cvEmpty">Belum ada CV diunggah</p>
            </div>
            <div class="candidate-cv-actions">
              <span id="candidate-cv-autofill-badge" class="candidate-autofill-badge hidden"></span>
              <span id="candidate-cv-match" class="candidate-match-badge" data-i18n="portal.matchLabel">Kecocokan</span>
              <button type="button" onclick="jumpToQuestionById('recruit_cv')" class="btn btn-secondary" data-i18n="portal.jumpCv">Buka Unggah CV</button>
            </div>
          </div>'''
io.open(p,'w',encoding='utf-8',newline='\n').write(s[:m.start()]+new+s[m.end():])
print('ok')
