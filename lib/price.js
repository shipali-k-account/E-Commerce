// lib/price.js
export function calcUnitPrice(basePrice, color = { premium: 0 }, size = { modifier: 0 }) {
  return basePrice + (color.premium || 0) + (size.modifier || 0);
}

export function calcTotalPrice(unitPrice, qty = 1) {
  return unitPrice * Math.max(1, Number(qty || 1));
}
