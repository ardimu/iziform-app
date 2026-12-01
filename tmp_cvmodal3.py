import io,sys,re
p='index.html'; s=io.open(p,'r',encoding='utf-8').read()
pat=r'<div id="payment-qris-modal" class="modal-overlay hidden">'
m=re.search(pat,s)
if not m: print('no'); sys.exit(1)
new=r'''<div id="cv-parse-modal" class="modal-overlay hidden" aria-hidden="true">
    <div class="modal-card cv-parse-modal-card" role="dialog" aria-modal="true" aria-labelledby="cv-parse-modal-title">
      <button type="button" class="modal-close" onclick="closeCvParseModal()" data-i18n-aria="common.close" aria-label="Tutup">&#10005;</button>
      <span class="modal-eyebrow" data-i18n="cv.modalEyebrow">Bukti Baca CV</span>
      <h3 class="modal-title" id="cv-parse-modal-title" data-i18n="cv.modalTitle">CV berhasil dibaca</h3>
      <p class="modal-description" id="cv-parse-modal-desc" data-i18n="cv.modalDesc">Berikut ringkasan data yang terdeteksi dari CV. Data yang kosong bisa dilengkapi manual.</p>
      <div id="cv-parse-modal-summary" class="cv-parse-modal-summary"></div>
      <div class="modal-actions-row cv-parse-modal-actions">
        <button type="button" class="modal-secondary" onclick="closeCvParseModal()" data-i18n="common.close">Tutup</button>
        <button type="button" class="modal-primary" id="cv-parse-apply-btn" onclick="applyCvParseModal()" data-i18n="cv.modalApply">Terapkan &amp; Lanjutkan</button>
      </div>
    </div>
  </div>

  ''' + m.group(0)
io.open(p,'w',encoding='utf-8',newline='\n').write(s[:m.start()]+new+s[m.end():])
print('ok')
