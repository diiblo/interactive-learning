# Corrigé Atelier 06-01 — Cartographier les vues et contraintes NFR d'un environnement cible

1. **4 vues clés** : Vue métier (domaines & flux), Vue logique/applicative (services & API), Vue données (stockage, propriété, réplication), Vue déploiement/infrastructure (réseau, environnements, CI/CD).
2. **5 NFR critiques** :
   - **Sécurité & conformité (RGPD)** : chiffrement, isolation multi-tenant, résidence des données en UE.
   - **Disponibilité & reprise (RTO/RPO)** : sauvegardes testées et tolérance aux pannes.
   - **Performance / Scalabilité** : objectifs de latence p95 et montée en charge.
   - **Observabilité** : logs structurés, métriques, traces distribuées et alertes.
   - **Maîtrise des coûts (FinOps)** et maintenabilité.

**Pourquoi cette solution :** Un environnement d'architecture bien construit rend visibles les contraintes invisibles avant qu'elles ne deviennent des crises en production.
