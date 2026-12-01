import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old=r'''      } else {
        state.cvParse = { ...baseCv, reason: (result && result.reason) || 'unreadable', readable: false };
        try { if (typeof HrCandidateAnalyzer !== 'undefined' && HrCandidateAnalyzer.build) state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, req); } catch (_) {}
        try { renderCvMatchPanel(); } catch (_) {}
        try { renderCandidatePortal(); } catch (_) {}
        try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal unreadable failed', e); }
        try { showToast(result && result.reason === 'doc_unsupported' ? t('toast.cvDocUnsupported') : t('toast.pdfUnreadable')); } catch (_) {}
      }
    }
  } catch (err) {
    console.error('CV upload flow failed', err);
    state.cvParse = { ...baseCv, reason: 'error', readable: false };
    try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal error failed', e); }
    try { showToast(t('toast.pdfError')); } catch (_) {}
  }
}'''
new=r'''      } else {
        state.cvParse = { ...baseCv, reason: (result && result.reason) || 'unreadable', readable: false };
        try { if (typeof HrCandidateAnalyzer !== 'undefined' && HrCandidateAnalyzer.build) state.cvParse.analysis = HrCandidateAnalyzer.build(state.cvParse, req); } catch (_) {}
        try { renderCvMatchPanel(); } catch (_) {}
        try { renderCandidatePortal(); } catch (_) {}
        try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal unreadable failed', e); }
        try { showToast(result && result.reason === 'doc_unsupported' ? t('toast.cvDocUnsupported') : t('toast.pdfUnreadable')); } catch (_) {}
      }
    } catch (err) {
      console.error('CV upload flow failed', err);
      state.cvParse = { ...baseCv, reason: 'error', readable: false };
      try { openCvParseModal(state.cvParse, { fileName: file.name, canAutofill }); } catch (e) { console.error('openCvParseModal error failed', e); }
      try { showToast(t('toast.pdfError')); } catch (_) {}
    }
  } catch (fatalErr) {
    console.error('CV handler fatal', fatalErr);
    try { showToast(t('toast.pdfError')); } catch (_) {}
    try { alert('CV berhasil diunggah, tapi popup gagal dibuka. Cek Console browser (F12).'); } catch (_) {}
  }
}'''
if old not in s:
    print('miss'); sys.exit(1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new))
print('ok')
