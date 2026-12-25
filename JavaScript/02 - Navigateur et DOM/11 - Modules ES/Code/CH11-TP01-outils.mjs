export function prixTTC(prix, taux) { return prix * (1 + taux); }
export function formatEuro(montant) { return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(montant); }
