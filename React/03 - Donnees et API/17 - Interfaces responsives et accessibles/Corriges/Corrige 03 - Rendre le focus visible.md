# Corrigé 17.03 — Rendre le focus visible

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```css
:focus-visible { outline: 3px solid #155eef; outline-offset: 3px; }
button, input, select { min-height: 2.6rem; }
button:disabled { cursor: not-allowed; opacity: .65; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}
```

## Explication

Le focus est toujours visible sur champs et boutons, au clavier. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** L’accessibilité ne se résume pas à mettre `aria-label` partout.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/17 - Interfaces responsives et accessibles/TP/TP 03 - Rendre le focus visible|Retour au TP]] · [[03 - Donnees et API/17 - Interfaces responsives et accessibles/00 - Parcours|Parcours du chapitre]]
