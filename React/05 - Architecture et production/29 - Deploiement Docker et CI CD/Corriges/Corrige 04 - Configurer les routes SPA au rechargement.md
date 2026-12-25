# Corrigé 04 — Configurer les routes SPA au rechargement

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

La page `/projets` fonctionne via le clic React Router, mais 404 apparaît après F5. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
location /assets/ {
  try_files $uri =404;
}
```
La réécriture sert **la navigation SPA uniquement**, et ne donne aucun droit supplémentaire sur l’API. Une route inconnue React devrait aussi afficher un écran « page introuvable » côté client.

## Recette

Recharge une route SPA puis vérifie qu’un asset manquant reste HTTP 404.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/29 - Deploiement Docker et CI CD/TP/TP 04 - Configurer les routes SPA au rechargement|Revenir à l'énoncé]] · [[05 - Architecture et production/29 - Deploiement Docker et CI CD/00 - Parcours|Retour au chapitre]]
