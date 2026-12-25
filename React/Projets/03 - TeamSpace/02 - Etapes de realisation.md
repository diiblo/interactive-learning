# TeamSpace — Étapes de réalisation

1. **Initialisation (30 min)** : copie de ton ReactLab du lot 07 ; crée une branche Git dédiée et lance les tests existants.
2. **Navigation (30–45 min)** : ajoute une page « Projets », accessible uniquement après connexion.
3. **API de projets (45–60 min)** : implémente `/api/projects` avec filtrage serveur par utilisateur.
4. **Tâches (60–90 min)** : API GET/POST/PATCH par projet, formulaire contrôlé, statut coché ; protège les mutations CSRF.
5. **Fichiers (60–90 min)** : sélection `.txt`/`.csv`, validation 64 Ko client/serveur, stockage serveur temporaire, liste et téléchargement.
6. **Temps réel (60–90 min)** : canal `/ws?projectId=...` authentifié, notifications `file:added` / `task:changed`, fermeture au démontage.
7. **Qualité (45–60 min)** : états loading/error, messages accessibles, bouton de reconnexion, traitement des API arrêtées.
8. **Recette (60 min)** : tests de sessions, interdiction d'accès au projet 9, taille/type de fichier, two tabs, perte du WS.

## Dépendances

Les étapes 3–5 fonctionnent sans WebSocket. L'étape 6 n'envoie qu'un **signal**, puis React demande les nouvelles données via API. Ne stocke pas d'informations sensibles en cache persistant dans le navigateur.

## Travail conseillé

Après chaque étape, prends une capture de l'interface et indique dans ton journal Obsidian ce qui fonctionne et ce qui bloque. Termine la [[Projets/03 - TeamSpace/03 - Recette et evaluation|recette]] avant d'ouvrir la [[Projets/03 - TeamSpace/04 - Correction guidee|correction]].
