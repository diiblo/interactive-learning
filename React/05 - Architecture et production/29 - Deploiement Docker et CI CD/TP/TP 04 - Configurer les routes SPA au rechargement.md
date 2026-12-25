# TP 04 — Configurer les routes SPA au rechargement

**Chapitre 29 · Niveau : Application · Durée indicative : 30 min**

## Situation

La page `/projets` fonctionne via le clic React Router, mais 404 apparaît après F5.

## Avant de commencer

- Lire [[05 - Architecture et production/29 - Deploiement Docker et CI CD/01 - Cours|le cours]] et [[05 - Architecture et production/29 - Deploiement Docker et CI CD/02 - Demonstration|la démonstration]].
- Travaille dans **ta propre copie** du code fourni. Note les commandes et les résultats.
- N'ouvre pas la correction avant d'avoir tenté le TP.

## Travail demandé

1. Reproduis le scénario avec une vraie route SPA du projet.
2. Explique la différence requête HTTP et navigation cliente.
3. Corrige le bloc `location /` de nginx.
4. Vérifie une URL inexistante d’asset : elle doit rester 404.

## Critères de réussite

- [ ] La route React Router est servie après F5.
- [ ] Un asset inexistant ne retourne pas une fausse page HTML.
- [ ] Les droits API restent côté serveur.

## À vérifier

Recharge une route SPA puis vérifie qu’un asset manquant reste HTTP 404.

## Corrigé

[[05 - Architecture et production/29 - Deploiement Docker et CI CD/Corriges/Corrige 04 - Configurer les routes SPA au rechargement|Voir le corrigé du TP 04]]
