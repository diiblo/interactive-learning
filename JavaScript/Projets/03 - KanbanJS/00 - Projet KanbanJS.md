# Projet 03 — KanbanJS

**Jalon :** fin du lot 08 · **JavaScript pur**, HTML, CSS, modules ES et tests natifs Node.

## But

Développer un tableau Kanban accessible, sans framework. Les tâches sont réparties en trois colonnes : **À faire**, **En cours** et **Terminé**. Le travail porte sur la séparation des responsabilités, la fiabilité du domaine et la capacité à tester sans navigateur.

## Parcours du projet

1. [[Projets/03 - KanbanJS/01 - Cahier des charges|Cahier des charges et règles métier]]
2. [[Projets/03 - KanbanJS/02 - Etapes de realisation|Étapes de réalisation]]
3. Commencer par les fichiers `Depart/`, sans consulter `Solution/`.
4. [[Projets/03 - KanbanJS/04 - Recette|Recette fonctionnelle et tests]]
5. [[Projets/03 - KanbanJS/03 - Corrige et architecture|Architecture et corrigé]] après avoir réalisé le travail.
6. [[Projets/03 - KanbanJS/05 - Evaluation|Grille d’évaluation sur 100 points]]

## Démarrage

Le projet solution s'ouvre via un serveur local, nécessaire pour les imports ES dans le navigateur :

```bash
cd "Projets/03 - KanbanJS/Solution"
python -m http.server 8080
```

Puis ouvre `http://localhost:8080`. Node.js permet aussi de lancer les tests du domaine :

```bash
node --test "Projets/03 - KanbanJS/Solution/tests/board.test.mjs"
```

**Remarque :** le serveur HTTP de développement ne représente pas un déploiement sécurisé. N'expose pas de données sensibles. Le stockage local ne permet ni comptes multi-utilisateurs ni synchronisation entre appareils.
