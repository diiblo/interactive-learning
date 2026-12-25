import { MessageChannel as ThreadChannel, MessagePort as ThreadPort, Worker as Thread } from 'node:worker_threads';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { JS_TIMEOUT_MS, runJavascript } from './js-sandbox';

afterEach(() => vi.unstubAllGlobals());

function mountWorkerFrame() {
  let worker: Thread | undefined;
  let relay: ThreadChannel | undefined;
  const remove = vi.fn(() => {
    relay?.port1.close();
    void worker?.terminate();
  });
  const frame = {
    setAttribute: vi.fn(),
    contentWindow: {
      postMessage({ code, worker: source }: { code: string; worker: string }, _: string, [port]: [ThreadPort]) {
        worker = new Thread(`
          const { parentPort } = require('node:worker_threads');
          globalThis.self = globalThis;
          globalThis.addEventListener = (name, callback) => {
            if (name === 'message') parentPort.once('message', ({ code, port }) => callback({ data: code, ports: [port] }));
            if (name === 'unhandledrejection') process.on('unhandledRejection', (reason) => callback({ reason, preventDefault() {} }));
          };
          ${source}
        `, { eval: true });
        relay = new ThreadChannel();
        relay.port1.on('message', (message) => port.postMessage(message));
        worker.on('error', (error) => port.postMessage({ type: 'done', error: error.message }));
        worker.postMessage({ code, port: relay.port2 }, [relay.port2]);
      },
    },
    onload: () => {},
    remove,
    srcdoc: '',
  };
  vi.stubGlobal('Worker', Thread);
  vi.stubGlobal('document', {
    createElement: () => frame,
    body: { append: () => frame.onload() },
  });
  return frame;
}

describe('Exécution JavaScript isolée', () => {
  it('renvoie le statut indisponible sans exécuter le code en l’absence de Worker', async () => {
    vi.stubGlobal('Worker', undefined);
    expect(await runJavascript('throw new Error("Script exécuté")')).toMatchObject({
      status: 'unavailable', logs: [],
    });
  });

  it('capture les niveaux de console et attend les timers et les promesses', async () => {
    const frame = mountWorkerFrame();
    const result = await runJavascript(`
      console.log("départ", { total: 3 });
      await new Promise((resolve) => setTimeout(resolve, 10));
      console.warn("avertissement");
      setTimeout(() => console.error("signal"), 5);
    `);
    expect(result).toEqual({ status: 'ok', logs: [
      { level: 'log', text: 'départ {"total":3}' },
      { level: 'warn', text: 'avertissement' },
      { level: 'error', text: 'signal' },
    ] });
    expect(frame.setAttribute).toHaveBeenCalledWith('sandbox', 'allow-scripts');
    expect(frame.srcdoc).toContain("default-src 'none'");
    expect(frame.remove).toHaveBeenCalledOnce();
  });

  it.each([
    ['console.log("avant"); throw new Error("échec");', 'Error: échec'],
    ['Promise.reject(new Error("rejet"));', 'Error: rejet'],
    ['const = ;', 'SyntaxError'],
  ])('communique les erreurs du moteur pour %s', async (code, error) => {
    mountWorkerFrame();
    const result = await runJavascript(code);
    expect(result).toMatchObject({ status: 'error', error: expect.stringContaining(error) });
    if (code.startsWith('console.log')) expect(result.logs).toEqual([{ level: 'log', text: 'avant' }]);
  });

  it('coupe une boucle infinie à 2 000 ms et conserve les messages déjà affichés', async () => {
    const frame = mountWorkerFrame();
    expect(JS_TIMEOUT_MS).toBe(2000);
    const result = await runJavascript('console.log("entrée"); while (true) {}');
    expect(result).toEqual({
      status: 'timeout', logs: [{ level: 'log', text: 'entrée' }], error: 'Temps limite de 2 000 ms dépassé.',
    });
    expect(frame.remove).toHaveBeenCalledOnce();
  });

  it('nettoie le worker lors d’un changement de défi', async () => {
    const frame = mountWorkerFrame();
    const scope = new AbortController();
    const result = runJavascript('while (true) {}', scope.signal);
    scope.abort();
    await expect(result).resolves.toMatchObject({ status: 'aborted' });
    expect(frame.remove).toHaveBeenCalledOnce();
  });
});
