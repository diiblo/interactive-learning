export function displayInvoice(amount, isoDate, locale='fr-FR') {
  const date = new Date(`${isoDate}T12:00:00Z`);
  if (!Number.isFinite(amount) || Number.isNaN(date.getTime())) throw new TypeError('Facture invalide');
  return {
    date: new Intl.DateTimeFormat(locale,{dateStyle:'long',timeZone:'UTC'}).format(date),
    amount: new Intl.NumberFormat(locale,{style:'currency',currency:'EUR'}).format(amount)
  };
}
