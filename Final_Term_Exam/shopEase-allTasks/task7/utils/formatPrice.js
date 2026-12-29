// 2500 -> "2,500.00"
function formatPrice(amount) {
  return amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

module.exports = formatPrice;
