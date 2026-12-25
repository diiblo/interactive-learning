# TP 20.04 — Protéger une ressource sur le serveur

**Niveau :** Approfondissement · **Durée conseillée :** 35–60 min.

## Objectif

Sur `/api/admin/audit`, refuse d’abord les utilisateurs sans session puis les utilisateurs non administrateurs. Produis les bons codes HTTP.

## Point de départ

Modifie une copie du bloc correspondant dans `mock-api/server.mjs`.

## Travail à réaliser

1. Prépare un fichier ou une page isolée pour ne pas écraser ton travail précédent.
2. Réalise l'implémentation **sans** ouvrir le corrigé.
3. Lance le client et/ou les tests API selon l'exercice.
4. Vérifie le cas nominal et au moins un cas d'erreur ou un cas limite.
5. Note ce que tu as compris et un piège que tu éviteras la prochaine fois.

## Critères de réussite

- [ ] Teste 401 (visiteur), 403 (membre) et 200 (administrateur).
- [ ] La responsabilité du serveur et celle de React sont clairement identifiées.
- [ ] Le cas d'échec ne provoque pas de succès trompeur.
- [ ] Je peux expliquer le résultat sans relire le corrigé.

## Aide progressive

Commence par relire [[04 - Applications metier/20 - Roles permissions et routes/01 - Cours|le cours]]. Cherche ensuite dans `Ressources/Code/ReactLab-Lot07` les modules cités dans le point de départ. N'ouvre le corrigé qu'après un essai.

## Corrigé

[[04 - Applications metier/20 - Roles permissions et routes/Corriges/Corrige 04 - Protéger une ressource sur le serveur|Ouvrir après ma tentative]]
