# Corrigé 19.04 — Construire un formulaire de connexion

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```tsx
async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setError('');
  try { await login(email,password); navigate('/tableau-de-bord',{replace:true}); }
  catch { setError('Connexion impossible.'); }
  finally { setBusy(false); }
}
// <form onSubmit={e=>void submit(e)}>
// {error && <p role="alert">{error}</p>}
// <button disabled={busy}>Se connecter</button>
```

## Pourquoi cette solution ?

Le `try/catch/finally` couvre les trois issues : succès, refus/erreur et fin du chargement.

## Comment la vérifier ?

Teste un mauvais mot de passe et une API arrêtée ; aucune redirection ne doit se produire.

## Piège fréquent

Ne mets pas `password` dans un paramètre d’URL ni dans le stockage local.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/19 - Authentification et sessions/TP/TP 04 - Construire un formulaire de connexion|Retour au TP]] · [[04 - Applications metier/19 - Authentification et sessions/00 - Parcours|Parcours du chapitre]]
