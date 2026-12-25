export function parsePort(args = []) {
  if (args.length === 0) return 3000;
  if (args.length !== 1 || !/^--port=\d+$/.test(args[0])) {
    throw new Error('Usage : --port=3000');
  }
  const port = Number(args[0].slice('--port='.length));
  if (port < 1 || port > 65535) throw new RangeError('Port invalide');
  return port;
}
