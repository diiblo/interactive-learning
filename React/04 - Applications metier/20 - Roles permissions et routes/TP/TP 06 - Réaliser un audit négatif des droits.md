# TP 20.06 — Réaliser un audit négatif des droits

**Niveau :** Intégration · **Durée conseillée :** 50–75 min.

## Objectif

Prépare une procédure automatisée ou manuelle qui vérifie 401, 403, 200 et l’isolation des données par propriétaire, indépendamment des routes React.

## Point de départ

Utilise `mock-api/server.test.mjs` avec `node --test` comme modèle.

## Travail à réaliser

1. Prépare un fichier ou une page isolée pour ne pas écraser ton travail précédent.
2. Réalise l'implémentation **sans** ouvrir le corrigé.
3. Lance le client et/ou les tests API selon l'exercice.
4. Vérifie le cas nominal et au moins un cas d'erreur ou un cas limite.
5. Note ce que tu as compris et un piège que tu éviteras la prochaine fois.

## Critères de réussite

- [ ] Ajoute un test qui cherche « Audit » en session membre et obtient zéro résultat.
- [ ] La responsabilité du serveur et celle de React sont clairement identifiées.
- [ ] Le cas d'échec ne provoque pas de succès trompeur.
- [ ] Je peux expliquer le résultat sans relire le corrigé.

## Aide progressive

Commence par relire [[04 - Applications metier/20 - Roles permissions et routes/01 - Cours|le cours]]. Cherche ensuite dans `Ressources/Code/ReactLab-Lot07` les modules cités dans le point de départ. N'ouvre le corrigé qu'après un essai.

## Corrigé

[[04 - Applications metier/20 - Roles permissions et routes/Corriges/Corrige 06 - Réaliser un audit négatif des droits|Ouvrir après ma tentative]]
