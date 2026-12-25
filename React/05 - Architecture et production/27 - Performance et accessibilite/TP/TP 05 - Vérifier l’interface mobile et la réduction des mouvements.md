# TP 05 — Vérifier l’interface mobile et la réduction des mouvements

**Chapitre :** 27 · **Difficulté :** Avancé · **Durée indicative :** 40 à 60 minutes

## Situation

Une interface qui paraît correcte sur desktop doit aussi rester utilisable sur téléphone et en cas de sensibilité aux animations.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/27 - Performance et accessibilite/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/27 - Performance et accessibilite/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Teste à 390 px, 320 px et avec zoom à 200 %.
2. Réorganise le formulaire verticalement sous 550 px.
3. Conserve la visibilité du focus et des libellés.
4. Limite les transitions à `prefers-reduced-motion: no-preference`.

## Critères de réussite

- [ ] Pas de champ coupé sur largeur réduite.
- [ ] Navigation clavier toujours visible.
- [ ] Les préférences de mouvement sont respectées.

## Indice (à lire après une première tentative)

Observe le CSS fourni dans `src/styles.css` et le vrai navigateur, pas seulement `jsdom`.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/27 - Performance et accessibilite/Corriges/Corrige 05 - Vérifier l’interface mobile et la réduction des mouvements|Ouvrir le corrigé du TP 05]]
