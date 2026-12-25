# Boîte à outils d'Architecture (Environment & MSAC)

## Environment Construction (Ch. 6)
Un environnement d'architecture solide articule :
- **Frontières de domaines** : qui possède quelles données et responsabilités métier.
- **Vues d'architecture** : métier, logique/applicative, données, déploiement/exploitation.
- **Exigences non fonctionnelles (NFR)** : disponibilité, latence, sécurité, observabilité, coûts, conformité.
- **Gouvernance légère** : ADR (*Architecture Decision Records*), standards d'API et revues de design.

## Multidimensional Structural Construction — MSAC (Ch. 7)
- **Faible couplage / Forte cohésion** : regrouper ce qui change ensemble, isoler ce qui évolue indépendamment.
- **Dimensions structurelles** : décomposition fonctionnelle, frontières de services/composants, flux synchrones vs asynchrones, résilience et évolutivité.
- **Arbitrage de compromis (*Trade-offs*)** : toute décision d'architecture échange une qualité contre une autre (ex. simplicité vs scalabilité horizontale, cohérence forte vs disponibilité).
