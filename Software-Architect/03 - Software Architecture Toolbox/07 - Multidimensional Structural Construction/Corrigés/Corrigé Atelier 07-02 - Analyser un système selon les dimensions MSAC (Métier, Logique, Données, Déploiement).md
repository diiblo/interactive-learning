# Corrigé Atelier 07-02 — Analyser un système selon les dimensions MSAC (Métier, Logique, Données, Déploiement)

1. **Flux & Résilience** : clé d'**idempotence** obligatoire sur chaque requête de paiement (empêche tout double débit en cas de retry réseau), circuit-breaker vers le prestataire bancaire, traitement asynchrone des tâches secondaires (email, facture).
2. **Données** : transactions ACID strictes sur l'état du paiement + journal d'audit immuable.
3. **Déploiement** : services applicatifs *stateless* scalables horizontalement, limitation de débit (*rate limiting*) et isolation du service paiement pour qu'une panne du catalogue ne bloque pas l'encaissement.

**Pourquoi cette solution :** L'approche multidimensionnelle (MSAC) évite d'oublier une dimension critique lors de la conception structurelle.
