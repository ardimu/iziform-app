import io,re
p='index.html'
s=io.open(p,'r',encoding='utf-8').read()
old='''      <div class="payment-summary">
        <span class="payment-summary-label" data-i18n="qris.paymentSummary">Ringkasan Pembayaran</span>
        <strong id="qris-payment-plan">Pro</strong>
        <span class="payment-summary-price" id="qris-payment-price">Rp29rb /form</span>
        <span id="checkout-merchant-label" class="payment-summary-merchant" data-i18n="qris.paymentMerchant">Merchant / QMID</span>
        <span id="qris-payment-merchant">IZIFORM-QRIS</span>
      </div>'''
new='''      <div class="payment-summary checkout-summary">
        <div class="checkout-summary-row">
          <span class="payment-summary-label" data-i18n="qris.paymentSummary">Ringkasan Pembayaran</span>
          <span class="checkout-currency-pill" id="checkout-currency-pill">IDR</span>
        </div>
        <strong id="qris-payment-plan">Pro</strong>
        <span class="payment-summary-price" id="qris-payment-price">Rp29rb /form</span>
        <div class="checkout-summary-meta">
          <span id="checkout-method-label" class="payment-summary-merchant">QRIS</span>
          <span id="checkout-merchant-label" class="payment-summary-merchant" data-i18n="qris.paymentMerchant">Merchant / QMID</span>
          <span id="qris-payment-merchant">IZIFORM-QRIS</span>
        </div>
      </div>'''
if old not in s:
    print('not found')
else:
    io.open(p,'w',encoding='utf-8',newline='').write(s.replace(old,new))
    print('ok')
