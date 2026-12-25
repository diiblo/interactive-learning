function trace() {
  const etapes = ['debut'];
  function calcul() { etapes.push('calcul'); }
  calcul();
  etapes.push('fin');
  return etapes;
}
console.log(trace().join(' > '));
module.exports = { trace };
