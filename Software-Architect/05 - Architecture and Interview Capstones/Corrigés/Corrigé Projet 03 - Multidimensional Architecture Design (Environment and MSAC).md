# Corrigé Projet 03 — Multidimensional Architecture Design (Environment and MSAC)

1. **Environment Construction** : définir 4 vues (métier, logique, données, déploiement), verrouiller les NFR (pic ×5, latence suivi < 300 ms, observabilité, reprise) et interdire les accès croisés directs aux tables entre domaines.
2. **MSAC** : pour 12 développeurs, structurer 3–4 domaines cohérents (Expéditions, Suivi temps réel, Notifications, Facturation) en monolithe modulaire ou services à forte cohésion, avec bus d'événements asynchrone pour absorber les pics de notifications sans bloquer le suivi.
3. **ADR Trade-offs** : comparer synchrone vs asynchrone sur fraîcheur, résilience aux pics et coût d'exploitation.
