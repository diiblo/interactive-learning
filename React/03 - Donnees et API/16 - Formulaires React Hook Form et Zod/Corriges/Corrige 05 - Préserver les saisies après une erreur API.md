# Corrigé 16.05 — Préserver les saisies après une erreur API

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
const [message, setMessage] = useState('');
const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<ProduitForm>({
  resolver: zodResolver(produitSchema),
  defaultValues: { nom: '', categorie: 'Livres', prix: 0, stock: 0, description: '' },
});
async function envoyer(data: ProduitForm) {
  setMessage('');
  try {
    await creerProduit(data);
    reset(); // seulement après confirmation du serveur
    setMessage('Produit créé.');
  } catch {
    setMessage('Échec de l’enregistrement : réessaie.');
  }
}
return <form onSubmit={handleSubmit(envoyer)}>
  {/* réutiliser ici les champs du TP 16.02 et ceux du cours */}
  <button disabled={isSubmitting}>Enregistrer</button>
  <p role="status">{message}</p>
</form>;
```

## Explication

Un échec conserve les champs et le message ne prétend pas que la création a réussi. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Ne jamais appeler `reset()` dans un bloc `finally`.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/TP/TP 05 - Préserver les saisies après une erreur API|Retour au TP]] · [[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/00 - Parcours|Parcours du chapitre]]
