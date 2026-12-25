# Corrigé TP 01 — Typer les props d’une carte

**Objectif :** Créer un composant `ProjetBadge` qui exige `nom: string`, `statut: Statut` et accepte `categorie?: string` (défaut `Divers`). Afficher les trois valeurs. Interdire une prop `statut="inconnu"`.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
type Statut = 'idee' | 'en-cours' | 'termine';
type Props = { nom: string; statut: Statut; categorie?: string };

export function ProjetBadge({ nom, statut, categorie = 'Divers' }: Props) {
  return <article><h2>{nom}</h2><p>{categorie}</p><small>{statut}</small></article>;
}
// OK : <ProjetBadge nom="Portfolio" statut="termine" />
// Erreur TS attendue : <ProjetBadge nom="X" statut="inconnu" />
```

## Pourquoi cela fonctionne

Les props sont un contrat du composant ; l’union `Statut` évite les valeurs arbitraires.

## Vérifications

- Le composant fonctionne sans catégorie ; TypeScript refuse le statut inconnu.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas remplacer une vérification réelle par un cast `as Projet` ou un `any`.

[[03 - Donnees et API/13 - TypeScript et React/TP/TP 01 - Typer les props d’une carte|Revenir à l’énoncé]] · [[03 - Donnees et API/13 - TypeScript et React/00 - Parcours|Retour au chapitre]]
