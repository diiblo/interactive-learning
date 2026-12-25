const emailOuDefaut = (user) => user?.contact?.email ?? 'aucun email';
const score = (user) => user?.points ?? 0;
const tests = [
  { contact: { email: 'm@ex.fr' }, points: 0 },
  { contact: {}, points: 8 },
  {},
  null,
];
for (const user of tests) console.log(emailOuDefaut(user), score(user));
