# TP 19.03 — Reconstituer AuthProvider

**Niveau :** Application · **Durée conseillée :** 35–60 min.

## Objectif

Implémente un hook `useAuth` alimenté par un `AuthProvider` qui lit `/api/me` au chargement, expose `user` et `loading`, et évite les mises à jour après démontage.

## Point de départ

Pars de `src/auth/AuthProvider.tsx` et masque temporairement la logique de `useEffect`.

## Travail à réaliser

1. Prépare un fichier ou une page isolée pour ne pas écraser ton travail précédent.
2. Réalise l'implémentation **sans** ouvrir le corrigé.
3. Lance le client et/ou les tests API selon l'exercice.
4. Vérifie le cas nominal et au moins un cas d'erreur ou un cas limite.
5. Note ce que tu as compris et un piège que tu éviteras la prochaine fois.

## Critères de réussite

- [ ] Recharge une route protégée : l’écran attend la réponse de `/api/me`.
- [ ] La responsabilité du serveur et celle de React sont clairement identifiées.
- [ ] Le cas d'échec ne provoque pas de succès trompeur.
- [ ] Je peux expliquer le résultat sans relire le corrigé.

## Aide progressive

Commence par relire [[04 - Applications metier/19 - Authentification et sessions/01 - Cours|le cours]]. Cherche ensuite dans `Ressources/Code/ReactLab-Lot07` les modules cités dans le point de départ. N'ouvre le corrigé qu'après un essai.

## Corrigé

[[04 - Applications metier/19 - Authentification et sessions/Corriges/Corrige 03 - Reconstituer AuthProvider|Ouvrir après ma tentative]]
