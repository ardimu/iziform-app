import io
p='app.js'; s=io.open(p,'r',encoding='utf-8').read()
old='''  for (const tab of tabs) {
    const range = encodeURIComponent(`${tab.name}!A1`);
    await googleApiFetch(`${GOOGLE_SHEETS_API}/${encodeURIComponent(sheetId)}/values/${range}?valueInputOption=RAW`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ values: [tab.columns] })
    });
  }
}

async function appendRecruitmentRowsToGoogleSheet(payload) {
  if (!state.hrSheetId) {
    const id = await provisionGoogleSheet({ silent: true });
    if (!id) throw new Error('sheet_not_ready');
  }
  const tabs = Array.isArray(payload.sheetTabs) && payload.sheetTabs.length ? payload.sheetTabs : getHrSheetTabDefinitions();
  await ensureHrSheetTabsAndHeaders(state.hrSheetId, tabs);
  for (const tab of tabs) {
    const rows = Array.isArray(tab.rows) && tab.rows.length ? tab.rows : [];
    if (!rows.length) continue;
    const range = encodeURIComponent(`${tab.name}!A:A`);
    await googleApiFetch(`${GOOGLE_SHEETS_API}/${encodeURIComponent(state.hrSheetId)}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ values: rows })
    });
  }
  return { ok: true, simulated: false, message: t('hr.sheetAppendOk') };
}'''
new='''  for (const tab of tabs) {
    const range = encodeURIComponent(`'${String(tab.name).replace(/'/g, "''")}'!A1`);
    await googleApiFetch(`${GOOGLE_SHEETS_API}/${encodeURIComponent(sheetId)}/values/${range}?valueInputOption=RAW`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ values: [tab.columns] })
    });
  }
}

async function appendRecruitmentRowsToGoogleSheet(payload) {
  if (!state.hrSheetId) {
    const id = await provisionGoogleSheet({ silent: true });
    if (!id) throw new Error('sheet_not_ready');
  }
  const tabs = Array.isArray(payload.sheetTabs) && payload.sheetTabs.length ? payload.sheetTabs : getHrSheetTabDefinitions();
  await ensureHrSheetTabsAndHeaders(state.hrSheetId, tabs);
  for (const tab of tabs) {
    const rows = Array.isArray(tab.rows) && tab.rows.length ? tab.rows : [];
    if (!rows.length) continue;
    const range = encodeURIComponent(`'${String(tab.name).replace(/'/g, "''")}'!A:A`);
    await googleApiFetch(`${GOOGLE_SHEETS_API}/${encodeURIComponent(state.hrSheetId)}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ values: rows })
    });
  }
  return { ok: true, simulated: false, message: t('hr.sheetAppendOk') };
}'''
if old in s:
    io.open(p,'w',encoding='utf-8',newline='').write(s.replace(old,new)); print('ok')
else:
    print('miss')
