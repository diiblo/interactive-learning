# TP 04 — Créer une frontiere client interactive

**Chapitre 28 · Niveau : Application · Durée indicative : 35 min**

## Situation

Chaque projet public possède un bouton favori purement local à l interface.

## Avant de commencer

- Lire [[05 - Architecture et production/28 - Rendus et Nextjs/01 - Cours|le cours]] et [[05 - Architecture et production/28 - Rendus et Nextjs/02 - Demonstration|la démonstration]].
- Travaille dans **ta propre copie** du code fourni. Note les commandes et les résultats.
- N'ouvre pas la correction avant d'avoir tenté le TP.

## Travail demandé

1. Crée un composant client `FavoriteButton`.
2. Passe un identifiant de projet en prop.
3. Utilise `useState` et expose le statut avec `aria-pressed`.
4. Explique pourquoi ce favori n’est pas synchronisé entre navigateurs.

## Critères de réussite

- [ ] Le clic change le texte et `aria-pressed`.
- [ ] Le composant serveur reste serveur.
- [ ] Aucune persistance n’est annoncée.

## À vérifier

Teste deux favoris indépendants et la navigation clavier.

## Corrigé

[[05 - Architecture et production/28 - Rendus et Nextjs/Corriges/Corrige 04 - Créer une frontiere client interactive|Voir le corrigé du TP 04]]
