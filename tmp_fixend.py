import io
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
# replace from "  } catch (err) {\n    console.error('CV upload flow failed'" to before "function handleDocLinkInput"
old = """  } catch (err) {
    console.error('CV upload flow failed', err);
    state.cvParse = { ...baseCv, reason: 'error', readable: false };
    try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal error failed', e); }
    try { showToast(t('toast.pdfError')); } catch (_) {}
  }
}

function handleDocLinkInput(qId, value) {"""
new = """  } catch (err) {
    console.error('CV upload flow failed', err);
    state.cvParse = { ...baseCv, reason: 'error', readable: false };
    try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal error failed', e); alert((typeof t==='function'?t('toast.pdfError'):'Failed to read CV') + ' (modal blocked)'); }
    try { showToast(t('toast.pdfError')); } catch (_) {}
  }
}

function handleDocLinkInput(qId, value) {"""
if old not in s:
    print('miss')
else:
    s=s.replace(old,new,1)
    io.open(p,'w',encoding='utf-8',newline='\n').write(s)
    print('ok')
