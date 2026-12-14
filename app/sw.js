// Service worker: lưu toàn bộ ứng dụng và tài liệu để dùng offline. Đổi VERSION khi phát hành bản mới.
const VERSION = '1.1.3';
const CACHE = 'nltdg-' + VERSION;
const CORE = [
  './', 'index.html', 'manifest.json', 'css/app.css',
  'js/md.js', 'js/store.js', 'js/ai.js', 'js/pdfview.js', 'js/app.js',
  'data/theory-ch1.js', 'data/theory-ch2.js', 'data/theory-ch3.js', 'data/theory-ch4.js', 'data/theory-ch5.js', 'data/theory-ch6.js', 'data/theory-ch7.js', 'data/theory-ch8.js',
  'data/questions-dethi.js', 'data/questions-lythuyet.js', 'data/questions-tinhtoan.js', 'data/questions-baitapmoi.js', 'data/legends-baitap.js', 'data/de-cuong.js', 'css/de-cuong.css', 'de-cuong-in.html',
  'vendor/katex/katex.min.js', 'vendor/katex/katex.min.css', 'vendor/katex/auto-render.min.js',
  'vendor/pdfjs/pdf.min.js', 'vendor/pdfjs/pdf.worker.min.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
];
const DOCS = [
  'docs/Bai 1-Tong quan TDG.pdf', 'docs/Bai 2 - Co so gia tri.pdf', 'docs/Bai 3 - Pham vi cong viec.pdf',
  'docs/Bai 4 - Thu thap va phan tich thong tin.pdf', 'docs/Bai 5 - CTC tu thi truong.pdf', 'docs/Bai 6 - CTC tu chi phi.pdf',
  'docs/Bai 7 - CTC tu thu nhap.pdf', 'docs/Tieu chuan IVS 2025.pdf', 'docs/Bai tap CTC tu chi phi.txt', 'docs/De cuong on tap NLTDG.pdf', 'docs/Ghi chu bai giang.pdf',
  'docs/Bai tap PP so sanh.pdf', 'docs/Bai tap Cach tiep can chi phi.pdf', 'docs/Bai tap Tiep can thi truong - chi phi - thu nhap.pdf',
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    // Tài liệu lớn: tải từng tệp, lỗi một tệp không làm hỏng việc cài đặt
    await Promise.all(DOCS.map(u => c.add(u).catch(() => {})));
  })());
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('nltdg-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const r = await fetch(e.request);
      if (r.ok && r.type === 'basic') c.put(e.request, r.clone());
      return r;
    } catch (err) {
      if (e.request.mode === 'navigate') { const idx = await c.match('index.html'); if (idx) return idx; }
      throw err;
    }
  })());
});
