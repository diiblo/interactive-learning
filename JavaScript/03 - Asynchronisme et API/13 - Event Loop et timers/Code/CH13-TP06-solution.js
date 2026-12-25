function creerRappel(action) {
  let timer = null;
  return {
    programmer(delai) {
      if (timer !== null) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        action();
      }, delai);
    },
    annuler() {
      if (timer !== null) clearTimeout(timer);
      timer = null;
    },
  };
}
let appels = 0;
const rappel = creerRappel(() => { appels += 1; });
rappel.programmer(25);
rappel.programmer(10);
setTimeout(() => console.log('Appels :', appels), 45);
module.exports = { creerRappel };
