# Corrigé TP 05 — Vérifier un JSON inconnu

**Objectif :** Écrire `estProjet(valeur: unknown): valeur is Projet` pour rejeter les objets incomplets et les statuts invalides. Tester quatre valeurs, y compris `null`.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
type Statut = 'idee' | 'en-cours' | 'termine';
type Projet = { id: number; nom: string; statut: Statut };
function estProjet(value: unknown): value is Projet {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return typeof v.id === 'number' && Number.isInteger(v.id)
    && typeof v.nom === 'string'
    && (v.statut === 'idee' || v.statut === 'en-cours' || v.statut === 'termine');
}
console.assert(estProjet({id: 1, nom: 'A', statut: 'termine'}));
console.assert(!estProjet(null));
console.assert(!estProjet({id: 1, nom: 'A', statut: 'fini'}));
console.assert(!estProjet({id: '1', nom: 'A', statut: 'idee'}));
```

## Pourquoi cela fonctionne

`unknown` force à contrôler la donnée externe. Le cast vers Record ne valide rien seul : les conditions le font.

## Vérifications

- Un cas accepté et trois cas rejetés.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas remplacer une vérification réelle par un cast `as Projet` ou un `any`.

[[03 - Donnees et API/13 - TypeScript et React/TP/TP 05 - Vérifier un JSON inconnu|Revenir à l’énoncé]] · [[03 - Donnees et API/13 - TypeScript et React/00 - Parcours|Retour au chapitre]]
