const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("fromCurrency");
const toSelect = document.getElementById("toCurrency");
const resultInput = document.getElementById("result");
const rateInfo = document.getElementById("rateInfo");
const lastUpdated = document.getElementById("lastUpdated");
const swapBtn = document.getElementById("swapBtn");
const refreshBtn = document.getElementById("refreshBtn");
const themeToggle = document.getElementById("themeToggle");
let rates = {};
let darkMode = true;
const currencies = [
  "USD","EUR","GBP","INR","JPY","AUD","CAD","CHF","CNY","AED"
];
currencies.forEach(code => {
  fromSelect.innerHTML += `<option value="${code}">${code}</option>`;
  toSelect.innerHTML += `<option value="${code}">${code}</option>`;
});
fromSelect.value = "USD";
toSelect.value = "INR";
async function fetchRates() {
  lastUpdated.textContent = "Updating...";
  const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
  const data = await res.json();
  rates = data.rates;
  lastUpdated.textContent = "Just now";
  convert();
}
function convert() {
  const amount = parseFloat(amountInput.value || 0);
  const from = fromSelect.value;
  const to = toSelect.value;
  if (!rates[from] || !rates[to]) return;
  const converted = (amount / rates[from]) * rates[to];
  resultInput.value = converted.toFixed(2)
  rateInfo.textContent =
    `1 ${from} = ${(rates[to] / rates[from]).toFixed(4)} ${to}`;
}
swapBtn.onclick = () => {
  [fromSelect.value, toSelect.value] =
  [toSelect.value, fromSelect.value];
  convert();
};
refreshBtn.onclick = fetchRates;
themeToggle.onclick = () => {
  darkMode = !darkMode;
  document.body.className = darkMode ? "dark" : "light";
  themeToggle.textContent = darkMode ? "🌙" : "☀️";
};
amountInput.oninput = convert;
fromSelect.onchange = convert;
toSelect.onchange = convert;
fetchRates();
