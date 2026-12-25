# Corrigé Atelier 09-01 — Répondre à une question piège de compromis technique (SQL vs NoSQL)

1. **Posture** : pas de choix universel — la décision dépend des profils d'accès, des besoins de cohérence et de la structure des données.
2. **Critères clés** :
   - **SQL (Relationnel)** : données structurées fortement reliées, transactions **ACID** strictes, requêtes ad-hoc complexes et reporting.
   - **NoSQL (Document, Clé-Valeur, Colonnes)** : schémas évolutifs, accès par clé à très faible latence, très haut débit d'écriture ou scalabilité horizontale massive.
3. **Exemples** : **SQL** pour la comptabilité/facturation/commandes ; **NoSQL** (clé-valeur/document) pour un cache de session, un catalogue très hétérogène ou de la télémétrie IoT.

**Pourquoi cette solution :** Un architecte répond aux questions d'entretien par des critères objectifs et des compromis, jamais par effet de mode.
