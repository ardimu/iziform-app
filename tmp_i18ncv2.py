import io
p='i18n.js'; s=io.open(p,'r',encoding='utf-8').read()
old="  'cv.extractAllOk': '\\u5173\\u952E CV \\u6570\\u636E\\u5DF2\\u6210\\u529F\\u68C0\\u6D4B\\u3002',"
new="""  'cv.extractAllOk': '\\u5173\\u952E CV \\u6570\\u636E\\u5DF2\\u6210\\u529F\\u68C0\\u6D4B\\u3002',
  'cv.extractDetected': '\\u5DF2\\u68C0\\u6D4B',
  'cv.extractManual': '\\u624B\\u52A8\\u586B\\u5199',
  'cv.modalEyebrow': 'CV \\u8BFB\\u53D6\\u8BC1\\u660E',
  'cv.modalTitle': 'CV \\u8BFB\\u53D6\\u6210\\u529F',
  'cv.modalDesc': '\\u4EE5\\u4E0B\\u662F\\u4ECE CV \\u68C0\\u6D4B\\u5230\\u7684\\u6570\\u636E\\u6458\\u8981\\u3002\\u7A7A\\u767D\\u5B57\\u6BB5\\u53EF\\u624B\\u52A8\\u8865\\u5145\\u3002',
  'cv.modalDescUnreadable': 'CV \\u6587\\u4EF6\\u5DF2\\u4E0A\\u4F20\\uFF0C\\u4F46\\u65E0\\u6CD5\\u81EA\\u52A8\\u8BFB\\u53D6\\u6587\\u672C\\u3002\\u8BF7\\u624B\\u52A8\\u586B\\u5199\\u6216\\u4E0A\\u4F20\\u53EF\\u9009\\u62E9\\u6587\\u672C\\u7684\\u6587\\u4EF6\\u3002',
  'cv.modalUnreadableNote': 'CV \\u6587\\u672C\\u65E0\\u6CD5\\u81EA\\u52A8\\u8BFB\\u53D6\\u3002\\u8FD9\\u53EF\\u80FD\\u53D1\\u751F\\u5728\\u626B\\u63CF/\\u56FE\\u7247 PDF \\u6216\\u52A0\\u5BC6\\u6587\\u4EF6\\u4E2D\\u3002',
  'cv.modalFile': 'CV \\u6587\\u4EF6',
  'cv.modalApply': '\\u5E94\\u7528\\u5E76\\u7EE7\\u7EED',
  'cv.modalCloseOnly': '\\u5173\\u95ED\\u5E76\\u624B\\u52A8\\u586B\\u5199',
  'cv.unknownFile': 'CV \\u6587\\u4EF6',"""
if old in s:
    io.open(p,'w',encoding='utf-8',newline='\n').write(s.replace(old,new)); print('ok')
else:
    print('miss')
