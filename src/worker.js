// Runs Python away from the page, so a runaway loop can be stopped.
// RUNTIME (the text of src/runtime.py) is defined just before this code.
self.window = self;
let muted = false, chars = 0, handle = null, buf = '', bufKind = '';
const flush = () => { if (buf) postMessage({ k: bufKind, t: buf }); buf = ''; };
self.mlOut = (k, t) => {
  if (muted) return;
  if (k === 'out' || k === 'err') {
    chars += t.length;
    if (chars > 60000) { if (chars - t.length <= 60000) { buf += '\n… output cut here: the program printed too much to show.\n'; } return; }
    if (k !== bufKind || buf.length > 4000) flush();
    bufKind = k; buf += t; return;
  }
  flush(); postMessage({ k, t });
};
self.mlMute = v => { muted = v; };
self.mlReady = h => { handle = h; };
self.mlBoot = () => {
  const B = self.__BRYTHON__;
  if (B.debug === undefined) B.debug = 0;
  B.runPythonSource(RUNTIME, 'molecule_lab_runtime');
  postMessage({ k: 'ready' });
};
onmessage = e => {
  const m = e.data; muted = false; chars = 0; let ok = false;
  try { ok = handle(m.kind, m.a ?? '', m.b ?? '', m.c ?? '') === true; }
  catch (x) { postMessage({ k: 'error', t: JSON.stringify({ kind: 'Error', msg: String(x && x.args ? x.args : x), line: null, hint: '' }) }); }
  flush(); postMessage({ k: 'done', ok });
};
