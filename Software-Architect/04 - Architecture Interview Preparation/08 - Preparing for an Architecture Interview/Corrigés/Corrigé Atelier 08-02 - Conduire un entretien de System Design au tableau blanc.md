# Corrigé Atelier 08-02 — Conduire un entretien de System Design au tableau blanc

1. **Clarification & Périmètre (5–8 min)** : cas d'usage (création, redirection, expiration, analytics ?), ratio lecture/écriture, latence cible, disponibilité.
2. **Estimations d'ordres de grandeur (3–5 min)** : requêtes/sec moyennes et pics, volume de stockage sur 5 ans, taille du cache.
3. **Architecture haut niveau (10–15 min)** : API, génération d'ID courts, base de données, cache distribué (lectures massives), load balancer.
4. **Approfondissement & Trade-offs (10–15 min)** : gestion des collisions, hotspots, tolérance aux pannes, sécurité/anti-abus, observabilité.

**Pourquoi cette solution :** En System Design, la qualité des questions de clarification compte autant que le schéma final.
