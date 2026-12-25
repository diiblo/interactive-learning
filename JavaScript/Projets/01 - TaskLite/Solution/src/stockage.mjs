import { estTacheValide } from './modele.mjs';
const CLE = 'tasklite-lot04';
export function charger() { try {
    const valeur = JSON.parse(localStorage.getItem(CLE) ?? '[]');
    if (!Array.isArray(valeur))
        return [];
    const ids = new Set();
    return valeur.filter(t => { if (!estTacheValide(t) || ids.has(t.id))
        return false; ids.add(t.id); return true; });
}
catch {
    return [];
} }
export function sauvegarder(liste) { try {
    localStorage.setItem(CLE, JSON.stringify(liste));
    return true;
}
catch {
    return false;
} }
