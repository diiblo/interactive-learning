const ageTexte = "17";
const age = Number(ageTexte);
if (!Number.isFinite(age) || age < 0 || age > 120) {
  console.log("Âge invalide");
} else if (age < 12) {
  console.log("Enfant");
} else if (age < 18) {
  console.log("Adolescent");
} else {
  console.log("Adulte");
}
