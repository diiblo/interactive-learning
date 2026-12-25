# Atelier 07-02 — Analyser un système selon les dimensions MSAC (Métier, Logique, Données, Déploiement)

### Situation
Tu conçois un module de **paiement en ligne** devant supporter un pic Black Friday (×10 trafic) sans jamais débiter deux fois le même client.

### Ta mission
Décris les décisions structurelles clés sur **3 dimensions** :
1. **Flux & Résilience** (synchrone vs asynchrone, idempotence, retry) ;
2. **Données** (cohérence transactionnelle) ;
3. **Déploiement** (scalabilité horizontale, isolation des pannes).

<details>
<summary>Indice 1</summary>
Pense à la clé d'idempotence (anti double-débit), à la mise en file asynchrone des notifications/factures, et à l'autoscaling stateless.
</details>
