function scenario() {
  const etapes = ['synchrone'];
  return new Promise((resolve) => {
    Promise.resolve().then(() => etapes.push('micro-1'));
    queueMicrotask(() => etapes.push('micro-2'));
    setTimeout(() => {
      etapes.push('timer');
      resolve(etapes);
    }, 0);
  });
}
scenario().then((x) => console.log(x.join(' > ')));
module.exports = { scenario };
