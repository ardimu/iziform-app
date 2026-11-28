import pathlib,re,sys
t=pathlib.Path('app.js').read_text(encoding='utf-8')
# find checkout modal rendering
for pat in ['checkout-qris-panel','checkout-web-panel','openCheckout','confirmCheckout','checkout-modal','qris-payment-modal','openQrisPayment','payment-modal']:
    i=t.find(pat)
    if i!=-1:
        ln=t[:i].count('\n')+1
        sys.stdout.buffer.write(f"{ln}: {pat}\n".encode('utf-8','replace'))
