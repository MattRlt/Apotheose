
(() => {
  if (window.claude && window.claude.use) return;
  const faute = (code, e) => Object.assign(new Error((e && e.message) || code), { code });
  let base = null;
  const ouvre = () => base || (base = new Promise((ok, non) => {
    const r = indexedDB.open('apotheose', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('docs', { keyPath: 'path' }).createIndex('coll', 'coll');
    r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); base = null; }; r.result.onclose = () => { base = null; }; ok(r.result); };
    r.onerror = () => { base = null; non(faute('unavailable', r.error)); };
  }));
  const geste = (mode, f) => ouvre().then(b => new Promise((ok, non) => {
    const t = mode === 'readwrite' ? b.transaction('docs', mode, { durability: 'strict' }) : b.transaction('docs', mode);
    let q, v;
    t.oncomplete = () => ok(v);
    t.onabort = () => non(faute(t.error && t.error.name === 'QuotaExceededError' ? 'quota_exceeded' : 'unavailable', t.error));
    try { q = f(t.objectStore('docs')); } catch (e) { t.abort(); return; }
    if (q) q.onsuccess = () => { v = q.result; };
  }));
  const copie = x => JSON.parse(JSON.stringify(x)), coll = p => p.split('/')[0], vue = d => ({ id: d.path.slice(d.coll.length + 1), exists: true, data: () => copie(d.data) });
  const fiche = (path, x) => ({ path, coll: coll(path), data: copie(x), t: Date.now() });
  const oreilles = new Map(), canal = 'BroadcastChannel' in window ? new BroadcastChannel('apotheose') : null;
  const lis = c => geste('readonly', s => s.index('coll').getAll(c)).then(l => ({ docs: l.map(vue), metadata: { fromCache: false } }));
  const crie = c => { for (const o of oreilles.get(c) || []) lis(c).then(o.cb, o.err); };
  if (canal) canal.onmessage = e => crie(e.data);
  const dis = c => { crie(c); if (canal) canal.postMessage(c); };
  const change = (l, fichier) => { if (window.apoChange) window.apoChange(l, fichier); };
  const db = {
    collection: c => ({
      get: () => lis(c),
      onSnapshot: (cb, err) => { const o = { cb, err: err || (() => {}) }; if (!oreilles.has(c)) oreilles.set(c, new Set()); oreilles.get(c).add(o); lis(c).then(cb, o.err); return () => oreilles.get(c).delete(o); }
    }),
    doc: path => ({
      id: path.split('/').pop(), path,
      get: () => geste('readonly', s => s.get(path)).then(d => d ? vue(d) : { id: path.split('/').pop(), exists: false, data: () => undefined }),
      set: x => geste('readwrite', s => s.put(fiche(path, x))).then(() => { change([[path]]); dis(coll(path)); }),
      delete: () => geste('readwrite', s => s.delete(path)).then(() => { change([[path, true]]); dis(coll(path)); })
    }),
    lot: (liste, muet) => geste('readwrite', s => { for (const [p, x] of liste) { if (x === null) s.delete(p); else s.put(fiche(p, x)); } }).then(() => { if (!muet) change(liste.map(([p, x]) => [p, x === null]), true); new Set(liste.map(x => coll(x[0]))).forEach(dis); })
  };
  const downloads = {
    save: ({ filename, data }) => new Promise((ok, non) => {
      const type = /csv$/.test(filename) ? 'text/csv' : 'application/json';
      if (window.Pont) { window.apoFichier = r => r === 'ok' ? ok() : non(faute(r === 'annule' ? 'declined' : 'unavailable')); window.Pont.enregistre(filename, type, data); return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); ok();
    })
  };
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  window.claude = { use: n => Promise.resolve(n === 'db' ? db : n === 'downloads' ? downloads : null) };
})();
