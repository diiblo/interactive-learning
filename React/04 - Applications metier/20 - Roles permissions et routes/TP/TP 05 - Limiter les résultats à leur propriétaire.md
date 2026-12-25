# TP 20.05 — Limiter les résultats à leur propriétaire

**Niveau :** Approfondissement · **Durée conseillée :** 50–75 min.

## Objectif

Un membre ne doit recevoir que ses propres projets, même avec une requête manuelle. Applique le filtre avant pagination et avant renvoi HTTP.

## Point de départ

Repère `PROJECTS`, `ownerId` et `user.id` dans l’API locale.

## Travail à réaliser

1. Prépare un fichier ou une page isolée pour ne pas écraser ton travail précédent.
2. Réalise l'implémentation **sans** ouvrir le corrigé.
3. Lance le client et/ou les tests API selon l'exercice.
4. Vérifie le cas nominal et au moins un cas d'erreur ou un cas limite.
5. Note ce que tu as compris et un piège que tu éviteras la prochaine fois.

## Critères de réussite

- [ ] Compare les réponses pour membre et admin, puis tente une recherche d’un projet admin en compte membre.
- [ ] La responsabilité du serveur et celle de React sont clairement identifiées.
- [ ] Le cas d'échec ne provoque pas de succès trompeur.
- [ ] Je peux expliquer le résultat sans relire le corrigé.

## Aide progressive

Commence par relire [[04 - Applications metier/20 - Roles permissions et routes/01 - Cours|le cours]]. Cherche ensuite dans `Ressources/Code/ReactLab-Lot07` les modules cités dans le point de départ. N'ouvre le corrigé qu'après un essai.

## Corrigé

[[04 - Applications metier/20 - Roles permissions et routes/Corriges/Corrige 05 - Limiter les résultats à leur propriétaire|Ouvrir après ma tentative]]
