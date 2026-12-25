# TP 19.05 — Révoquer une session à la déconnexion

**Niveau :** Approfondissement · **Durée conseillée :** 50–75 min.

## Objectif

Ajoute le bouton de déconnexion. Le serveur doit invalider le cookie ; React vide ensuite son utilisateur et redirige vers `/connexion`.

## Point de départ

Lis `api.logout` puis `Layout.tsx` ; termine la méthode d’authentification.

## Travail à réaliser

1. Prépare un fichier ou une page isolée pour ne pas écraser ton travail précédent.
2. Réalise l'implémentation **sans** ouvrir le corrigé.
3. Lance le client et/ou les tests API selon l'exercice.
4. Vérifie le cas nominal et au moins un cas d'erreur ou un cas limite.
5. Note ce que tu as compris et un piège que tu éviteras la prochaine fois.

## Critères de réussite

- [ ] Après la déconnexion, un GET direct sur `/api/dashboard` doit répondre 401.
- [ ] La responsabilité du serveur et celle de React sont clairement identifiées.
- [ ] Le cas d'échec ne provoque pas de succès trompeur.
- [ ] Je peux expliquer le résultat sans relire le corrigé.

## Aide progressive

Commence par relire [[04 - Applications metier/19 - Authentification et sessions/01 - Cours|le cours]]. Cherche ensuite dans `Ressources/Code/ReactLab-Lot07` les modules cités dans le point de départ. N'ouvre le corrigé qu'après un essai.

## Corrigé

[[04 - Applications metier/19 - Authentification et sessions/Corriges/Corrige 05 - Révoquer une session à la déconnexion|Ouvrir après ma tentative]]
