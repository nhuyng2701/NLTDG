// Trình đọc PDF / ảnh / văn bản tích hợp (pdf.js, hoạt động offline)
(function () {
  let lib = null;
  function loadLib() {
    if (lib) return lib;
    lib = new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = 'vendor/pdfjs/pdf.min.js';
      s.onload = () => { pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdfjs/pdf.worker.min.js'; res(pdfjsLib); };
      s.onerror = () => rej(new Error('Không tải được pdf.js')); document.head.appendChild(s);
    });
    return lib;
  }

  function shell(title) {
    const v = document.createElement('div'); v.className = 'viewer'; v.setAttribute('role', 'dialog');
    v.innerHTML = `<div class="vbar"><button data-a="close" aria-label="Đóng">✕ Đóng</button><b></b>
      <span class="pg" style="font-size:13px;opacity:.85"></span>
      <button data-a="out" aria-label="Thu nhỏ">−</button><button data-a="in" aria-label="Phóng to">+</button>
      <button data-a="rot" aria-label="Xoay">⟳</button><a data-a="dl" class="hidden" style="color:#fff;font-size:14px">Tải về</a></div><div class="pages"></div>`;
    v.querySelector('b').textContent = title;
    document.body.appendChild(v); document.body.style.overflow = 'hidden';
    const close = () => { v.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); v._cleanup && v._cleanup(); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    v.querySelector('[data-a=close]').onclick = close;
    return v;
  }

  async function openPdf(src, title) {
    const v = shell(title); const pages = v.querySelector('.pages');
    pages.innerHTML = '<p style="color:#fff;text-align:center">Đang mở tài liệu…</p>';
    let scale = 1, rot = 0, doc;
    try {
      const pdfjs = await loadLib();
      const opts = typeof src === 'string' ? { url: src } : { data: src };
      doc = await pdfjs.getDocument(Object.assign(opts, { cMapUrl: 'vendor/pdfjs/cmaps/', cMapPacked: true, standardFontDataUrl: 'vendor/pdfjs/standard_fonts/' })).promise;
    } catch (e) { pages.innerHTML = '<p style="color:#fff;text-align:center">Không mở được tệp: ' + MD.esc(String(e.message || e)) + '</p>'; return; }
    const pg = v.querySelector('.pg');
    const rendered = new Map();
    let io;
    async function layout() {
      pages.innerHTML = ''; rendered.clear(); io && io.disconnect();
      const first = await doc.getPage(1);
      const vp0 = first.getViewport({ scale: 1, rotation: (first.rotate + rot) % 360 });
      const avail = Math.min(pages.clientWidth - 40, 1000) * scale;
      io = new IntersectionObserver(ents => ents.forEach(en => { if (en.isIntersecting) draw(+en.target.dataset.n, en.target); }), { root: pages, rootMargin: '600px 0px' });
      for (let n = 1; n <= doc.numPages; n++) {
        const d = document.createElement('div'); d.className = 'page'; d.dataset.n = n;
        d.style.width = avail + 'px'; d.style.aspectRatio = vp0.width + ' / ' + vp0.height;
        pages.appendChild(d); io.observe(d);
      }
      pg.textContent = doc.numPages + ' trang';
    }
    async function draw(n, el) {
      if (rendered.has(n)) return; rendered.set(n, true);
      const page = await doc.getPage(n);
      const w = el.clientWidth; const base = page.getViewport({ scale: 1, rotation: (page.rotate + rot) % 360 });
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const vp = page.getViewport({ scale: (w / base.width) * dpr, rotation: (page.rotate + rot) % 360 });
      const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
      el.style.aspectRatio = vp.width + ' / ' + vp.height;
      await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      el.innerHTML = ''; el.appendChild(c);
    }
    pages.addEventListener('scroll', () => {
      const kids = pages.children; const top = pages.scrollTop + pages.clientHeight / 3;
      for (const k of kids) if (k.offsetTop + k.offsetHeight > top) { pg.textContent = 'Trang ' + k.dataset.n + '/' + doc.numPages; break; }
    }, { passive: true });
    v.querySelector('[data-a=in]').onclick = () => { scale = Math.min(scale + 0.25, 3); layout(); };
    v.querySelector('[data-a=out]').onclick = () => { scale = Math.max(scale - 0.25, 0.5); layout(); };
    v.querySelector('[data-a=rot]').onclick = () => { rot = (rot + 90) % 360; layout(); };
    let rt; const onResize = () => { clearTimeout(rt); rt = setTimeout(layout, 250); };
    window.addEventListener('resize', onResize); v._cleanup = () => { window.removeEventListener('resize', onResize); io && io.disconnect(); doc && doc.destroy(); };
    await layout();
  }

  function openImage(url, title) {
    const v = shell(title); const pages = v.querySelector('.pages'); let scale = 1, rot = 0;
    const d = document.createElement('div'); d.className = 'page'; const img = new Image(); img.src = url; img.alt = title; d.appendChild(img); pages.appendChild(d);
    const apply = () => { d.style.width = Math.min(pages.clientWidth - 40, 1000) * scale + 'px'; img.style.transform = 'rotate(' + rot + 'deg)'; };
    v.querySelector('[data-a=in]').onclick = () => { scale = Math.min(scale + 0.25, 4); apply(); };
    v.querySelector('[data-a=out]').onclick = () => { scale = Math.max(scale - 0.25, 0.3); apply(); };
    v.querySelector('[data-a=rot]').onclick = () => { rot = (rot + 90) % 360; apply(); };
    apply();
  }

  async function openText(text, title) {
    const v = shell(title); v.querySelector('[data-a=in]').remove(); v.querySelector('[data-a=out]').remove(); v.querySelector('[data-a=rot]').remove();
    const p = document.createElement('div'); p.className = 'txt'; p.textContent = text; v.querySelector('.pages').appendChild(p);
  }

  // Mở theo URL hoặc Blob
  async function open(src, title, type) {
    type = type || (typeof src === 'string' ? (src.toLowerCase().endsWith('.pdf') ? 'application/pdf' : src.toLowerCase().endsWith('.txt') ? 'text/plain' : 'image/') : src.type);
    if (/pdf/.test(type)) {
      if (src instanceof Blob) return openPdf(new Uint8Array(await src.arrayBuffer()), title);
      return openPdf(src, title);
    }
    if (/^text\//.test(type)) { const t = src instanceof Blob ? await src.text() : await (await fetch(src)).text(); return openText(t, title); }
    if (/^image\//.test(type)) return openImage(src instanceof Blob ? URL.createObjectURL(src) : src, title);
    // loại khác: tải xuống
    const a = document.createElement('a'); a.href = src instanceof Blob ? URL.createObjectURL(src) : src; a.download = title; a.click();
  }
  window.Viewer = { open };
})();
