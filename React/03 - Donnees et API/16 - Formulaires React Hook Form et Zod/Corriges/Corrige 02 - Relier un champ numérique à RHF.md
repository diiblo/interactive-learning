# Corrigé 16.02 — Relier un champ numérique à RHF

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
const schema = z.object({ prix: z.number().finite().positive() });
type Valeurs = z.infer<typeof schema>;
export function PrixForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<Valeurs>({
    resolver: zodResolver(schema), defaultValues: { prix: 0 },
  });
  return <form noValidate onSubmit={handleSubmit(d => window.alert(`${d.prix} €`))}>
    <label htmlFor="prix">Prix</label>
    <input id="prix" type="number" step="0.01" {...register('prix', { valueAsNumber: true })} />
    {errors.prix && <p role="alert">Prix strictement positif requis.</p>}
    <button>Valider</button>
  </form>;
}
```

## Explication

`2.5` peut être soumis ; `0` et le champ vide déclenchent une erreur. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Sans `valueAsNumber`, le champ est une chaîne et `z.number()` échoue.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/TP/TP 02 - Relier un champ numérique à RHF|Retour au TP]] · [[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/00 - Parcours|Parcours du chapitre]]
