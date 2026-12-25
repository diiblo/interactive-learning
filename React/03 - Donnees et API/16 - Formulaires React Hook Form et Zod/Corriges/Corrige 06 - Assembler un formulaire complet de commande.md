# Corrigé 16.06 — Assembler un formulaire complet de commande

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
// Extrait : formulaire complet et exécutable dans le projet ShopFlow.
const commandeSchema = z.object({
  nom: z.string().trim().min(2),
  email: z.email(),
  adresse: z.string().trim().min(8),
  confirmation: z.literal(true, { error: 'Confirmation requise' }),
});
type Formulaire = z.infer<typeof commandeSchema>;
// useForm<Formulaire>({ resolver: zodResolver(commandeSchema),
//   defaultValues: { nom: '', email: '', adresse: '', confirmation: false as true } })
// Attention : il est plus simple de typer une confirmation en booléen puis
// de raffiner la valeur attendue à vrai, pour des defaults cohérents.
const schemaPratique = z.object({
  nom: z.string().trim().min(2), email: z.email(),
  adresse: z.string().trim().min(8),
  confirmation: z.boolean().refine(Boolean, 'Confirmation requise'),
});
// Le composant CheckoutForm.tsx du projet inclut les champs,
// aria-describedby, envoi POST, succès et conservation du panier sur erreur.
```

## Explication

Une commande invalide n’appelle pas l’API ; en cas d’échec, les champs et le panier sont conservés. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Une confirmation ne peut pas être simulée par une case cochée à la place de l’utilisateur.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/TP/TP 06 - Assembler un formulaire complet de commande|Retour au TP]] · [[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/00 - Parcours|Parcours du chapitre]]
