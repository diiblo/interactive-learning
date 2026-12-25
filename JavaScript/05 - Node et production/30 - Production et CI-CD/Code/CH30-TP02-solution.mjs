export function createLruCache(max=2) {
  if(!Number.isInteger(max)||max<1) throw new RangeError('Capacité invalide');
  const data=new Map();
  return {
    get(key){if(!data.has(key))return undefined;const v=data.get(key);data.delete(key);data.set(key,v);return v;},
    set(key,value){if(data.has(key))data.delete(key);data.set(key,value);if(data.size>max)data.delete(data.keys().next().value);},
    delete(key){return data.delete(key);},
    size(){return data.size;}
  };
}
