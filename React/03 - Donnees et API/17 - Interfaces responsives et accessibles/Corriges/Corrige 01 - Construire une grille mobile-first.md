# Corrigé 17.01 — Construire une grille mobile-first

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```css
.produits { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; }
.produits > article { min-width: 0; overflow-wrap: anywhere; }
@media (min-width: 48rem) {
  .produits { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 72rem) {
  .produits { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
```

## Explication

Aucune carte ne force un défilement horizontal à 360 px. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Le mobile-first ne demande pas de dupliquer trois feuilles CSS.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/17 - Interfaces responsives et accessibles/TP/TP 01 - Construire une grille mobile-first|Retour au TP]] · [[03 - Donnees et API/17 - Interfaces responsives et accessibles/00 - Parcours|Parcours du chapitre]]
