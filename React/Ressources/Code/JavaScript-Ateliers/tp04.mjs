const profil = { nom: 'Sofia', ville: 'Lille', tags: ['HTML', 'CSS'] };
const { nom } = profil;
const profilMisAJour = {
  ...profil,
  ville: 'Nantes',
  tags: [...profil.tags, 'React'],
};
console.log(nom);
console.log(profil.ville, profil.tags.length);
console.log(profilMisAJour.ville, profilMisAJour.tags.length);
