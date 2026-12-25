self.addEventListener('message', async ({ data: code, ports: [port] }) => {
  const send = port.postMessage.bind(port);
  const nativeTimeout = self.setTimeout.bind(self);
  const nativeInterval = self.setInterval.bind(self);
  const clearTimeout = self.clearTimeout.bind(self);
  const clearInterval = self.clearInterval.bind(self);
  const pending = new Set();
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  let completed = false;
  let settled = false;
  let error;
  let lines = 0;
  let activeCallbacks = 0;

  const describe = (value) => {
    if (typeof value === 'string') return value;
    if (typeof value === 'bigint') return `${value}n`;
    if (value instanceof Error) return `${value.name}: ${value.message}`;
    const seen = new WeakSet();
    try {
      return JSON.stringify(value, (_, entry) => {
        if (typeof entry === 'bigint') return `${entry}n`;
        if (entry && typeof entry === 'object') {
          if (seen.has(entry)) return '[Circulaire]';
          seen.add(entry);
        }
        return entry;
      }) ?? String(value);
    } catch {
      return '[Valeur non affichable]';
    }
  };

  function finish() {
    if (settled || (!error && (!completed || pending.size || activeCallbacks))) return;
    settled = true;
    send({ type: 'done', error });
  }

  function fail(reason) {
    error = describe(reason).slice(0, 2000) || 'Erreur JavaScript';
    finish();
  }

  self.addEventListener('error', (event) => {
    event.preventDefault();
    fail(event.error ?? event.message);
  });
  self.addEventListener('unhandledrejection', (event) => {
    event.preventDefault();
    fail(event.reason);
  });

  for (const [level, method] of [['log', 'log'], ['warn', 'warn'], ['error', 'error'], ['log', 'info']]) {
    console[method] = (...args) => {
      if (lines++ >= 100) return;
      const text = args.slice(0, 30).map((value) => describe(value).slice(0, 2000)).join(' ').slice(0, 2000);
      send({ type: 'log', level, text });
    };
  }

  async function invoke(callback, args) {
    activeCallbacks++;
    try {
      await callback(...args);
    } catch (reason) {
      fail(reason);
    } finally {
      activeCallbacks--;
      nativeTimeout(finish, 0);
    }
  }

  self.setTimeout = (callback, delay, ...args) => {
    if (typeof callback !== 'function') throw new TypeError('Le timer attend une fonction.');
    const id = nativeTimeout(() => {
      pending.delete(id);
      void invoke(callback, args);
    }, delay);
    pending.add(id);
    return id;
  };
  self.setInterval = (callback, delay, ...args) => {
    if (typeof callback !== 'function') throw new TypeError('Le timer attend une fonction.');
    const id = nativeInterval(() => { void invoke(callback, args); }, delay);
    pending.add(id);
    return id;
  };
  self.clearTimeout = (id) => {
    clearTimeout(id);
    pending.delete(id);
    nativeTimeout(finish, 0);
  };
  self.clearInterval = (id) => {
    clearInterval(id);
    pending.delete(id);
    nativeTimeout(finish, 0);
  };

  try {
    await new AsyncFunction(`"use strict";\n${code}`)();
    completed = true;
    nativeTimeout(finish, 0); // Let the browser deliver pending microtasks and rejection events.
  } catch (reason) {
    fail(reason);
  }
}, { once: true });
