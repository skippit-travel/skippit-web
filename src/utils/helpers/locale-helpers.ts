export function formatCurrency(value: number, locale = 'en-US', currency = 'EUR') {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: currency }).format(value);
}
