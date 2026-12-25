# Corrigé TP 02 — Créer une liste typée de projets

**Objectif :** Définir `Projet`, construire un tableau de trois objets et afficher leurs noms via `.map`. Éviter `any`, fournir des `key` stables et afficher le nombre de projets terminés.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
type Statut = 'idee' | 'en-cours' | 'termine';
type Projet = { id: number; nom: string; statut: Statut };
const projets: Projet[] = [
  { id: 1, nom: 'Site vitrine', statut: 'termine' },
  { id: 2, nom: 'API locale', statut: 'en-cours' },
  { id: 3, nom: 'Tests', statut: 'idee' },
];
export function Liste() {
  const nbTermines = projets.filter(p => p.statut === 'termine').length;
  return <section><p>{nbTermines} terminé(s)</p>
    <ul>{projets.map(p => <li key={p.id}>{p.nom}</li>)}</ul></section>;
}
```

## Pourquoi cela fonctionne

`Projet[]` sécurise chaque entrée et `key={p.id}` garde l’identité des lignes.

## Vérifications

- Trois noms affichés, compteur à 1.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas remplacer une vérification réelle par un cast `as Projet` ou un `any`.

[[03 - Donnees et API/13 - TypeScript et React/TP/TP 02 - Créer une liste typée de projets|Revenir à l’énoncé]] · [[03 - Donnees et API/13 - TypeScript et React/00 - Parcours|Retour au chapitre]]
