export function normalizeCount(value,fallback=10) {
  const result=value??fallback;
  if(!Number.isInteger(result)||result<0) throw new RangeError('Compteur invalide');
  return result;
}
