export const CLE_STOCKAGE = 'taskflow-taches-v1';
export const tachesInitiales = [
  { id: 'demo-1', titre: 'Comprendre les Hooks', description: 'Relire useEffect et useRef', categorie: 'Études', terminee: false },
  { id: 'demo-2', titre: 'Construire un reducer', description: 'Écrire des actions pures', categorie: 'Développement', terminee: true },
];
export function validerTitre(texte) {
  const titre = typeof texte === 'string' ? texte.trim() : '';
  if (titre.length < 3 || titre.length > 80) return null;
  return titre;
}
export function tasksReducer(etat, action) {
  switch (action.type) {
    case 'ajouter': {
      const titre = validerTitre(action.titre);
      if (!titre) return etat;
      return [{ id: action.id, titre, description: action.description?.trim() ?? '',
        categorie: action.categorie || 'Personnel', terminee: false }, ...etat];
    }
    case 'basculer': return etat.map(t => t.id === action.id ? { ...t, terminee: !t.terminee } : t);
    case 'modifier': {
      const titre = validerTitre(action.titre);
      return titre ? etat.map(t => t.id === action.id ? { ...t, titre } : t) : etat;
    }
    case 'supprimer': return etat.filter(t => t.id !== action.id);
    case 'reinitialiser': return tachesInitiales.map(t => ({ ...t }));
    default: throw new Error(`Action de tâche inconnue : ${action.type}`);
  }
}
export function lireTaches() {
  try {
    const brute = localStorage.getItem(CLE_STOCKAGE);
    if (!brute) return tachesInitiales.map(t => ({ ...t }));
    const val = JSON.parse(brute);
    if (!Array.isArray(val) || !val.every(t => typeof t.id === 'string' && typeof t.titre === 'string' && typeof t.terminee === 'boolean'))
      return tachesInitiales.map(t => ({ ...t }));
    return val;
  } catch { return tachesInitiales.map(t => ({ ...t })); }
}
