function calculateEMI() {
  const principalInput = document.getElementById('principal').value;
  const rateInput = document.getElementById('rate').value;
  const tenureInput = document.getElementById('tenure').value;
  const resultDiv = document.getElementById('result');

  if (!principalInput || !rateInput || !tenureInput) {
    alert("Please fill in all fields.");
    return;
  }

  const P = parseFloat(principalInput);
  const annualRate = parseFloat(rateInput);
  const years = parseFloat(tenureInput);

  const r = annualRate / (12 * 100); // Monthly interest rate
  const n = years * 12; // Total number of months

  let emi;
  if (annualRate === 0) {
    emi = P / n;
  } else {
    emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }

  const totalPayment = emi * n;
  const totalInterest = totalPayment - P;

  resultDiv.style.display = 'block';
  resultDiv.innerHTML = `
        <h3>Monthly EMI: <span style="color: #ba68c8">${emi.toFixed(2)}</span></h3>
        <p>Total Interest: <span style="color: #ccc">${totalInterest.toFixed(2)}</span></p>
        <p>Total Payment: <span style="font-weight: bold; color: #fff">${totalPayment.toFixed(2)}</span></p>
    `;
}