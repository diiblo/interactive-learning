const estValide = (niveau) => niveau >= 3;
const mention = (niveau) => {
  if (niveau >= 4) return 'Confirmé';
  if (niveau >= 3) return 'Intermédiaire';
  return 'À pratiquer';
};
for (const niveau of [2, 3, 4]) {
  console.log(niveau, estValide(niveau), mention(niveau));
}
