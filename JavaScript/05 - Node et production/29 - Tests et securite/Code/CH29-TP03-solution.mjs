export async function readJson(req,maxBytes=4096) {
  const chunks=[]; let size=0;
  for await (const chunk of req) {
    const part=Buffer.isBuffer(chunk)?chunk:Buffer.from(chunk);
    size+=part.length;
    if(size>maxBytes){ const err=new Error('Corps trop volumineux');err.status=413;throw err; }
    chunks.push(part);
  }
  try {return JSON.parse(Buffer.concat(chunks).toString('utf8'));}
  catch{const err=new Error('JSON mal formé');err.status=400;throw err;}
}
