export function runtimeInfo() {
  const major = Number(process.versions.node.split('.')[0]);
  return { runtime: 'Node.js', major, platform: process.platform };
}
