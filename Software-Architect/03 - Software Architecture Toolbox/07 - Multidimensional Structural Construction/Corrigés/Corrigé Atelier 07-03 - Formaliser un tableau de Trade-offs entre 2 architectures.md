# Corrigé Atelier 07-03 — Formaliser un tableau de Trade-offs entre 2 architectures

- **API REST synchrone** : fraîcheur immédiate, infrastructure simple ; mais couplage temporel fort (si le moteur de recherche tombe, la mise à jour échoue ou ralentit).
- **Événements asynchrones** : découplage temporel et forte résilience aux pics/pannes ; mais cohérence éventuelle (délai de quelques millisecondes/secondes) et exploitation d'un broker + gestion des doublons/erreurs.
- **Décision type** : l'asynchrone est généralement préféré pour l'indexation recherche car un délai de quelques secondes est acceptable en échange de la résilience.

**Pourquoi cette solution :** Expliciter les trade-offs transforme une opinion personnelle en décision d'architecture défendable.
