/// <reference types="vite/client" />

import workerSource from './js-sandbox-worker.js?raw';

export const JS_TIMEOUT_MS = 2_000;

export interface JavascriptLog {
  level: 'log' | 'warn' | 'error';
  text: string;
}

export type JavascriptResult = { logs: JavascriptLog[] } & (
  | { status: 'ok' }
  | { status: 'error' | 'timeout' | 'unavailable' | 'aborted'; error: string }
);

type WorkerReply = { type: 'log' } & JavascriptLog
  | { type: 'done'; error?: string }
  | { type: 'unavailable'; error: string };

// An opaque-origin frame owns the blob worker so snippets cannot access this app's origin.
// The CSP also blocks network requests and external scripts from the frame and its blob worker.
const frameDocument = `<!doctype html>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:">
<script>
window.addEventListener('message', function start(event) {
  if (event.source !== parent || !event.ports[0]) return;
  window.removeEventListener('message', start);
  const port = event.ports[0];
  const unavailable = (error) => port.postMessage({ type: 'unavailable', error });
  const url = URL.createObjectURL(new Blob([event.data.worker], { type: 'text/javascript' }));
  try {
    const worker = new Worker(url);
    const channel = new MessageChannel();
    const timer = setTimeout(() => worker.terminate(), Math.max(0, event.data.deadline - Date.now()));
    channel.port1.onmessage = ({ data }) => {
      port.postMessage(data);
      if (data.type === 'done') {
        clearTimeout(timer);
        worker.terminate();
        channel.port1.close();
      }
    };
    worker.onerror = (error) => {
      clearTimeout(timer);
      worker.terminate();
      channel.port1.close();
      unavailable(error.message || 'Impossible de démarrer le Web Worker.');
    };
    worker.postMessage(event.data.code, [channel.port2]);
  } catch (error) {
    unavailable(error.message);
  } finally {
    URL.revokeObjectURL(url);
  }
});
</script>`;

export function runJavascript(code: string, signal?: AbortSignal): Promise<JavascriptResult> {
  const logs: JavascriptLog[] = [];
  if (signal?.aborted) return Promise.resolve({ status: 'aborted', logs, error: 'Exécution annulée.' });
  if (typeof Worker === 'undefined' || typeof document === 'undefined' || typeof MessageChannel === 'undefined') {
    return Promise.resolve({ status: 'unavailable', logs, error: 'Web Worker indisponible dans cet environnement.' });
  }

  return new Promise((resolve) => {
    const frame = document.createElement('iframe');
    const channel = new MessageChannel();
    const deadline = performance.now() + JS_TIMEOUT_MS;
    const workerDeadline = Date.now() + JS_TIMEOUT_MS;
    const timeout = () => finish({ status: 'timeout', logs, error: 'Temps limite de 2 000 ms dépassé.' });
    const timer = setTimeout(timeout, JS_TIMEOUT_MS);
    const abort = () => finish({ status: 'aborted', logs, error: 'Exécution annulée.' });
    let finished = false;

    function finish(result: JavascriptResult) {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
      channel.port1.close();
      channel.port2.close();
      frame.remove();
      resolve(result);
    }

    channel.port1.onmessage = ({ data }: MessageEvent<WorkerReply>) => {
      if (performance.now() >= deadline) return timeout();
      if (data.type === 'log') {
        logs.push({ level: data.level, text: data.text });
      } else if (data.type === 'unavailable') {
        finish({ status: 'unavailable', logs, error: data.error });
      } else if (data.type === 'done') {
        finish(data.error ? { status: 'error', logs, error: data.error } : { status: 'ok', logs });
      }
    };
    frame.hidden = true;
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.title = 'Sandbox JavaScript';
    frame.srcdoc = frameDocument;
    frame.onload = () => {
      try {
        frame.contentWindow!.postMessage({ code, worker: workerSource, deadline: workerDeadline }, '*', [channel.port2]);
      } catch {
        finish({ status: 'unavailable', logs, error: 'Impossible de démarrer le Web Worker.' });
      }
    };
    signal?.addEventListener('abort', abort, { once: true });
    document.body.append(frame);
  });
}
