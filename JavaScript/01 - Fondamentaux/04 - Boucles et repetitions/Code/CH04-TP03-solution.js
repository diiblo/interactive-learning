const maximum = 20;
let total = 0;
for (let nombre = 2; nombre <= maximum; nombre += 2) {
  total += nombre;
}
console.log(`Somme des pairs : ${total}`);
