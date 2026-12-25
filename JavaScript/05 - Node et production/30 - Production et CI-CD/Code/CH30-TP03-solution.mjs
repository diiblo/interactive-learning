export function loadConfig(env={}) {
  const raw=env.PORT ?? '3000';
  if(!/^\d+$/.test(String(raw)))throw new Error('PORT incorrect');
  const port=Number(raw);
  if(!Number.isInteger(port)||port<1||port>65535)throw new Error('PORT hors plage');
  const host=env.HOST ?? '127.0.0.1';
  const dbFile=env.DB_FILE ?? './data/app.sqlite';
  const mode=env.NODE_ENV ?? 'development';
  if(typeof host!=='string'||!host.trim()||typeof dbFile!=='string'||!dbFile.trim()||!['development','production','test'].includes(mode))throw new Error('Configuration incorrecte');
  return {port,host,dbFile,mode};
}
