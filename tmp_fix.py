import io
p='app.js'
s=io.open(p,'r',encoding='utf-8').read()
old="    'lang.allTiers': 'System languages ID / EN / �,-�-� are available for all tiers & both sides',\n    'controls.display': 'Appearance',\n    'controls.displayAria': 'Open appearance settings',\n    'controls.theme': 'UI accent',"
new="    'controls.display': 'Appearance',\n    'controls.displayAria': 'Open appearance settings',\n    'controls.theme': 'Theme',"
if old not in s:
    print('not found')
else:
    io.open(p,'w',encoding='utf-8',newline='').write(s.replace(old,new))
    print('ok')
