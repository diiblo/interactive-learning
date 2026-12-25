const competences = [
  { id: 1, nom: 'HTML', niveau: 3 },
  { id: 2, nom: 'CSS', niveau: 2 },
  { id: 3, nom: 'JavaScript', niveau: 4 },
];
const selection = competences.filter((c) => c.niveau >= 3);
const etiquettes = selection.map((c) => c.nom.toUpperCase());
const css = competences.find((c) => c.nom === 'CSS');
console.log(etiquettes);
console.log(css?.niveau);
console.log(competences.length);
