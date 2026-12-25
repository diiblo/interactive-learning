export async function retryGET(url, fetcher=fetch, essais=3) {
  for (let tentative=1;tentative<=essais;tentative++) {
    const r=await fetcher(url);
    if (r.ok) return r.json();
    if (r.status!==503 || tentative===essais) throw new Error(`HTTP ${r.status}`);
    await new Promise(resolve=>setTimeout(resolve,10*tentative));
  }
}
let appels=0;
const fauxFetch=async()=>{appels++;return appels<3 ? {ok:false,status:503} : {ok:true,json:async()=>({ok:true})};};
console.log(await retryGET('/test',fauxFetch), appels);
