const nombre = 29;
let estPremier = nombre >= 2 && Number.isInteger(nombre);
if (estPremier) {
  for (let diviseur = 2; diviseur * diviseur <= nombre; diviseur++) {
    if (nombre % diviseur === 0) {
      estPremier = false;
      break;
    }
  }
}
console.log(`${nombre} ${estPremier ? "est premier" : "n'est pas premier"}`);
