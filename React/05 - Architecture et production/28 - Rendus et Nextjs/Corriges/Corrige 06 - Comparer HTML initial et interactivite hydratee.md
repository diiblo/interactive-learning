# Corrigé 06 — Comparer HTML initial et interactivite hydratee

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Un responsable affirme que Next.js rend forcément tout plus rapide. Prépare une comparaison factuelle. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

Protocole conseillé :

1. `npm run build` puis `npm run preview` dans Vite.
2. `npm run build` puis `npm run start` dans NextRender.
3. Ouvre DevTools → Network avec cache désactivé ; compare **les pages construites**.
4. Note dans un tableau : présence de contenu dans HTML initial, nombre de requêtes, présence de handlers interactifs, volume transféré.
5. Conclus : **« Sur ce scénario et ce matériel, la solution X est adaptée parce que… »**.

Aucun temps fictif n’est une correction : remplace les cases par tes mesures.

## Recette

Fournis un mini-rapport de mesures, les commandes et deux captures pertinentes.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/28 - Rendus et Nextjs/TP/TP 06 - Comparer HTML initial et interactivite hydratee|Revenir à l'énoncé]] · [[05 - Architecture et production/28 - Rendus et Nextjs/00 - Parcours|Retour au chapitre]]
