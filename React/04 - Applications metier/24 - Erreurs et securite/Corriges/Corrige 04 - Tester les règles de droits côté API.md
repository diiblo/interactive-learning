# Corrigé 24.04 — Tester les règles de droits côté API

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```ts
const anonymous=await fetch(`${base}/api/projects/9/files`);
assert.equal(anonymous.status,401);
const member=await fetch(`${base}/api/projects/9/files`,{headers:{cookie:memberCookie}});
assert.equal(member.status,403);
const admin=await fetch(`${base}/api/projects/9/files`,{headers:{cookie:adminCookie}});
assert.equal(admin.status,200);
```

## Explication

Seuls les contrôles API protègent les données. La visibilité d’un bouton ou d’une route frontend ne compte pas comme contrôle.

## Vérification

Les statuts sont 401, 403 puis 200 avec les rôles attendus.

## Erreur fréquente

Éviter de tester uniquement `ProtectedRoute` : elle n’empêche pas un appel HTTP direct.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/24 - Erreurs et securite/TP/TP 04 - Tester les règles de droits côté API|Retour au TP]] · [[04 - Applications metier/24 - Erreurs et securite/00 - Parcours|Parcours du chapitre]]
