const noteTexte = "14.5";
const note = Number(noteTexte);
if (!Number.isFinite(note) || note < 0 || note > 20) {
  console.log("Note invalide");
} else if (note < 10) {
  console.log("Insuffisant");
} else if (note < 12) {
  console.log("Passable");
} else if (note < 16) {
  console.log("Bien");
} else {
  console.log("Très bien");
}
