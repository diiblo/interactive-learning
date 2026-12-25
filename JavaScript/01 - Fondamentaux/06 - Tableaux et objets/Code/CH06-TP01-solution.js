const achats = ["Stylo", "Cahier"];
achats.push("Classeur");
achats[0] = "Feutre";
console.log(`Longueur : ${achats.length}`);
for (const achat of achats) {
  console.log(achat);
}
