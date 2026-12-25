# Corrigé 02 — Créer une route App Router statique

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

L application NextRender doit proposer une page publique présentant l équipe. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

```tsx
// app/about/page.tsx
import Link from 'next/link';
export default function AboutPage() {
  return <main>
    <h1>À propos de NextRender</h1>
    <p>Un exemple de page publique rendue avec l’App Router.</p>
    <Link href="/">Revenir à l’accueil</Link>
  </main>;
}
```
Dans `app/page.tsx`, ajoute `<Link href="/about">À propos</Link>`. Ne mets pas `'use client'` : aucune interaction React navigateur n’est requise.

## Recette

`npm run dev`, puis visite `/about` directement et via le lien.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/28 - Rendus et Nextjs/TP/TP 02 - Créer une route App Router statique|Revenir à l'énoncé]] · [[05 - Architecture et production/28 - Rendus et Nextjs/00 - Parcours|Retour au chapitre]]
