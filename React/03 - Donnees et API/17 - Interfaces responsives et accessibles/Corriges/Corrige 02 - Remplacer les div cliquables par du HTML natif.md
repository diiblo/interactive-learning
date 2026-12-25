# Corrigé 17.02 — Remplacer les div cliquables par du HTML natif

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
type Props = { nom: string; prix: number; ajouter: () => void };
function ProduitCarte({ nom, prix, ajouter }: Props) {
  return <article aria-label={nom}>
    <h3>{nom}</h3>
    <p>{prix.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</p>
    <button type="button" onClick={ajouter}>Ajouter au panier</button>
  </article>;
}
```

## Explication

Tab permet d’atteindre le bouton, Entrée ou Espace l’active. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** On n’a besoin ni de `role="button"` ni de `tabIndex` si l’élément est un vrai bouton.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/17 - Interfaces responsives et accessibles/TP/TP 02 - Remplacer les div cliquables par du HTML natif|Retour au TP]] · [[03 - Donnees et API/17 - Interfaces responsives et accessibles/00 - Parcours|Parcours du chapitre]]
