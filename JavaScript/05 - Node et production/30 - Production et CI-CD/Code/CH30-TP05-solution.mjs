export function healthStatus({databaseReady=false,shuttingDown=false}={}) {
  const ready=databaseReady===true && shuttingDown===false;
  return {status:ready?200:503,body:{ready}};
}
