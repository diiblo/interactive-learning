export function parsePage(raw) {
  if(raw===null||raw===undefined||raw==='') return 1;
  if(typeof raw!=='number' && (typeof raw!=='string'||!/^[1-9]\d*$/.test(raw))) throw new RangeError('Page invalide');
  const page=Number(raw);
  if(!Number.isSafeInteger(page)||page<1) throw new RangeError('Page invalide');
  return page;
}
