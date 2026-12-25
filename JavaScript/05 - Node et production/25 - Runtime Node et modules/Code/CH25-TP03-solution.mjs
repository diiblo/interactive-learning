import os from 'node:os';
export function machineInfo() {
  return {
    cpuCount: os.availableParallelism(),
    memoryMB: Math.round(os.totalmem() / (1024 * 1024)),
    platform: os.platform()
  };
}
