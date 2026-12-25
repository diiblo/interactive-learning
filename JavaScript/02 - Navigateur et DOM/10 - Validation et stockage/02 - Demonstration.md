# Démonstration — Formulaire avec sauvegarde

**Durée indicative : 30 min.** Crée une page contenant `<form id="form"><label for="nom">Nom</label><input id="nom"><button>Enregistrer</button></form><p id="message" role="status"></p>`.

1. Ajouter un écouteur `submit` et `event.preventDefault()`.
2. Lire `nom.value.trim()` et refuser moins de 3 caractères.
3. Après validation, appeler `localStorage.setItem('demo-nom', valeur)` dans un `try/catch`.
4. Au chargement, lire `localStorage.getItem('demo-nom')` ; remplir le champ avec la valeur si elle existe.
5. Recharger la page. Saisir ensuite une valeur vide pour vérifier que la donnée précédente n'est pas écrasée.
6. Dans les outils de développement, modifier manuellement la clé et observer le comportement.

**À expliquer :** pourquoi valider avant d'écrire ? Que se passe-t-il si l'écriture échoue ?
