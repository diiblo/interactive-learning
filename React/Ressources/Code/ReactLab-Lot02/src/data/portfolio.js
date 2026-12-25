export const profil = {
  prenom: 'Alex',
  metier: 'Développeur frontend',
  ville: 'Paris',
  bio: 'Je construis des interfaces claires et accessibles, et je progresse chaque jour.',
  email: 'alex@example.com',
};

export const competences = [
  { id: 'html', nom: 'HTML' },
  { id: 'css', nom: 'CSS' },
  { id: 'js', nom: 'JavaScript' },
  { id: 'react', nom: 'React' },
];

export const projets = [
  {
    id: 'portfolio', titre: 'Portfolio',
    description: 'Un site personnel modulaire pour présenter mon travail.',
    categorie: 'Web', niveau: 'debutant', publie: true,
  },
  {
    id: 'notes', titre: 'Carnet de notes',
    description: 'Une idée de projet à développer dans les prochains lots.',
    categorie: 'Productivité', niveau: 'avance', publie: false,
  },
  {
    id: 'catalogue', titre: 'Catalogue',
    description: 'Une vitrine de produits avec composants réutilisables.',
    categorie: 'Web', niveau: 'avance', publie: true,
  },
];
