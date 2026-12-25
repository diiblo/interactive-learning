# KanbanJS — Solution de référence

Application **sans framework** en modules ES, utilisable dans le navigateur.

## Lancer

Depuis ce dossier : `python -m http.server 8080` (ou `python3 -m http.server 8080`), puis `http://localhost:8080`.

Si ce port est occupé, utilise `python -m http.server 8081` et ouvre l'adresse correspondante. **Évite `file://`** : les imports ES peuvent être bloqués.

## Tester

Depuis la racine du coffre Obsidian :

```bash
node --test "Projets/03 - KanbanJS/Solution/tests/board.test.mjs"
```

Node.js moderne recommandé (version LTS récente). Aucune dépendance npm n'est nécessaire.

## Architecture

`board.mjs` gère les règles métier ; `storage.mjs` sauvegarde ; `events.mjs` notifie ; `ui.mjs` dessine ; `main.mjs` compose et écoute les intentions.

Les données restent sur l'appareil dans `localStorage`. Ne les considère pas comme une sauvegarde sûre ni comme des données partagées.
