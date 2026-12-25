function ordonner() {
  const etapes = ['debut'];
  return new Promise((resolve) => {
    setTimeout(() => {
      etapes.push('timer');
      resolve(etapes);
    }, 0);
    etapes.push('fin');
  });
}
ordonner().then((etapes) => console.log(etapes.join(' > ')));
module.exports = { ordonner };
