export const USD_TO_INR = 1; // Prices are already stored in INR

export const toINR = (amount) => {
  const n = Number(amount) || 0;
  const inr = Math.round(n * USD_TO_INR * 100) / 100;
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(inr);
};

export default toINR;
