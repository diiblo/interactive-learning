# Corrigé TP 03 — Typer un événement de saisie

**Objectif :** Créer un champ contrôlé avec `useState`, `ChangeEvent<HTMLInputElement>` et un aperçu du texte saisi. Ajouter une étiquette accessible.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
import { useState, type ChangeEvent } from 'react';
export function Recherche() {
  const [texte, setTexte] = useState('');
  function onChange(event: ChangeEvent<HTMLInputElement>) {
    setTexte(event.currentTarget.value);
  }
  return <div><label htmlFor="recherche">Rechercher</label>
    <input id="recherche" value={texte} onChange={onChange} />
    <p>Recherche : {texte || 'aucune'}</p></div>;
}
```

## Pourquoi cela fonctionne

`currentTarget` désigne le champ qui déclenche l’événement ; la valeur reste contrôlée par React.

## Vérifications

- Chaque frappe actualise l’aperçu, aucune erreur TS.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas remplacer une vérification réelle par un cast `as Projet` ou un `any`.

[[03 - Donnees et API/13 - TypeScript et React/TP/TP 03 - Typer un événement de saisie|Revenir à l’énoncé]] · [[03 - Donnees et API/13 - TypeScript et React/00 - Parcours|Retour au chapitre]]
