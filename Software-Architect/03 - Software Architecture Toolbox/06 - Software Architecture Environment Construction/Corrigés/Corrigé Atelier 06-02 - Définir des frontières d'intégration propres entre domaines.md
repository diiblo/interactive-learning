# Corrigé Atelier 06-02 — Définir des frontières d'intégration propres entre domaines

- **Défaut structurel** : l'intégration via base de données partagée crée un **couplage fort** sur le schéma interne et empêche tout déploiement indépendant.
- **2 principes correctifs** :
  1. **Propriété des données par domaine** : seul le service propriétaire écrit dans ses tables.
  2. **Contrats d'interface explicites et versionnés** : communication via API (REST/gRPC) pour les requêtes synchrones ou événements métier pour les notifications asynchrones.

**Pourquoi cette solution :** Des frontières d'intégration propres protègent la vélocité des équipes autant que la stabilité du système.
