export function csvSummary(text) {
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  if (lines.shift()?.trim() !== 'produit,prix,quantite') throw new Error('En-tête attendu');
  let total = 0;
  for (const line of lines) {
    const parts = line.split(',');
    if (parts.length !== 3 || parts.some(v => !v.trim())) throw new Error('Ligne invalide');
    const price = Number(parts[1]);
    const quantity = Number(parts[2]);
    if (!Number.isFinite(price) || price < 0 || !Number.isInteger(quantity) || quantity < 0) {
      throw new Error('Prix ou quantité invalide');
    }
    total += price * quantity;
  }
  return { lines: lines.length, total };
}
