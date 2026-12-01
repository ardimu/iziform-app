import io,sys
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()

# 1) make uploadFileToHrDriveFolder silent/non-interactive
old_drive=r'''async function uploadFileToHrDriveFolder(file, options = {}) {
  if (!file || !hasGoogleAccount()) return null;
  const folderId = options.folderId || await ensureHrDriveFolder();
  await ensureGoogleAccessToken(false).catch(() => ensureGoogleAccessToken(true));
  const boundary = 'iziform_' + Math.random().toString(36).slice(2);
  const metadata = { name: file.name || 'upload', parents: folderId ? [folderId] : undefined };
  const body = new Blob([
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadata)}\r\n`,
    `--${boundary}\r\nContent-Type: ${file.type || 'application/octet-stream'}\r\n\r\n`,
    file,
    `\r\n--${boundary}--`
  ], { type: `multipart/related; boundary=${boundary}` });
  const res = await googleApiFetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink,webContentLink', {
    method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${boundary}` }, body
  });
  try { await googleApiFetch(`${GOOGLE_DRIVE_API}/${encodeURIComponent(res.id)}/permissions`, { method:'POST', headers:{'Content-Type':'application/json; charset=utf-8'}, body: JSON.stringify({ role:'reader', type:'anyone' }) }); } catch (_) {}
  const info = await googleApiFetch(`${GOOGLE_DRIVE_API}/${encodeURIComponent(res.id)}?fields=id,name,webViewLink,webContentLink`, { method:'GET' });
  return { id: info.id, name: info.name || file.name, url: info.webViewLink || info.webContentLink || `https://drive.google.com/file/d/${info.id}/view` };
}'''
new_drive=r'''async function uploadFileToHrDriveFolder(file, options = {}) {
  if (!file || !hasGoogleAccount()) return null;
  try { await ensureGoogleAccessToken(false); } catch (_) { return null; }
  let folderId = options.folderId || null;
  try { folderId = folderId || await ensureHrDriveFolder({ interactive: false }); } catch (_) { return null; }
  if (!folderId) return null;
  const boundary = 'iziform_' + Math.random().toString(36).slice(2);
  const metadata = { name: file.name || 'upload', parents: [folderId] };
  const body = new Blob([
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadata)}\r\n`,
    `--${boundary}\r\nContent-Type: ${file.type || 'application/octet-stream'}\r\n\r\n`,
    file,
    `\r\n--${boundary}--`
  ], { type: `multipart/related; boundary=${boundary}` });
  const res = await googleApiFetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink,webContentLink', {
    method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${boundary}` }, body
  }, false);
  try { await googleApiFetch(`${GOOGLE_DRIVE_API}/${encodeURIComponent(res.id)}/permissions`, { method:'POST', headers:{'Content-Type':'application/json; charset=utf-8'}, body: JSON.stringify({ role:'reader', type:'anyone' }) }, false); } catch (_) {}
  const info = await googleApiFetch(`${GOOGLE_DRIVE_API}/${encodeURIComponent(res.id)}?fields=id,name,webViewLink,webContentLink`, { method:'GET' }, false);
  return { id: info.id, name: info.name || file.name, url: info.webViewLink || info.webContentLink || `https://drive.google.com/file/d/${info.id}/view` };
}'''
if old_drive not in s:
    print('miss drive'); sys.exit(1)
s=s.replace(old_drive,new_drive)

# 2) ensureHrDriveFolder non-interactive by default option
old_folder=r'''async function ensureHrDriveFolder() {
  if (!hasGoogleAccount()) return null;
  await ensureGoogleAccessToken(false).catch(() => ensureGoogleAccessToken(true));'''
new_folder=r'''async function ensureHrDriveFolder(options = {}) {
  const interactive = options.interactive === true;
  if (!hasGoogleAccount()) return null;
  try { await ensureGoogleAccessToken(interactive); } catch (_) { return null; }'''
if old_folder not in s:
    print('miss folder'); sys.exit(1)
s=s.replace(old_folder,new_folder)

# 3) in handleFileInput, move Drive upload to background non-blocking
old_upload=r'''  if (hasGoogleAccount()) {
    try {
      const uploaded = await uploadFileToHrDriveFolder(file);
      if (uploaded && uploaded.url) {
        const cur = state.userResponses[qId];
        if (cur && typeof cur === 'object') { cur.url = uploaded.url; cur.driveFileId = uploaded.id || ''; cur.driveName = uploaded.name || file.name; state.userResponses[qId] = cur; }
        try { renderCurrentQuestion(); } catch (_) {}
      }
    } catch (err) { console.warn('Drive upload skipped', err); }
  }

  if (qId !== 'recruit_cv') return;'''
new_upload=r'''  if (qId !== 'recruit_cv') {
    if (hasGoogleAccount()) {
      uploadFileToHrDriveFolder(file).then((uploaded) => {
        if (uploaded && uploaded.url) {
          const cur = state.userResponses[qId];
          if (cur && typeof cur === 'object') { cur.url = uploaded.url; cur.driveFileId = uploaded.id || ''; cur.driveName = uploaded.name || file.name; state.userResponses[qId] = cur; }
        }
      }).catch((err) => console.warn('Drive upload skipped', err));
    }
    return;
  }

  // CV flow: parse + modal first, Drive upload in background (no blocking OAuth popup)
  if (hasGoogleAccount()) {
    uploadFileToHrDriveFolder(file).then((uploaded) => {
      if (uploaded && uploaded.url) {
        const cur = state.userResponses[qId];
        if (cur && typeof cur === 'object') { cur.url = uploaded.url; cur.driveFileId = uploaded.id || ''; cur.driveName = uploaded.name || file.name; state.userResponses[qId] = cur; }
      }
    }).catch((err) => console.warn('Drive upload skipped', err));
  }'''
if old_upload not in s:
    print('miss upload'); sys.exit(1)
s=s.replace(old_upload,new_upload)

io.open(p,'w',encoding='utf-8',newline='\n').write(s)
print('ok')
