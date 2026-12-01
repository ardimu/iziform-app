import io,sys
p='style.css'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''/* CV parse modal visibility hardening */
#cv-parse-modal.modal-overlay:not(.hidden) { display: flex !important; z-index: 1200; pointer-events: auto; }
#cv-parse-modal .cv-parse-modal-card { z-index: 1201; }
body.modal-open { overflow: hidden; }'''
new=r'''/* CV parse modal visibility hardening */
#cv-parse-modal { z-index: 1200 !important; }
#cv-parse-modal.modal-overlay:not(.hidden) { display: flex !important; visibility: visible !important; opacity: 1 !important; pointer-events: auto !important; }
#cv-parse-modal .cv-parse-modal-card { z-index: 1201; width: min(720px, calc(100vw - 2rem)); }
body.modal-open { overflow: hidden; }'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
