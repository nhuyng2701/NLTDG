// Lưu tài liệu cá nhân: bản Windows → API của launcher (thư mục Documents\NLTDG\TaiLieu); bản web → IndexedDB trên máy
(function () {
  let desktop = null;
  async function isDesktop() {
    if (desktop !== null) return desktop;
    try {
      if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return (desktop = false);
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 1500);
      const r = await fetch('/api/ping', { signal: ctl.signal, cache: 'no-store' }); clearTimeout(t);
      desktop = r.ok && (await r.json()).app === 'NLTDG';
    } catch (e) { desktop = false; }
    return desktop;
  }

  // ---------- IndexedDB ----------
  let dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      const rq = indexedDB.open('nltdg', 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore('files', { keyPath: 'id' });
      rq.onsuccess = () => res(rq.result); rq.onerror = () => rej(rq.error);
    });
    return dbp;
  }
  const tx = async (mode, fn) => { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('files', mode); const s = t.objectStore('files'); const r = fn(s); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); }); };

  const api = {
    isDesktop,
    async list() {
      if (await isDesktop()) {
        const r = await fetch('/api/files', { cache: 'no-store' }); const arr = await r.json();
        return arr.map(f => ({ id: f.name, name: f.name, size: f.size, type: guessType(f.name), date: f.modified, url: '/api/files/' + encodeURIComponent(f.name) }));
      }
      const all = await tx('readonly', s => s.getAll());
      return (all || []).map(f => ({ id: f.id, name: f.name, size: f.size, type: f.type, date: f.date })).sort((a, b) => b.date - a.date);
    },
    async add(file) {
      if (await isDesktop()) {
        const r = await fetch('/api/files/' + encodeURIComponent(file.name), { method: 'PUT', body: file });
        if (!r.ok) throw new Error('Không lưu được tệp (' + r.status + ')');
        return;
      }
      const buf = await file.arrayBuffer();
      const rec = { id: Date.now() + '-' + Math.random().toString(36).slice(2, 8), name: file.name, size: file.size, type: file.type || guessType(file.name), date: Date.now(), data: new Blob([buf], { type: file.type || guessType(file.name) }) };
      await tx('readwrite', s => s.put(rec));
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    },
    async blob(item) {
      if (item.url) { const r = await fetch(item.url); return await r.blob(); }
      const rec = await tx('readonly', s => s.get(item.id)); return rec.data;
    },
    async remove(item) {
      if (await isDesktop()) { await fetch('/api/files/' + encodeURIComponent(item.name), { method: 'DELETE' }); return; }
      await tx('readwrite', s => s.delete(item.id));
    },
    async openFolder() { if (await isDesktop()) await fetch('/api/open-folder', { method: 'POST' }); }
  };
  function guessType(n) {
    n = n.toLowerCase();
    if (n.endsWith('.pdf')) return 'application/pdf';
    if (/\.(jpe?g)$/.test(n)) return 'image/jpeg';
    if (n.endsWith('.png')) return 'image/png';
    if (n.endsWith('.webp')) return 'image/webp';
    if (n.endsWith('.heic') || n.endsWith('.heif')) return 'image/heic';
    if (n.endsWith('.txt')) return 'text/plain';
    return 'application/octet-stream';
  }
  window.Files = api;

  // ---------- Tiến độ học ----------
  const KEY = 'nltdg.progress';
  window.Progress = {
    get() { try { return JSON.parse(localStorage.getItem(KEY)) || { q: {}, history: [] }; } catch (e) { return { q: {}, history: [] }; } },
    save(p) { localStorage.setItem(KEY, JSON.stringify(p)); },
    mark(id, ok) { const p = this.get(); const r = p.q[id] || { r: 0, w: 0 }; ok ? r.r++ : r.w++; r.last = ok ? 1 : 0; p.q[id] = r; this.save(p); },
    addHistory(h) { const p = this.get(); p.history.unshift(h); p.history = p.history.slice(0, 50); this.save(p); },
    reset() { localStorage.removeItem(KEY); }
  };
})();
