// Module partagé par les TP 27-04, 27-05 et 27-06.
export function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(payload));
}

export async function readJson(req, limit = 16 * 1024) {
  const type = req.headers['content-type'] ?? '';
  if (!/^application\/json(?:\s*;|\s*$)/i.test(type)) {
    throw Object.assign(new Error('Content-Type application/json requis'), { status: 415 });
  }
  let size = 0;
  const parts = [];
  try {
    for await (const chunk of req) {
      size += chunk.length;
      if (size > limit) throw Object.assign(new Error('Corps trop volumineux'), { status: 413 });
      parts.push(chunk);
    }
    const raw = Buffer.concat(parts).toString('utf8');
    try { return JSON.parse(raw); }
    catch { throw Object.assign(new Error('JSON invalide'), { status: 400 }); }
  } catch (error) {
    // Un flux déjà interrompu doit remonter une erreur contrôlée.
    if (error.status) throw error;
    throw Object.assign(new Error('Lecture interrompue'), { status: 400 });
  }
}
