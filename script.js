document.getElementById('payBtn').addEventListener('click', async function() {
  const amountUSD = document.getElementById('amount').value;
  const coin = document.getElementById('coin').value;

  if (!amountUSD || amountUSD <= 0) {
    alert("Enter a valid USD amount");
    return;
  }

  // Fetch live USD->NGN rate
  let rate;
  try {
    const res = await fetch('https://api.exchangerate.host/latest?base=USD&symbols=NGN');
    const data = await res.json();
    rate = data.rates.NGN;
  } catch (e) {
    alert("Error fetching FX rate. Try again.");
    return;
  }

  const amountNGN = Math.round(amountUSD * rate * 100); // Paystack expects kobo

  let handler = PaystackPop.setup({
    key: 'pk_live_b74b2d92842a32feda36c2d4cd98dc50d2944c12',
    email: 'customer@email.com',
    amount: amountNGN,
    currency: 'NGN',
    metadata: {
      custom_fields: [
        {
          display_name: "Coin",
          variable_name: "coin",
          value: coin
        },
        {
          display_name: "USD Entered",
          variable_name: "usd_amount",
          value: amountUSD
        }
      ]
    },
    callback: function(response){
      alert('Payment successful. Reference: ' + response.reference);
    },
    onClose: function(){
      alert('Transaction was not completed.');
    }
  });
  handler.openIframe();
});
