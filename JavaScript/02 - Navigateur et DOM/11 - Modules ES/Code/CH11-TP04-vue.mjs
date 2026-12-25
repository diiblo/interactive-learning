export function rendreMontant(element, montant) { element.textContent = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(montant); }
