const CLE = 'js-lot04-favoris-module';
export function charger() { try {
    const data = JSON.parse(localStorage.getItem(CLE) ?? '[]');
    return Array.isArray(data) ? data.filter(x => x && Number.isSafeInteger(x.id) && typeof x.nom === 'string' && x.nom.trim().length >= 2) : [];
}
catch {
    return [];
} }
export function sauver(liste) { try {
    localStorage.setItem(CLE, JSON.stringify(liste));
    return true;
}
catch {
    return false;
} }
