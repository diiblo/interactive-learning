# Corrigé 16.04 — Valider une règle entre deux champs

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
const schema = z.object({
  livraison: z.boolean(),
  adresse: z.string().trim(),
}).refine(v => !v.livraison || v.adresse.length >= 8, {
  path: ['adresse'], message: 'Adresse complète requise',
});
const essais = [
  { livraison: false, adresse: '' },
  { livraison: true, adresse: 'rue' },
  { livraison: true, adresse: '12 rue des Lilas' },
];
console.log(essais.map(v => schema.safeParse(v).success));
// [true, false, true]
```

## Explication

Livraison désactivée sans adresse : accepté ; adresse courte : rejetée. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Une règle croisée se teste sur tous les chemins de la condition.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/TP/TP 04 - Valider une règle entre deux champs|Retour au TP]] · [[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/00 - Parcours|Parcours du chapitre]]
