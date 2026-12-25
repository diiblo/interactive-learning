# Corrigé 16.01 — Écrire un schéma produit sans UI

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
import { z } from 'zod';
const schema = z.object({
  nom: z.string().trim().min(3),
  categorie: z.enum(['Bureau', 'Livres']),
  prix: z.number().positive(),
  stock: z.number().int().nonnegative(),
});
const cas = [
  { nom: 'Stylo', categorie: 'Bureau', prix: 1.5, stock: 20 },
  { nom: 'A', categorie: 'Bureau', prix: 1.5, stock: 20 },
  { nom: 'Stylo', categorie: 'Bureau', prix: 0, stock: -1 },
];
console.log(cas.map(d => schema.safeParse(d).success)); // [true, false, false]
```

## Explication

Les trois validations retournent vrai, faux, faux. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Les contraintes numériques sont testées sans supposer qu’un champ HTML les impose.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/TP/TP 01 - Écrire un schéma produit sans UI|Retour au TP]] · [[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/00 - Parcours|Parcours du chapitre]]
