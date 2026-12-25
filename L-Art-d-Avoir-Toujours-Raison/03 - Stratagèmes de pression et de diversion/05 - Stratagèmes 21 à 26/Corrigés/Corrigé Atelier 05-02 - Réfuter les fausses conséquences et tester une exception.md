# Corrigé Atelier 05-02 — Réfuter les fausses conséquences et tester une exception

1. **Identification** :
   - **Objection A — Stratagème XXIV (Tirer de fausses conclusions)** : déformer l'esprit de ta proposition pour en déduire des conséquences absurdes et dangereuses (« paralyser l'entreprise ») qu'elle n'implique pas (*apagogie* abusive / *fallacia non causæ ut causæ*).
   - **Objection B — Stratagème XXV (Trouver une exception / *instance*)** : opposer un cas particulier (le cousin qui perd son mot de passe) pour invalider ta règle générale.
2. **Les 3 tests de Schopenhauer sur l'Objection B** :
   - *L'exemple est-il vrai ?* Plausible, mais anecdotique et hors contexte d'entreprise.
   - *Entre-t-il dans le domaine de la proposition ?* Non : on parle de sauvegardes d'entreprise avec gestion centralisée des clés (recovery key), pas d'un particulier sans coffre de clés.
   - *Est-il réellement incompatible avec la proposition ?* Non : perdre un mot de passe est un défaut de gestion des accès, pas un défaut du chiffrement contre le vol de données.
3. **Parades** :
   - **Objection A** : « Chiffrer les sauvegardes locales n'empêche en rien le partage d'informations entre équipes autorisées : tu tires une conséquence qui ne découle pas de ma proposition. »
   - **Objection B** : « Cet exemple ne s'applique pas à notre cas : en entreprise, les clés de récupération sont gérées par l'IT, donc le chiffrement protège contre le vol sans créer de perte de données. »

**Pourquoi cette solution :** Rejeter les conséquences inventées (XXIV) et soumettre tout contre-exemple aux trois tests de pertinence (XXV) maintient la rigueur du débat.
