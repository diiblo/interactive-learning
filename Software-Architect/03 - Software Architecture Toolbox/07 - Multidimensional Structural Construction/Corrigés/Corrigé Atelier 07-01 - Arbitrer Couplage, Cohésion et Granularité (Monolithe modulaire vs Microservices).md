# Corrigé Atelier 07-01 — Arbitrer Couplage, Cohésion et Granularité (Monolithe modulaire vs Microservices)

1. **Analyse structurelle** : 18 microservices pour 6 développeurs introduisent un coût massif (latence réseau, transactions distribuées, CI/CD, observabilité, débogage) sans bénéfice organisationnel, avec risque de « monolithe distribué » fortement couplé.
2. **Alternative recommandée** : un **monolithe modulaire** structuré par domaines métier à forte cohésion et interfaces internes strictes.
3. **Signal d'extraction futur** : besoin avéré de scalabilité indépendante, cycle de déploiement distinct ou croissance d'équipe dédiée sur un domaine précis.

**Pourquoi cette solution :** La bonne granularité structurelle équilibre cohésion, couplage et capacité réelle de l'organisation.
