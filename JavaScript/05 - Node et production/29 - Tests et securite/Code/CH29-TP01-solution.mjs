export function cartTotal(items) {
  if(!Array.isArray(items)) throw new TypeError('Panier invalide');
  return items.reduce((total,item)=>{
    if(!Number.isSafeInteger(item.priceCents) || item.priceCents<0 ||
       !Number.isSafeInteger(item.quantity) || item.quantity<0) throw new Error('Ligne invalide');
    const line=item.priceCents*item.quantity;
    if(!Number.isSafeInteger(line) || !Number.isSafeInteger(total+line)) throw new RangeError('Montant trop grand');
    return total+line;
  },0);
}
