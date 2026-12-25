# Démonstration — diagnostiquer quatre erreurs sans exposer de secrets

## Cas 1 : API indisponible

Arrête le serveur pendant que TeamSpace est ouvert. Essaie de rafraîchir la liste des projets. L'interface affiche une erreur réseau et un moyen de relancer. Elle n'annonce jamais un succès fictif.

## Cas 2 : session absente

Dans un onglet privé, appelle `/api/projects/1/files`. Résultat attendu : **401** sans liste de documents.

## Cas 3 : droits insuffisants

Connecte le compte membre, puis demande l'identifiant du projet réservé à l'administrateur. Résultat attendu : **403**, y compris si tu connais l'URL exacte.

## Cas 4 : validation

Envoie un fichier `fichier.exe`, ou un texte de plus de 64 Ko. Résultat attendu : **415** ou **413**, aucun fichier ajouté et un message compréhensible.

## Bonus : crash de rendu

Enveloppe volontairement un composant expérimental dans une Error Boundary. Fais-y lever une erreur **pendant le rendu** et observe le fallback. Puis génère une erreur dans un bouton : elle demande une autre prise en charge.

## Critères de validation

- [ ] Le status HTTP est explicite.
- [ ] Les messages restent utiles sans exposer la pile serveur, cookie ou identifiants de session.
- [ ] Les mutations invalides n'altèrent pas les données.
- [ ] L'erreur réseau est distincte de l'erreur d'autorisation.
