# Corrigé 03 — Containeriser une SPA avec nginx

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Il faut livrer une application Vite avec une image Docker construite en plusieurs étapes. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

```bash
# dans la racine de l’app Vite
npm install
cp "CHEMIN/Deploiement-Lot10/Dockerfile.vite" Dockerfile
cp "CHEMIN/Deploiement-Lot10/nginx.conf" nginx.conf
cp "CHEMIN/Deploiement-Lot10/.dockerignore" .dockerignore
docker build -t reactlab:v1 .
docker run --rm -p 8080:80 reactlab:v1
```
Les commandes `cp` sont pour bash ; utilise `Copy-Item` sous PowerShell. `npm ci` dans le Dockerfile exige **package-lock.json**. Le service sert le frontend uniquement.

## Recette

Test `http://localhost:8080` et note la taille de l’image.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/29 - Deploiement Docker et CI CD/TP/TP 03 - Containeriser une SPA avec nginx|Revenir à l'énoncé]] · [[05 - Architecture et production/29 - Deploiement Docker et CI CD/00 - Parcours|Retour au chapitre]]
