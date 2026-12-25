export async function shutdown(server,closeDatabase) {
  try {
    await new Promise((resolve,reject)=>server.close(err=>err?reject(err):resolve()));
  } finally {
    await closeDatabase();
  }
}
