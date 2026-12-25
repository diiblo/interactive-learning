export function titreValide(valeur) { return typeof valeur === 'string' && valeur.trim().length >= 3 && valeur.trim().length <= 80; }
export function prioriteValide(p) { return p === 'normale' || p === 'haute'; }
export function nouvelleTache(liste, titre, priorite = 'normale') {
    if (!titreValide(titre))
        throw new Error('Le titre doit comporter de 3 à 80 caractères.');
    if (!prioriteValide(priorite))
        throw new Error('Priorité inconnue.');
    const id = Math.max(0, ...liste.map(t => t.id)) + 1;
    return [...liste, { id, titre: titre.trim(), faite: false, priorite }];
}
export function changerTitre(liste, id, titre) { if (!titreValide(titre))
    throw new Error('Le titre doit comporter de 3 à 80 caractères.'); return liste.map(t => t.id === id ? { ...t, titre: titre.trim() } : t); }
export function basculer(liste, id) { return liste.map(t => t.id === id ? { ...t, faite: !t.faite } : t); }
export function supprimer(liste, id) { return liste.filter(t => t.id !== id); }
export function selectionner(liste, filtre = 'toutes', recherche = '') {
    const q = recherche.trim().toLocaleLowerCase('fr-FR');
    return liste.filter(t => (filtre === 'toutes' || (filtre === 'faites' ? t.faite : !t.faite)) && t.titre.toLocaleLowerCase('fr-FR').includes(q));
}
export function estTacheValide(t) { return t !== null && typeof t === 'object' && Number.isSafeInteger(t.id) && t.id > 0 && titreValide(t.titre) && typeof t.faite === 'boolean' && prioriteValide(t.priorite); }
