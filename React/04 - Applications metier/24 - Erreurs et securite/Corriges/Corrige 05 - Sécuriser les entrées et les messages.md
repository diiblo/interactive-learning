# Corrigé 24.05 — Sécuriser les entrées et les messages

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```tsx
// À éviter : console.log(req.headers.cookie);
console.info('Upload refusé', {reason:'type', projectId});
// React échappe ce texte par défaut :
return <p>{untrustedFilename}</p>;
// Pas de dangerouslySetInnerHTML avec texte utilisateur.
// Sur le serveur, générer randomUUID() pour l'identifiant stocké.
```

## Explication

Les logs ne doivent pas devenir une fuite de sessions ; le rendu textuel React est préférable à l’injection HTML.

## Vérification

Un nom `<img src=x onerror=alert(1)>` apparaît comme texte et n’exécute aucun script.

## Erreur fréquente

L’échappement de React ne rend pas sûr n’importe quel URL ou HTML arbitraire.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/24 - Erreurs et securite/TP/TP 05 - Sécuriser les entrées et les messages|Retour au TP]] · [[04 - Applications metier/24 - Erreurs et securite/00 - Parcours|Parcours du chapitre]]
