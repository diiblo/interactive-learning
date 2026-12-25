# Démonstration — Premier formulaire de commande

**But :** partir de `ReactLab-Lot05`, créer `CommandeForm.tsx` et comprendre le trajet d'une saisie.

1. Installe `react-hook-form`, `zod`, `@hookform/resolvers`.
2. Crée un schéma `nom` (2 caractères minimum), `email` valide et `adresse` (8 caractères minimum).
3. Déclare `useForm` avec le resolver Zod, des `defaultValues` et `handleSubmit`.
4. Rends `input`, `label`, `aria-invalid`, `aria-describedby` et `role="alert"`.
5. Essaie un champ vide, un email mal formé, puis des valeurs valides.
6. Remplace le `console.log` de la démonstration par un `POST` vers `/api/orders` dans le projet ShopFlow.
7. Arrête le serveur : la saisie doit rester, et le message de panne doit être visible.

**Question :** pourquoi `noValidate` n'enlève-t-il pas la responsabilité d'indiquer une erreur de façon accessible ?
