function notifier(action, delai = 50) {
  const id = setTimeout(action, delai);
  return () => clearTimeout(id);
}
let compteur = 0;
const annuler = notifier(() => { compteur += 1; }, 25);
annuler();
setTimeout(() => console.log('Notifications :', compteur), 50);
module.exports = { notifier };
