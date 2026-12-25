export function normaliserNom(nom) { return nom.trim(); }
export function ajouterFavori(liste, nom) { return [...liste, { id: Math.max(0, ...liste.map(x => x.id)) + 1, nom }]; }
