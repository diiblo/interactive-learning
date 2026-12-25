export function ajouter(taches, tache) { return [...taches, tache]; }
export function basculer(taches, id) { return taches.map(t => t.id === id ? { ...t, faite: !t.faite } : t); }
export function supprimer(taches, id) { return taches.filter(t => t.id !== id); }
