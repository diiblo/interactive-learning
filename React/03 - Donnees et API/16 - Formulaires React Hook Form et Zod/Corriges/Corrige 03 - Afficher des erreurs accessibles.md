# Corrigé 16.03 — Afficher des erreurs accessibles

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
const schema = z.object({
  nom: z.string().trim().min(3, 'Trois caractères minimum'),
  email: z.email('Email invalide'),
});
type F = z.infer<typeof schema>;
function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm<F>({
    resolver: zodResolver(schema), defaultValues: { nom: '', email: '' },
  });
  return <form noValidate onSubmit={handleSubmit(console.log)}>
    {(['nom', 'email'] as const).map(champ => <div key={champ}>
      <label htmlFor={champ}>{champ}</label>
      <input id={champ} type={champ === 'email' ? 'email' : 'text'}
        aria-invalid={!!errors[champ]}
        aria-describedby={errors[champ] ? `${champ}-erreur` : undefined}
        {...register(champ)} />
      {errors[champ] && <p id={`${champ}-erreur`} role="alert">{errors[champ]?.message}</p>}
    </div>)}
    <button>Envoyer</button>
  </form>;
}
```

## Explication

Deux messages sont affichés près des champs invalides et associés par identifiant. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Un placeholder ne remplace jamais une étiquette.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/TP/TP 03 - Afficher des erreurs accessibles|Retour au TP]] · [[03 - Donnees et API/16 - Formulaires React Hook Form et Zod/00 - Parcours|Parcours du chapitre]]
