export function createRateLimiter({limit=3,windowMs=60000,now=()=>Date.now()}={}) {
  if(!Number.isInteger(limit)||limit<1||!Number.isInteger(windowMs)||windowMs<1) throw new Error('Configuration invalide');
  const buckets=new Map();
  return {allow(key){
    if(typeof key!=='string'||!key) return false;
    const time=now();let b=buckets.get(key);
    if(!b||time-b.start>=windowMs){b={start:time,count:0};buckets.set(key,b);}
    if(b.count>=limit)return false;b.count++;return true;
  }};
}
