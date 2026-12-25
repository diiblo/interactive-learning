# Chapitre 16 — Formulaires avancés avec React Hook Form et Zod

## Objectifs

À la fin, tu construis des formulaires typés et accessibles avec messages d'erreur par champ, validation métier et retour d'envoi. Tu sais distinguer **valeurs saisies**, **valeurs validées** et **réponse du serveur**.

## 1. Pourquoi une bibliothèque de formulaires ?

Au chapitre 08, tu reliais chaque champ à `useState`. Pour quelques champs, cela fonctionne. Avec vingt champs, il faut gérer `touched`, erreurs, réinitialisation, conversions numériques, état d'envoi et affichage des messages. **React Hook Form (RHF)** gère l'enregistrement des champs et leur état ; **Zod** décrit et valide un contrat de données. Aucune des deux bibliothèques ne remplace la validation serveur.

Installe les dépendances dans une application Vite React TypeScript :

```bash
npm install react-hook-form zod @hookform/resolvers
```

Dans ce chapitre nous choisissons `z.number()` associé à `valueAsNumber: true` pour les nombres, afin que les types du formulaire restent identiques avant et après validation. Une transformation Zod (`z.coerce` ou `.transform`) peut rendre `z.input` différent de `z.output` ; dans ce cas, il faut typer les deux côtés de `useForm`.

## 2. Définir la règle avant le formulaire

```ts
// src/schemas/produit.ts
import { z } from 'zod';

export const produitSchema = z.object({
  nom: z.string().trim().min(3, 'Au moins 3 caractères').max(80),
  categorie: z.enum(['Livres', 'Bureau', 'Accessoires']),
  prix: z.number().finite().positive('Prix supérieur à zéro'),
  stock: z.number().int('Un entier est requis').min(0, 'Stock négatif interdit'),
  description: z.string().trim().max(300),
});
export type ProduitForm = z.infer<typeof produitSchema>;
```

Le schéma valide le formulaire, mais l'API doit vérifier de nouveau : une personne peut envoyer directement une requête HTTP sans utiliser l'interface.

## 3. Enregistrer les champs et afficher les erreurs

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { produitSchema, type ProduitForm } from './schemas/produit';

export function ProduitFormulaire() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } =
    useForm<ProduitForm>({
      resolver: zodResolver(produitSchema),
      defaultValues: { nom: '', categorie: 'Livres', prix: 0, stock: 0, description: '' },
    });

  async function envoyer(produit: ProduitForm) {
    // await creerProduit(produit); // service du chapitre 14
    console.log(produit); // provisoire, pour l'exercice uniquement
    reset();
  }

  return <form onSubmit={handleSubmit(envoyer)} noValidate>
    <label htmlFor="nom">Nom</label>
    <input id="nom" aria-invalid={!!errors.nom}
      aria-describedby={errors.nom ? 'nom-erreur' : undefined} {...register('nom')} />
    {errors.nom && <p id="nom-erreur" role="alert">{errors.nom.message}</p>}

    <label htmlFor="prix">Prix en euros</label>
    <input id="prix" type="number" step="0.01" min="0"
      aria-invalid={!!errors.prix} aria-describedby={errors.prix ? 'prix-erreur' : undefined}
      {...register('prix', { valueAsNumber: true })} />
    {errors.prix && <p id="prix-erreur" role="alert">{errors.prix.message}</p>}

    {/* Ajouter ici les champs categorie, stock et description. */}
    <button type="submit" disabled={isSubmitting}>Enregistrer</button>
  </form>;
}
```

> Ce bloc est une **démonstration incomplète** volontaire : les trois champs restants sont un TP. Le projet ShopFlow inclut un formulaire complet et exécutable.

`handleSubmit` ne transmet la valeur à `envoyer` que si la validation passe. `isSubmitting` désactive temporairement le bouton. `reset()` ne doit être appelé **qu'après succès**. Avec `noValidate`, les messages viennent de RHF/Zod plutôt que de la bulle native du navigateur ; l'interface doit donc fournir ses propres messages accessibles.

## 4. Validation conditionnelle et règles entre champs

Tu peux écrire une règle qui concerne plusieurs propriétés :

```ts
const reservationSchema = z.object({
  livraison: z.boolean(),
  adresse: z.string().trim(),
}).refine(d => !d.livraison || d.adresse.length >= 8, {
  path: ['adresse'], message: 'Adresse requise pour une livraison',
});
```

Quand `livraison` est faux, l'adresse est facultative. Quand il est vrai, elle devient obligatoire. Indique visuellement la règle, ne force pas l'utilisateur à la deviner. Les champs cachés ou désactivés doivent être traités explicitement si leurs valeurs ne doivent pas être envoyées.

## 5. Erreurs réseau, erreur de validation et soumission

Il existe trois cas différents :

- **Erreur de saisie** : Zod refuse un champ et on l'annonce à proximité.
- **Erreur du serveur** : HTTP 400 / 409 ; afficher le message adapté au champ ou au formulaire.
- **Panne réseau** : indiquer que l'envoi a échoué, garder les champs pour réessayer.

Utilise `try/catch` ou une mutation Query. Ne traite jamais une réponse HTTP en erreur comme un succès. Sur un échec réseau, n'efface pas le formulaire. Les valeurs sensibles ne doivent pas être enregistrées dans `localStorage`.

## 6. Formulaires personnalisés

Pour un `<input>` natif, `register()` suffit. Pour un composant tiers qui expose `value` et `onChange` de façon différente, `Controller` permet la liaison. Ne l'utilise pas systématiquement sur les champs natifs : cela complique l'exercice sans bénéfice.

## 7. Réutiliser le schéma dans ShopFlow

Le formulaire de commande aura des champs `nom`, `email`, `adresse`, et `confirmation`. Une **commande simulée** est envoyée à l'API locale. Les erreurs restent visibles, un succès affiche un numéro de commande et vide le panier. L'API revalide les données, **recalcule les montants à partir de son catalogue** et ne traite aucun paiement.

## 8. Erreurs fréquentes

1. Valider seulement dans le navigateur : le serveur resterait vulnérable aux données invalides.
2. Oublier `valueAsNumber` : un input numérique fournit une chaîne ; `z.number()` la refuse.
3. Appeler `reset()` dans `finally` : le contenu disparaîtrait même après échec.
4. Ne pas relier l'erreur au champ (`aria-describedby`) : le message devient difficile à identifier.
5. Copier les champs du formulaire dans un deuxième `useState` sans raison : deux sources de vérité.

## À retenir

**RHF gère l'interaction, Zod décrit les règles, l'API est l'autorité.** Une erreur doit expliquer quoi corriger et une soumission doit toujours indiquer si elle a réussi.
