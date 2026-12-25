const correct = Number("14");
const incorrect = Number("inconnu");
const vide = Number("");
console.log("correct :", correct, Number.isNaN(correct));
console.log("incorrect :", incorrect, Number.isNaN(incorrect));
console.log("vide :", vide, Number.isNaN(vide));
console.log("type incorrect :", typeof incorrect);
