# Corrigé Atelier 08-03 — Déduction, induction et méthode 5W1H sur un incident (Approfondissement)

1. **Type de raisonnement** : c'est un raisonnement **inductif**. Il s'appuie sur une coïncidence temporelle et des observations partielles pour formuler une hypothèse probable, mais **non certaine** tant qu'elle n'est pas testée expérimentalement.
2. **Investigation 5W1H** :
   - **Who (Qui)** : quels utilisateurs sont touchés (iOS, Android, nouveaux clients ou tous) ?
   - **What (Quoi)** : quelle étape exacte échoue (clic sur le bouton, chargement du formulaire, validation bancaire) ?
   - **Where (Où)** : sur quelles pages ou quels navigateurs mobiles le blocage se produit-il ?
   - **When (Quand)** : la chute a-t-elle commencé exactement à l'heure du déploiement de mardi ?
   - **Why (Pourquoi)** : quelle erreur technique (log serveur, script JS) explique le refus ou l'abandon ?
   - **How (Comment)** : comment reproduire le bug en test contrôlé et vérifier qu'un retour arrière rétablit le taux normal ?

**Pourquoi cette solution :** Savoir qu'une hypothèse est inductive empêche de la confondre avec une certitude, et la grille 5W1H garantit une enquête méthodique sans angle mort.
