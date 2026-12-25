export function calculerTotal(prix, quantite) { if (!Number.isFinite(prix) || prix < 0 || !Number.isInteger(quantite) || quantite < 1)
    throw new Error('Valeurs invalides'); return prix * quantite; }
