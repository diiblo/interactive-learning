# Chapitre 17 — Interfaces responsives et accessibles

## Objectifs

Concevoir une interface **mobile-first**, accessible au clavier, lisible sur petit écran et compréhensible avec un lecteur d'écran. L'objectif n'est pas une jolie capture d'écran : c'est une application réellement utilisable.

## 1. Mobile-first : partir de la contrainte la plus forte

Sur une largeur de 360 px, trois colonnes deviennent illisibles. Commence par une colonne, puis ajoute des colonnes quand la place le permet.

```css
/* src/styles.css */
.catalogue { display: grid; grid-template-columns: 1fr; gap: 1rem; }
@media (min-width: 48rem) {
  .catalogue { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 72rem) {
  .catalogue { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
.carte { min-width: 0; }
```

`minmax(0, 1fr)` évite qu'un contenu trop large force la grille à dépasser. Teste le zoom navigateur à 200 %, les longs titres et les messages d'erreur : les maquettes parfaites n'existent pas dans la vraie vie.

## 2. Utiliser le HTML sémantique

```tsx
export function ProduitCarte({ nom, prix, ajouter }: {
  nom: string; prix: number; ajouter: () => void;
}) {
  return <article className="carte">
    <h3>{nom}</h3>
    <p>{prix.toFixed(2)} €</p>
    <button type="button" onClick={ajouter}>Ajouter au panier</button>
  </article>;
}
```

Un `<button>` fonctionne avec clavier, souris et technologies d'assistance. N'utilise pas une `<div onClick>` pour simuler un bouton. `<nav>` sert à la navigation, `<main>` au contenu principal, `<article>` à une unité autonome et `<form>` à la saisie.

## 3. Associer chaque champ à son étiquette

```tsx
<label htmlFor="recherche">Rechercher un produit</label>
<input id="recherche" type="search" />
```

Un `placeholder` disparaît lors de la saisie et ne remplace pas une étiquette. Un champ invalidé doit être identifié, et son erreur doit être reliée par `aria-describedby`. Utilise `role="status"` pour une mise à jour informative (« Ajouté au panier »), et `role="alert"` pour une erreur importante.

## 4. Définir un focus visible

```css
:focus-visible { outline: 3px solid #155eef; outline-offset: 3px; }
```

N'efface pas l'outline sans alternative visible. Vérifie l'ordre avec **Tab**, la validation avec **Entrée**, et la navigation en arrière avec **Maj+Tab**. Si tu ouvres un dialogue, l'utilisateur doit pouvoir y accéder au clavier et reprendre sa place à la fermeture : une vraie gestion des dialogues sera étudiée plus loin.

## 5. Le contraste et les informations non visuelles

- Un état « en rupture » doit être écrit, pas uniquement rouge.
- Un bouton désactivé doit expliquer pourquoi, si nécessaire.
- Évite les gris trop clairs pour du texte utile.
- Les images décoratives utilisent `alt=""` ; une image de produit informative reçoit une alternative concise décrivant le produit.
- Les icônes seules portent un nom accessible, par exemple `aria-label="Supprimer le produit"`.

## 6. CSS Modules et styles globaux

Les styles globaux définissent la typographie, le focus et les couleurs partagées. Un fichier `ProduitCarte.module.css` limite ses règles à une carte. Pour les classes globales utilitaires, préfère une petite bibliothèque cohérente plutôt qu'un empilement de styles non réutilisables.

### Option : Tailwind CSS

Tailwind est un outil possible, **pas un prérequis** pour comprendre flexbox, grid, focus ou media queries. Pour la version actuelle avec Vite, la documentation officielle présente le plugin `@tailwindcss/vite` et `@import "tailwindcss"` ; ne reprends pas aveuglément les anciennes commandes spécifiques à Tailwind v3. Dans nos fichiers ShopFlow, nous utiliserons du CSS classique pour apprendre les mécanismes.

## 7. Tests manuels rapides et reproductibles

1. Largeur mobile 360 px : aucune barre de défilement horizontale involontaire.
2. Zoom 200 % : les boutons et messages restent visibles.
3. Navigation au clavier seul : recherche, filtres, ajout au panier, suppression et soumission.
4. Erreur de formulaire : le champ fautif et son message sont identifiables.
5. Panier vide et réseau hors ligne : informations compréhensibles.
6. Mode « mouvement réduit » : aucune animation non essentielle imposée.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; }
}
```

Cette vérification manuelle ne remplace pas un audit WCAG approfondi : elle détecte simplement des obstacles évidents tôt dans le projet.

## À retenir

**Accessible** ne signifie pas « beaucoup d'ARIA » : utilise d'abord le HTML natif correct, puis une mise en forme lisible et un comportement cohérent.
