# Corrigé 01 — Construire et inspecter une application Vite

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Une équipe confond serveur de développement et fichier prêt à héberger. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

```bash
cd "Ressources/Code/ReactLab-Lot09"
npm install
npm run build
npm run preview
```
On doit obtenir un `dist/index.html` et des assets compilés. Le serveur `preview` permet une vérification locale ; ce n’est pas une stratégie d’exploitation complète.

## Recette

Note le résultat de `npm run build` et la liste des fichiers `dist/`.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/29 - Deploiement Docker et CI CD/TP/TP 01 - Construire et inspecter une application Vite|Revenir à l'énoncé]] · [[05 - Architecture et production/29 - Deploiement Docker et CI CD/00 - Parcours|Retour au chapitre]]
