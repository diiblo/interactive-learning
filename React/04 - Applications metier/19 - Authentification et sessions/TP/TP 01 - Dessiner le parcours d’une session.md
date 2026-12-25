# TP 19.01 — Dessiner le parcours d’une session

**Niveau :** Découverte · **Durée conseillée :** 20–40 min.

## Objectif

Décris le parcours entre le formulaire React, `POST /api/login`, le cookie `HttpOnly`, puis `GET /api/me`. Trace aussi le chemin d’une requête sans session.

## Point de départ

Lis `mock-api/server.mjs` et `src/auth/AuthProvider.tsx` ; aucun développement d’interface n’est nécessaire.

## Travail à réaliser

1. Prépare un fichier ou une page isolée pour ne pas écraser ton travail précédent.
2. Réalise l'implémentation **sans** ouvrir le corrigé.
3. Lance le client et/ou les tests API selon l'exercice.
4. Vérifie le cas nominal et au moins un cas d'erreur ou un cas limite.
5. Note ce que tu as compris et un piège que tu éviteras la prochaine fois.

## Critères de réussite

- [ ] Essayez une requête directe sur `/api/dashboard` sans cookie : HTTP 401.
- [ ] La responsabilité du serveur et celle de React sont clairement identifiées.
- [ ] Le cas d'échec ne provoque pas de succès trompeur.
- [ ] Je peux expliquer le résultat sans relire le corrigé.

## Aide progressive

Commence par relire [[04 - Applications metier/19 - Authentification et sessions/01 - Cours|le cours]]. Cherche ensuite dans `Ressources/Code/ReactLab-Lot07` les modules cités dans le point de départ. N'ouvre le corrigé qu'après un essai.

## Corrigé

[[04 - Applications metier/19 - Authentification et sessions/Corriges/Corrige 01 - Dessiner le parcours d’une session|Ouvrir après ma tentative]]
