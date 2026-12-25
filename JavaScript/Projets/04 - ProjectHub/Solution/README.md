# ProjectHub — Solution de référence du projet 04

**Stack :** JavaScript, Node.js (24 LTS recommandé), module natif `node:sqlite`, HTML/CSS sans framework. Pas de dépendances npm.

## Tester

Ouvrir un terminal dans `Projets/04 - ProjectHub/Solution` :

```bash
npm test
npm run check
```

## Lancer en local

Sous macOS/Linux :

```bash
DEMO_USERS_JSON='[{"username":"alice","password":"demo-password-123"}]' npm start
```

Sous PowerShell :

```powershell
$env:DEMO_USERS_JSON='[{"username":"alice","password":"demo-password-123"}]'
npm start
```

Ouvrir `http://127.0.0.1:3000`, puis se connecter avec le compte **de démonstration** indiqué. Si la base existe déjà, les utilisateurs sont conservés sans remplacer leur mot de passe.

Les fichiers SQLite sont sous `data/` (ignorés par Git). Les exemples de comptes sont **destinés exclusivement au développement local** ; ne jamais les utiliser sur Internet.

## Fonctions

- Connexion par mot de passe hashé (`scrypt`) et session opaque `HttpOnly`, `SameSite=Strict`.
- Projets isolés par propriétaire : liste, ajout, suppression.
- Tâches par projet : liste, ajout, changement d’état.
- Validation serveur, contrôles d’autorisation, requêtes préparées SQLite.
- En-têtes de base et vérification de l’origine sur les mutations.
- Endpoints `/health` et `/ready` ; tests d’intégration HTTP.

## Docker (démonstration locale)

```bash
DEMO_USERS_JSON='[ {"username":"alice","password":"demo-password-123"} ]' docker compose up --build
```

**Attention :** le `compose.yaml` est **réservé à une démonstration locale** (`NODE_ENV=development`, port lié à `127.0.0.1`). Avec `NODE_ENV=production`, l’application émet un cookie `Secure` qui exige HTTPS. Pour une vraie production, ajouter un proxy HTTPS, gestion des secrets, sauvegardes SQLite, limitation de débit partagée, surveillance, stratégie CSRF et tests de sécurité. Ne pas exposer ce conteneur tel quel.

## Pistes d’amélioration

Ajouter inscription/administration, rôles, édition de tâches, pagination, audit et tests E2E ; évaluer les mécanismes de session persistante en environnement multi-instance.
