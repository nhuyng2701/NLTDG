// Ứng dụng ôn tập Nguyên lý Thẩm định giá – điều hướng và các màn hình
(function () {
  const APP_VERSION = '1.1.3';
  const $ = (s, el = document) => el.querySelector(s);
  const esc = MD.esc;
  const view = $('#view');
  const CH = THEORY.slice().sort((a, b) => a.no - b.no);
  const chName = id => { const c = CH.find(x => x.id === id); return c ? 'Chương ' + c.no + ' – ' + c.title : id; };
  const chShort = id => { const c = CH.find(x => x.id === id); return c ? 'C' + c.no : id; };
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = (x, d = 2) => Number(x).toLocaleString('vi-VN', { maximumFractionDigits: d });

  // ---------- Điều hướng ----------
  // Icon nét (SVG) thay cho emoji
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICON = {
    home: svg('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h5v-6h4v6h5V9.5"/>'),
    book: svg('<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5"/><path d="M8 7h8M8 11h6"/>'),
    check: svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7.5 12 3 3 6-6"/>'),
    calc: svg('<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>'),
    folder: svg('<path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H10l2 2.5h6.5A2.5 2.5 0 0 1 21 9v8.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>'),
    gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>'),
    outline: svg('<path d="M14 2.5H6.5A2.5 2.5 0 0 0 4 5v14a2.5 2.5 0 0 0 2.5 2.5h11A2.5 2.5 0 0 0 20 19V8.5z"/><path d="M14 2.5v6h6M8 13h8M8 17h5"/>'),
    theme: svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
  };
  const ROUTES = [
    { path: '', ico: ICON.home, label: 'Trang chủ', short: 'Trang chủ', render: home },
    { path: 'ly-thuyet', ico: ICON.book, label: 'Lý thuyết', short: 'Lý thuyết', render: theory },
    { path: 'trac-nghiem', ico: ICON.check, label: 'Trắc nghiệm', short: 'Trắc nghiệm', render: quiz },
    { path: 'bai-tap', ico: ICON.calc, label: 'Bài tập tính toán', short: 'Bài tập', render: exercises },
    { path: 'de-cuong', ico: ICON.outline, label: 'Đề cương', short: 'Đề cương', render: outline },
    { path: 'tai-lieu', ico: ICON.folder, label: 'Tài liệu & slide', short: 'Tài liệu', render: docs },
    { path: 'cai-dat', ico: ICON.gear, label: 'Cài đặt', short: 'Cài đặt', render: settings },
    { path: 'gioi-thieu', ico: ICON.info, label: 'Giới thiệu', short: 'Giới thiệu', render: about, hideTab: true },
  ];
  $('#nav').innerHTML = ROUTES.map(r => `<a href="#/${r.path}" data-p="${r.path}"><span class="ico">${r.ico}</span>${r.label}</a>`).join('') +
    `<a href="#" id="themeBtn"><span class="ico">${ICON.theme}</span>Giao diện sáng/tối</a>`;
  $('#themeBtn2').innerHTML = '<span class="ico">' + ICON.theme + '</span>';
  $('#tabbar').innerHTML = ROUTES.filter(r => !r.hideTab).map(r => `<a href="#/${r.path}" data-p="${r.path}"><span class="ico">${r.ico}</span>${r.short}</a>`).join('');
  $('#verLbl').textContent = 'v' + APP_VERSION;

  function toggleTheme(e) { e && e.preventDefault(); const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; localStorage.setItem('theme', t); }
  $('#themeBtn').onclick = toggleTheme; $('#themeBtn2').onclick = toggleTheme;

  function route() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const [p, ...rest] = h.split('/');
    const r = ROUTES.find(x => x.path === p) || ROUTES[0];
    document.querySelectorAll('[data-p]').forEach(a => a.classList.toggle('active', a.dataset.p === r.path));
    $('#topTitle').textContent = r.path ? r.label : 'Nguyên lý thẩm định giá';
    document.title = (r.path ? r.label + ' – ' : '') + 'Nguyên lý Thẩm định giá';
    view.innerHTML = '';
    r.render(rest.join('/'));
    if (!rest.length || r.path !== 'ly-thuyet') window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  // ---------- Trang chủ ----------
  function home() {
    const p = Progress.get(); const ids = Object.keys(p.q); const right = ids.filter(i => p.q[i].last === 1).length;
    const mcq = QB.filter(q => q.type === 'mcq').length, cases = QB.filter(q => q.type === 'case').length;
    view.innerHTML = `
      <div class="card" style="background:linear-gradient(135deg,var(--navy-800),var(--navy-600));color:#fff;border:0">
        <h2 style="margin:0 0 6px">Nguyên lý Thẩm định giá</h2>
        <p style="margin:0 0 12px;opacity:.9">Lý thuyết theo chương, ${mcq} câu trắc nghiệm, ${cases} bài tình huống và ${GEN.length} dạng bài tính toán sinh số liệu ngẫu nhiên. Có slide bài giảng và IVS 2025 đọc offline.</p>
        <div class="row"><a class="btn" style="background:#fff;color:var(--navy-800);border-color:#fff" href="#/trac-nghiem">Làm trắc nghiệm</a>
        <a class="btn ghost" style="color:#fff;border-color:rgba(255,255,255,.6)" href="#/bai-tap">Luyện bài tập</a></div>
      </div>
      <div class="card"><div class="row" style="justify-content:space-between"><div><b>Tiến độ của bạn</b><div class="muted">Đã làm ${ids.length} câu · đúng ở lần gần nhất ${right} câu${ids.length ? ' (' + Math.round(right / ids.length * 100) + '%)' : ''}</div></div>
      ${ids.length - right > 0 ? `<a class="btn small ghost" href="#/trac-nghiem/sai">Ôn ${ids.length - right} câu làm sai</a>` : ''}</div>
      <div class="progress" style="margin-top:10px"><div style="width:${Math.round(ids.length / (mcq || 1) * 100)}%"></div></div></div>
      <h3>Các chương</h3>
      <div class="grid">${CH.map(c => `<a class="tile" href="#/ly-thuyet/${c.id}"><div class="num">Chương ${c.no}</div><h3>${esc(c.title)}</h3><p>${c.sections.length} mục · ${QB.filter(q => q.ch === c.id).length} câu hỏi</p></a>`).join('')}</div>`;
  }

  // ---------- Lý thuyết ----------
  function theory(arg) {
    const cid = arg.split('/')[0];
    const c = CH.find(x => x.id === cid);
    if (!c) {
      view.innerHTML = `<h2>Lý thuyết</h2><div class="card search"><input type="text" id="tq" placeholder="Tìm trong toàn bộ lý thuyết (ví dụ: giá trị đầu tư, 15%, hao mòn)…" aria-label="Tìm kiếm lý thuyết"></div><div id="tres"></div>
        <div class="grid" id="tgrid">${CH.map(c => `<a class="tile" href="#/ly-thuyet/${c.id}"><div class="num">Chương ${c.no}</div><h3>${esc(c.title)}</h3><p>${c.sections.map(s => esc(s.h)).slice(0, 4).join(' · ')}…</p></a>`).join('')}</div>`;
      const inp = $('#tq'); let t;
      inp.oninput = () => { clearTimeout(t); t = setTimeout(() => search(inp.value.trim()), 200); };
      return;
    }
    view.innerHTML = `<div class="theory"><nav class="toc card" aria-label="Mục lục"><details id="tocD"><summary>Mục lục</summary>
      ${CH.map(x => `<a class="chapter" href="#/ly-thuyet/${x.id}">${x.no}. ${esc(x.title)}</a>${x.id === c.id ? x.sections.map((s, i) => `<a href="#/ly-thuyet/${x.id}/${i}" data-sec="${i}">${esc(s.h)}</a>`).join('') : ''}`).join('')}
      </details></nav><article class="prose card" id="art">
      <div class="row" style="justify-content:space-between"><span class="pill">Chương ${c.no}</span>
      <div class="row">${c.pdf ? `<button class="btn small ghost" id="slideBtn">${c.id === 'ch8' ? 'Xem IVS 2025' : 'Xem slide'}</button>` : ''}<a class="btn small" href="#/trac-nghiem/${c.id}">Luyện câu hỏi chương này</a></div></div>
      <h2>${esc(c.title)}</h2>
      ${c.sections.map((s, i) => `<section id="s${i}"><h3>${esc(s.h)}</h3>${s.html}</section>`).join('')}
      <div class="row" style="justify-content:space-between;margin-top:24px">
        ${c.no > 1 ? `<a class="btn ghost" href="#/ly-thuyet/${CH[c.no - 2].id}">← Chương ${c.no - 1}</a>` : '<span></span>'}
        ${c.no < CH.length ? `<a class="btn ghost" href="#/ly-thuyet/${CH[c.no].id}">Chương ${c.no + 1} →</a>` : ''}</div>
      </article></div>`;
    $('#tocD').open = innerWidth > 1100;
    MD.typeset($('#art'));
    if ($('#slideBtn')) $('#slideBtn').onclick = () => Viewer.open(c.pdf, c.id === 'ch8' ? 'Tiêu chuẩn IVS 2025' : 'Slide – Bài ' + c.no + ': ' + c.title);
    const parts = arg.split('/');
    if (parts[1] !== undefined) { const el = $('#s' + parts[1]); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 30); }
  }
  // Khi bấm mục lục cùng chương: chỉ cuộn, không vẽ lại
  window.addEventListener('click', e => {
    const a = e.target.closest('a[data-sec]'); if (!a) return;
    const el = $('#s' + a.dataset.sec); if (el) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });

  function plain(html) { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/\s+/g, ' '); }
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  let INDEX = null;
  function search(q) {
    const res = $('#tres'), grid = $('#tgrid');
    if (!q) { res.innerHTML = ''; grid.classList.remove('hidden'); return; }
    if (!INDEX) INDEX = CH.flatMap(c => c.sections.map((s, i) => { const t = plain(s.html); return { c, i, h: s.h, t, n: norm(s.h + ' ' + t) }; }));
    const nq = norm(q); const hits = INDEX.filter(x => x.n.includes(nq)).slice(0, 40);
    grid.classList.add('hidden');
    res.innerHTML = `<p class="muted">${hits.length ? hits.length + ' kết quả' : 'Không tìm thấy.'}</p>` + hits.map(x => {
      const nt = norm(x.t); const k = nt.indexOf(nq); const st = Math.max(0, k - 80);
      let snip = k >= 0 ? (st ? '…' : '') + x.t.slice(st, k + nq.length + 120) + '…' : x.t.slice(0, 160) + '…';
      snip = esc(snip).replace(/\$\$?[^$]*\$?\$/g, '[công thức]');
      return `<a class="tile" style="margin-bottom:10px" href="#/ly-thuyet/${x.c.id}/${x.i}"><div class="num">Chương ${x.c.no}</div><h3>${esc(x.h)}</h3><p>${snip}</p></a>`;
    }).join('');
  }

  // ---------- Trắc nghiệm ----------
  const SOURCES = [
    { id: 'dtcm', label: 'Đề thi chuẩn mực', test: q => q.id.startsWith('dtcm') },
    { id: 'dtt', label: 'Đề thi thử', test: q => q.id.startsWith('dtt') },
    { id: 'lt', label: 'Câu hỏi biên soạn', test: q => q.id.includes('-lt-') },
  ];
  let qstate = null;
  function quiz(arg) {
    const st = JSON.parse(localStorage.getItem('nltdg.quizopt') || '{}');
    let chs = new Set(st.chs || CH.map(c => c.id)), srcs = new Set(st.srcs || SOURCES.map(s => s.id));
    let count = st.count || 20, mode = st.mode || 'exam';
    if (arg && arg !== 'sai' && CH.find(c => c.id === arg)) chs = new Set([arg]);
    const wrongOnly = arg === 'sai';
    view.innerHTML = `<h2>Trắc nghiệm</h2><div class="card">
      <div class="field"><label>Chương</label><div class="chips" id="cChips">${CH.map(c => `<button class="chip" data-v="${c.id}" title="${esc(c.title)}">C${c.no}. ${esc(c.title)}</button>`).join('')}</div></div>
      <div class="field"><label>Nguồn câu hỏi</label><div class="chips" id="sChips">${SOURCES.map(s => `<button class="chip" data-v="${s.id}">${s.label}</button>`).join('')}</div></div>
      <div class="row"><div class="field" style="width:160px"><label for="qCount">Số câu</label><select id="qCount">${[10, 20, 30, 40, 60, 100, 9999].map(n => `<option value="${n}">${n === 9999 ? 'Tất cả' : n}</option>`).join('')}</select></div>
      <div class="field" style="flex:1;min-width:220px"><label for="qMode">Cách chấm</label><select id="qMode"><option value="exam">Làm hết rồi nộp bài (như thi)</option><option value="instant">Chấm ngay từng câu</option></select></div></div>
      <label class="row" style="margin-bottom:12px"><input type="checkbox" id="qWrong" ${wrongOnly ? 'checked' : ''}> Chỉ các câu đã làm sai</label>
      <div class="row"><button class="btn" id="qStart">Bắt đầu</button><span class="muted" id="qAvail"></span></div></div><div id="qArea"></div>`;
    const sync = () => {
      document.querySelectorAll('#cChips .chip').forEach(b => b.classList.toggle('on', chs.has(b.dataset.v)));
      document.querySelectorAll('#sChips .chip').forEach(b => b.classList.toggle('on', srcs.has(b.dataset.v)));
      $('#qAvail').textContent = pool().length + ' câu phù hợp';
    };
    const pool = () => { const p = Progress.get(); return QB.filter(q => q.type === 'mcq' && chs.has(q.ch) && SOURCES.some(s => srcs.has(s.id) && s.test(q)) && (!$('#qWrong').checked || (p.q[q.id] && p.q[q.id].last === 0))); };
    $('#cChips').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; chs.has(b.dataset.v) ? chs.delete(b.dataset.v) : chs.add(b.dataset.v); sync(); };
    $('#sChips').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; srcs.has(b.dataset.v) ? srcs.delete(b.dataset.v) : srcs.add(b.dataset.v); sync(); };
    $('#qWrong').onchange = sync;
    $('#qCount').value = count; $('#qMode').value = mode;
    $('#qStart').onclick = () => {
      count = +$('#qCount').value; mode = $('#qMode').value;
      localStorage.setItem('nltdg.quizopt', JSON.stringify({ chs: [...chs], srcs: [...srcs], count, mode }));
      const qs = shuffle(pool()).slice(0, count);
      if (!qs.length) { toast('Không có câu hỏi phù hợp với bộ lọc.'); return; }
      runQuiz(qs, mode);
    };
    sync();
    if (arg) setTimeout(() => $('#qStart').click(), 0);
  }

  function runQuiz(qs, mode) {
    // Xáo phương án nhưng giữ đáp án đúng
    const items = qs.map(q => { const order = shuffle(q.opts.map((_, i) => i)); return { q, order, pick: null, done: false }; });
    qstate = { items, mode, submitted: false };
    const area = $('#qArea');
    area.innerHTML = items.map((it, k) => qHtml(it, k)).join('') +
      (mode === 'exam' ? `<div class="sticky-bar"><span id="qProg">Đã trả lời 0/${items.length}</span><button class="btn" id="qSubmit">Nộp bài</button></div>` : `<div class="sticky-bar"><span id="qProg">0/${items.length}</span><button class="btn ghost" id="qAgain">Làm đề khác</button></div>`);
    MD.typeset(area);
    area.scrollIntoView({ behavior: 'smooth' });
    area.onchange = e => {
      const inp = e.target; if (inp.type !== 'radio') return;
      const k = +inp.name.slice(1); const it = items[k]; if (it.done) return;
      it.pick = +inp.value;
      if (mode === 'instant') { gradeOne(k); }
      const n = items.filter(i => i.pick !== null).length;
      $('#qProg').textContent = mode === 'exam' ? `Đã trả lời ${n}/${items.length}` : `Đúng ${items.filter(i => i.done && i.pick === i.q.ans).length}/${n} câu đã làm`;
    };
    area.onclick = e => {
      const b = e.target.closest('[data-ask]'); if (b) { const it = items[+b.dataset.ask]; askAboutMcq(it); return; }
      if (e.target.id === 'qSubmit') {
        const left = items.filter(i => i.pick === null).length;
        if (left && !confirm(`Còn ${left} câu chưa trả lời. Vẫn nộp bài?`)) return;
        items.forEach((_, k) => gradeOne(k));
        const ok = items.filter(i => i.pick === i.q.ans).length;
        const score = Math.round(ok / items.length * 100) / 10;
        Progress.addHistory({ t: Date.now(), n: items.length, ok });
        e.target.closest('.sticky-bar').outerHTML = '';
        area.insertAdjacentHTML('afterbegin', `<div class="card" id="qResult"><div class="row" style="justify-content:space-between"><div><div class="muted">Kết quả</div><div class="score">${fmt(score, 1)}/10</div><div>Đúng ${ok}/${items.length} câu</div></div>
          <div class="row"><button class="btn ghost" id="qOnlyWrong">Chỉ xem câu sai</button><button class="btn" id="qAgain">Làm đề khác</button></div></div></div>`);
        $('#qResult').scrollIntoView({ behavior: 'smooth' });
      }
      if (e.target.id === 'qOnlyWrong') { area.querySelectorAll('.q').forEach(el => { const it = items[+el.dataset.k]; if (it.pick === it.q.ans) el.classList.toggle('hidden'); }); }
      if (e.target.id === 'qAgain') { $('#qStart').scrollIntoView({ behavior: 'smooth' }); area.innerHTML = ''; }
    };
  }
  function qHtml(it, k) {
    const q = it.q;
    return `<div class="q" data-k="${k}"><div class="qhead"><span>Câu ${k + 1} · ${chShort(q.ch)}</span><span>${esc(q.src || '')}</span></div>
      <div class="qtext">${esc(q.q)}</div>
      ${it.order.map((oi, j) => `<label class="opt" data-oi="${oi}"><input type="radio" name="q${k}" value="${oi}"><span><b>${LETTERS[j]}.</b> ${esc(q.opts[oi])}</span></label>`).join('')}
      <div class="exp hidden"></div></div>`;
  }
  function gradeOne(k) {
    const it = qstate.items[k]; if (it.done) return; it.done = true;
    const el = view.querySelector(`.q[data-k="${k}"]`); const q = it.q; const ok = it.pick === q.ans;
    if (it.pick !== null) Progress.mark(q.id, ok);
    el.querySelectorAll('.opt').forEach(o => { o.classList.add('locked'); o.querySelector('input').disabled = true; const oi = +o.dataset.oi; if (oi === q.ans) o.classList.add('correct'); else if (oi === it.pick) o.classList.add('wrong'); });
    const right = LETTERS[it.order.indexOf(q.ans)];
    // Giải thích gốc ghi theo thứ tự A–D ban đầu → đổi về nhãn sau khi xáo
    const expText = String(q.exp || '').replace(/^Đáp án đúng: [A-F]\.\s*/, '');
    const ex = el.querySelector('.exp'); ex.classList.remove('hidden');
    ex.innerHTML = `<div class="verdict ${ok ? 'ok' : 'bad'}">${it.pick === null ? 'Chưa trả lời' : ok ? '✓ Chính xác' : '✗ Chưa đúng'} – Đáp án: ${right}. ${esc(q.opts[q.ans])}</div>
      <div style="margin-top:6px">${esc(expText)}</div><div class="row" style="margin-top:8px"><button class="btn small ghost" data-ask="${k}">Hỏi AI về câu này</button></div>`;
    MD.typeset(ex);
  }
  function askAboutMcq(it) {
    const q = it.q; const L = j => LETTERS[j];
    const opts = it.order.map((oi, j) => `${L(j)}. ${q.opts[oi]}`).join('\n');
    const pick = it.pick === null ? 'chưa chọn' : L(it.order.indexOf(it.pick));
    const msg = `Câu hỏi trắc nghiệm (${chName(q.ch)}):\n${q.q}\n${opts}\n\nĐáp án đúng: ${L(it.order.indexOf(q.ans))}. Tôi chọn: ${pick}.\nGiải thích trong ứng dụng: ${String(q.exp || '').replace(/^Đáp án đúng: [A-F]\.\s*/, '')}\n\nHãy giải thích vì sao đáp án đúng là như vậy, vì sao các phương án khác sai, và nêu căn cứ chuẩn mực liên quan.`;
    Chat.open(msg, 'Hỏi AI – Câu trắc nghiệm');
  }

  // ---------- Bài tập tính toán ----------
  function parseNum(s) {
    s = String(s || '').trim().replace(/\s|%|tr\.?đ|tr|đồng|m²|\/m2/gi, '');
    if (!s) return [];
    const c = [];
    if (s.includes(',') && s.includes('.')) {
      c.push(s.lastIndexOf(',') > s.lastIndexOf('.') ? +s.replace(/\./g, '').replace(',', '.') : +s.replace(/,/g, ''));
    } else if (s.includes(',')) { c.push(+s.replace(',', '.')); if (/^\d{1,3}(,\d{3})+$/.test(s)) c.push(+s.replace(/,/g, '')); }
    else if (s.includes('.')) { c.push(+s); if (/^\d{1,3}(\.\d{3})+$/.test(s)) c.push(+s.replace(/\./g, '')); }
    else c.push(+s);
    return c.filter(x => isFinite(x));
  }
  const close = (cands, ans, tol) => cands.some(v => Math.abs(v - ans) <= Math.max(Math.abs(ans) * tol, 0.005));

  function exercises(arg) {
    const cases = QB.filter(q => q.type === 'case');
    const groups = CH.filter(c => cases.some(q => q.ch === c.id) || GEN.some(g => g.ch === c.id));
    view.innerHTML = `<h2>Bài tập tính toán</h2>
      <div class="card"><p style="margin-top:0">Nhập kết quả (dùng dấu phẩy hoặc chấm thập phân đều được, ví dụ <code>2.388,4</code> hoặc <code>2388.4</code>). Bấm <b>Nộp bài</b> để chấm ngay, xem lời giải; có thể viết lời giải của bạn để AI chấm như bài tự luận.</p>
      <div class="chips" id="exTabs"><button class="chip on" data-t="case">Bài tình huống (${cases.length})</button><button class="chip" data-t="gen">Dạng bài sinh số liệu ngẫu nhiên (${GEN.length})</button></div></div>
      <div id="exList"></div>`;
    const list = $('#exList');
    const show = t => {
      document.querySelectorAll('#exTabs .chip').forEach(b => b.classList.toggle('on', b.dataset.t === t));
      list.innerHTML = '';
      if (t === 'case') groups.forEach(c => { const cs = cases.filter(q => q.ch === c.id); if (!cs.length) return; list.insertAdjacentHTML('beforeend', `<h3>${esc(chName(c.id))}</h3>`); cs.forEach(q => list.appendChild(caseCard(q))); });
      else groups.forEach(c => { const gs = GEN.filter(g => g.ch === c.id); if (!gs.length) return; list.insertAdjacentHTML('beforeend', `<h3>${esc(chName(c.id))}</h3>`); gs.forEach(g => list.appendChild(genCard(g))); });
    };
    $('#exTabs').onclick = e => { const b = e.target.closest('.chip'); if (b) show(b.dataset.t); };
    show(arg === 'gen' ? 'gen' : 'case');
  }

  function workCard(title, src, qhtml, parts, exp, id, regen) {
    const d = document.createElement('div'); d.className = 'q';
    d.innerHTML = `<div class="qhead"><span><b>${esc(title)}</b></span><span>${esc(src || '')}</span></div>
      <div class="qtext" style="font-weight:400">${qhtml}</div>
      ${parts.map((p, i) => `<div class="part"><label for="${id}-${i}">${i + 1}. ${esc(p.q)}</label><input type="text" inputmode="decimal" id="${id}-${i}" placeholder="Kết quả${p.unit ? ' (' + esc(p.unit) + ')' : ''}" autocomplete="off"></div>`).join('')}
      <details style="margin:8px 0"><summary class="muted" style="cursor:pointer">Viết lời giải để AI chấm (tự luận, tùy chọn)</summary><textarea placeholder="Trình bày các bước giải, công thức và lập luận của bạn…" aria-label="Lời giải tự luận"></textarea></details>
      <div class="row"><button class="btn" data-a="submit">Nộp bài</button>${regen ? '<button class="btn ghost" data-a="new">Đề mới</button>' : ''}<button class="btn ghost" data-a="ai">Hỏi AI</button></div>
      <div class="exp hidden"></div>`;
    MD.typeset(d.querySelector('.qtext'));
    const ex = d.querySelector('.exp');
    d.querySelector('[data-a=submit]').onclick = () => {
      let ok = 0;
      parts.forEach((p, i) => {
        const inp = d.querySelector('#' + CSS.escape(id + '-' + i)); const good = close(parseNum(inp.value), p.ans, p.tol || 0.005);
        inp.classList.toggle('ok', good); inp.classList.toggle('bad', !good); if (good) ok++;
      });
      Progress.mark(id, ok === parts.length);
      ex.classList.remove('hidden');
      ex.innerHTML = `<div class="verdict ${ok === parts.length ? 'ok' : 'bad'}">Đúng ${ok}/${parts.length} ý · Điểm ${fmt(ok / parts.length * 10, 1)}/10</div>
        <ul>${parts.map(p => `<li>${esc(p.q)}: <b>${fmt(p.ans, 3)}</b>${p.unit ? ' ' + esc(p.unit) : ''}</li>`).join('')}</ul><h4>Lời giải</h4><div>${exp}</div>`;
      MD.typeset(ex);
      const essay = d.querySelector('textarea').value.trim();
      if (essay) gradeEssay();
    };
    const ctx = () => `Đề bài (${title}):\n${plain(qhtml)}\n\nCác yêu cầu và đáp án:\n${parts.map((p, i) => `${i + 1}. ${p.q} = ${fmt(p.ans, 3)}${p.unit ? ' ' + p.unit : ''}`).join('\n')}\n\nLời giải mẫu: ${plain(exp)}`;
    const answers = () => parts.map((p, i) => `${i + 1}. ${d.querySelector('#' + CSS.escape(id + '-' + i)).value || '(bỏ trống)'}`).join('\n');
    function gradeEssay() {
      const essay = d.querySelector('textarea').value.trim();
      Chat.open(`${ctx()}\n\nKết quả tôi nhập:\n${answers()}\n\nBài làm tự luận của tôi:\n${essay}\n\nHãy chấm bài tự luận của tôi theo thang 10: nhận xét từng bước, chỉ ra lỗi sai (nếu có) và cách sửa.`, 'AI chấm bài tự luận');
    }
    d.querySelector('[data-a=ai]').onclick = () => {
      const essay = d.querySelector('textarea').value.trim();
      if (essay) return gradeEssay();
      Chat.open(`${ctx()}\n\nKết quả tôi nhập:\n${answers()}\n\nHãy giải thích chi tiết cách giải bài này, nhấn mạnh các lỗi thường gặp.`, 'Hỏi AI – Bài tập');
    };
    if (regen) d.querySelector('[data-a=new]').onclick = () => d.replaceWith(regen());
    return d;
  }
  function caseCard(q) { return workCard(q.id === 'case-daychuyen' ? 'Bài tập CTC từ chi phí – Dây chuyền nước uống' : (q.title || 'Bài tình huống'), q.src, q.q, q.parts, q.exp + legendHtml(q.id), q.id); }
  function genCard(g) {
    const make = () => { const x = g.make(); return workCard(g.title, 'Số liệu ngẫu nhiên', esc(x.q), [{ q: 'Kết quả', ans: x.ans, tol: x.tol, unit: x.unit }], x.exp + legendHtml(g.id), g.id + '-' + Math.random().toString(36).slice(2, 7), make); };
    return make();
  }

  // ---------- Đề cương ----------
  const DC_PDF = 'docs/De cuong on tap NLTDG.pdf';
  function outline() {
    view.innerHTML = '<div class="row" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px"><h2 style="margin:0">Đề cương ôn tập</h2><div class="row" style="gap:8px"><a class="btn" href="' + encodeURI(DC_PDF) + '" download="De cuong on tap - Nguyen ly tham dinh gia.pdf">Tải PDF để in</a><button class="btn ghost" id="dcView">Xem PDF</button></div></div><div class="dc-wrap"><article class="dc">' + window.DECUONG + '</article></div>';
    $('#dcView').onclick = () => Viewer.open(DC_PDF, 'Đề cương ôn tập');
    MD.typeset(view);
  }

  // ---------- Tài liệu ----------
  const BUILTIN = [
    ...CH.filter(c => c.id !== 'ch8').map(c => ({ name: 'Bài ' + c.no + ' – ' + c.title, url: c.pdf, kind: 'Slide bài giảng' })),
    { name: 'Tiêu chuẩn Thẩm định giá Quốc tế IVS 2025', url: 'docs/Tieu chuan IVS 2025.pdf', kind: 'Chuẩn mực' },
    { name: 'Đề cương ôn tập (bản in)', url: 'docs/De cuong on tap NLTDG.pdf', kind: 'Đề cương' },
    { name: 'Ghi chú bài giảng (tổng hợp Bài 1–6)', url: 'docs/Ghi chu bai giang.pdf', kind: 'Ghi chú' },
    { name: 'Bài tập Cách tiếp cận từ chi phí (đề bài)', url: 'docs/Bai tap CTC tu chi phi.txt', kind: 'Bài tập' },
    { name: 'Bài tập Phương pháp so sánh', url: 'docs/Bai tap PP so sanh.pdf', kind: 'Bài tập – lời giải trong mục Bài tập tính toán' },
    { name: 'Bài tập Cách tiếp cận chi phí', url: 'docs/Bai tap Cach tiep can chi phi.pdf', kind: 'Bài tập – lời giải trong mục Bài tập tính toán' },
    { name: 'Bài tập Tiếp cận thị trường – chi phí – thu nhập', url: 'docs/Bai tap Tiep can thi truong - chi phi - thu nhap.pdf', kind: 'Bài tập – lời giải trong mục Bài tập tính toán' },
  ];
  async function docs() {
    const desk = await Files.isDesktop();
    view.innerHTML = `<h2>Tài liệu & slide</h2>
      <div class="card"><h3>Tài liệu môn học <span class="pill">đọc được offline</span></h3><div class="doclist">${BUILTIN.map((d, i) => `<div class="doc"><span class="ftype">${d.url.endsWith(".txt") ? "TXT" : "PDF"}</span><span class="name"><b>${esc(d.name)}</b><br><span class="muted" style="font-size:13px">${d.kind}</span></span><button class="btn small" data-b="${i}">Mở</button></div>`).join('')}</div></div>
      <div class="card"><h3>Tài liệu cá nhân</h3>
      <p class="muted" style="margin-top:0">Tải lên PDF hoặc ảnh chụp lời giải viết tay. ${desk ? 'Tệp được lưu trong thư mục <b>Documents\\NLTDG Data\\TaiLieu</b>.' : 'Tệp chỉ lưu trên thiết bị này (bộ nhớ trình duyệt).'}</p>
      <label class="drop" id="drop"><input type="file" id="up" multiple accept="application/pdf,image/*,.txt" class="hidden">Bấm để chọn tệp hoặc kéo thả vào đây<br><span style="font-size:13px">Trên iPhone/iPad có thể chọn “Chụp ảnh” để chụp bài làm.</span></label>
      ${desk ? '<div class="row" style="margin-top:10px"><button class="btn small ghost" id="openFolder">Mở thư mục tài liệu</button></div>' : ''}
      <div class="doclist" id="myDocs" style="margin-top:12px"></div></div>`;
    view.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const d = BUILTIN[+b.dataset.b]; Viewer.open(d.url, d.name); });
    const up = $('#up'), drop = $('#drop');
    up.onchange = () => upload(up.files);
    drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); };
    drop.ondragleave = () => drop.classList.remove('over');
    drop.ondrop = e => { e.preventDefault(); drop.classList.remove('over'); upload(e.dataTransfer.files); };
    if ($('#openFolder')) $('#openFolder').onclick = () => Files.openFolder();
    refreshMine();
  }
  async function upload(files) {
    for (const f of files) {
      if (f.size > 200 * 1024 * 1024) { toast('Tệp quá lớn: ' + f.name); continue; }
      try { await Files.add(f); } catch (e) { toast('Lỗi lưu ' + f.name + ': ' + e.message); }
    }
    toast('Đã lưu ' + files.length + ' tệp'); refreshMine();
  }
  async function refreshMine() {
    const box = $('#myDocs'); if (!box) return;
    let list = []; try { list = await Files.list(); } catch (e) { box.innerHTML = '<p class="muted">Không đọc được danh sách tệp.</p>'; return; }
    if (!list.length) { box.innerHTML = '<p class="muted">Chưa có tài liệu nào.</p>'; return; }
    box.innerHTML = list.map((f, i) => `<div class="doc"><span class="ftype">${/image/.test(f.type) ? 'Ảnh' : /pdf/.test(f.type) ? 'PDF' : 'TXT'}</span><span class="name"><b>${esc(f.name)}</b><br><span class="muted" style="font-size:13px">${fmt(f.size / 1024 / 1024, 2)} MB</span></span>
      <button class="btn small" data-o="${i}">Mở</button><button class="btn small ghost" data-d="${i}" aria-label="Xóa ${esc(f.name)}">Xóa</button></div>`).join('');
    box.onclick = async e => {
      const o = e.target.closest('[data-o]'), d = e.target.closest('[data-d]');
      if (o) { const f = list[+o.dataset.o]; const b = await Files.blob(f); Viewer.open(b.type ? b : new Blob([b], { type: f.type }), f.name, f.type); }
      if (d) { const f = list[+d.dataset.d]; if (confirm('Xóa tệp “' + f.name + '”? Không thể khôi phục.')) { await Files.remove(f); refreshMine(); } }
    };
  }

  // ---------- Cài đặt ----------
  function settings() {
    const c = AI.cfg();
    view.innerHTML = `<h2>Cài đặt</h2>
      <div class="card"><h3>Giao diện</h3><div class="row"><button class="btn ghost" data-th="light">Sáng</button><button class="btn ghost" data-th="dark">Tối</button><button class="btn ghost" data-th="auto">Theo hệ thống</button></div></div>
      <div class="card"><h3>Trợ lý AI</h3><p style="margin-top:0">AI giải thích đáp án và chấm bài tự luận: so sánh bài làm của bạn với đáp án và lời giải mẫu, nhận xét từng bước, chỉ lỗi sai và cho điểm trên thang 10. Bạn chỉ cần nhập API key của ít nhất một nhà cung cấp; key chỉ lưu trên máy này.</p>
      <div class="field"><label for="defProv">Ưu tiên dùng</label><select id="defProv">${Object.entries(AI.PROVIDERS).map(([k, p]) => `<option value="${k}">${p.name}</option>`).join('')}</select></div>
      ${Object.entries(AI.PROVIDERS).map(([k, p]) => { const pc = c[k] || {}; const av = (pc.available || []).filter(m => p.pick.test(m)); return `<div class="field" style="border-top:1px solid var(--border);padding-top:12px">
        <label for="key-${k}">${p.name} <a href="${p.keyUrl}" target="_blank" rel="noopener" style="font-weight:400;font-size:13px">Lấy key</a></label>
        <div class="row"><input type="password" id="key-${k}" value="${esc(pc.key || '')}" placeholder="Dán API key" autocomplete="off" style="flex:1;min-width:200px">
        <button class="btn small" data-chk="${k}">Kiểm tra</button>${pc.key ? `<button class="btn small ghost" data-del="${k}">Xóa</button>` : ''}<span class="status" id="st-${k}">${pc.checked ? '✓ đã kiểm tra' : ''}</span></div>
        <div class="row" style="margin-top:6px"><label for="model-${k}" class="muted" style="font-weight:400">Mô hình</label><select id="model-${k}" style="flex:1;min-width:200px"><option value="">Tự động (tự chuyển khi quá tải/hết hạn mức)</option>${[...new Set([...p.models, ...av])].map(m => `<option ${pc.model === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select></div></div>`; }).join('')}
      </div>
      <div class="card"><h3>Dữ liệu học tập</h3><p class="muted" style="margin-top:0">Tiến độ làm bài được lưu trên thiết bị này.</p><button class="btn danger small" id="resetProg">Xóa tiến độ làm bài</button></div>
      <div class="card"><h3>Cập nhật</h3><p class="muted" style="margin-top:0" id="updInfo">Phiên bản ${APP_VERSION}. Ứng dụng tự kiểm tra bản mới khi có mạng.</p><button class="btn small ghost" id="chkUpd">Kiểm tra cập nhật</button></div>
      <div class="card"><a href="#/gioi-thieu">Giới thiệu ứng dụng</a></div>`;
    view.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { const t = b.dataset.th; if (t === 'auto') { localStorage.removeItem('theme'); document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } else { localStorage.setItem('theme', t); document.documentElement.dataset.theme = t; } });
    $('#defProv').value = c._default || 'gemini';
    $('#defProv').onchange = e => { const x = AI.cfg(); x._default = e.target.value; AI.saveCfg(x); };
    Object.keys(AI.PROVIDERS).forEach(k => {
      const inp = $('#key-' + k);
      inp.onchange = () => { const x = AI.cfg(); x[k] = Object.assign({}, x[k], { key: inp.value.trim() }); if (!inp.value.trim()) delete x[k]; AI.saveCfg(x); };
      $('#model-' + k).onchange = e => { const x = AI.cfg(); x[k] = Object.assign({}, x[k], { model: e.target.value }); AI.saveCfg(x); };
    });
    view.onclick = async e => {
      const b = e.target.closest('[data-chk]'), dl = e.target.closest('[data-del]');
      if (dl) { const x = AI.cfg(); delete x[dl.dataset.del]; AI.saveCfg(x); settings(); return; }
      if (!b) return;
      const k = b.dataset.chk, key = $('#key-' + k).value.trim(), st = $('#st-' + k);
      if (!key) { st.className = 'status bad'; st.textContent = 'Chưa nhập key'; return; }
      b.disabled = true; st.className = 'status'; st.textContent = 'Đang kiểm tra…';
      const r = await AI.checkKey(k, key); b.disabled = false;
      st.className = 'status ' + (r.ok ? 'ok' : 'bad'); st.textContent = r.ok ? `✓ Hợp lệ (${r.count} mô hình)` : '✗ ' + r.msg;
      if (r.ok && !AI.cfg()._default) { const x = AI.cfg(); x._default = k; AI.saveCfg(x); $('#defProv').value = k; }
    };
    $('#resetProg').onclick = () => { if (confirm('Xóa toàn bộ tiến độ làm bài trên thiết bị này?')) { Progress.reset(); toast('Đã xóa tiến độ.'); } };
    $('#chkUpd').onclick = async () => {
      if (!navigator.serviceWorker || !navigator.serviceWorker.controller) { $('#updInfo').textContent = 'Phiên bản ' + APP_VERSION + '.'; return; }
      const reg = await navigator.serviceWorker.getRegistration(); await reg.update();
      $('#updInfo').textContent = reg.waiting || reg.installing ? 'Đang tải bản mới…' : 'Bạn đang dùng bản mới nhất (v' + APP_VERSION + ').';
    };
  }

  // ---------- Giới thiệu ----------
  function about() {
    view.innerHTML = `<h2>Giới thiệu</h2><div class="card prose">
      <p><b>Nguyên lý Thẩm định giá – Ứng dụng ôn tập</b>, phiên bản ${APP_VERSION}.</p>
      <p>Nội dung gồm: lý thuyết 7 bài giảng và IVS 2025 được số hóa theo chương, ngân hàng câu hỏi trắc nghiệm (đề thi chuẩn mực, đề thi thử và câu hỏi biên soạn theo Luật Giá 2023, các Thông tư 30, 31, 32, 34/2024/TT-BTC), bài tập tính toán có lời giải, slide bài giảng đọc offline và trợ lý AI.</p>
      <p>Phát triển bởi <b>@nhuyng2701</b>.</p>
      <p class="note">Mã nguồn: <a href="https://github.com/nhuyng2701/NLTDG" target="_blank" rel="noopener">github.com/nhuyng2701/NLTDG</a>. Thư viện: pdf.js (Apache-2.0), KaTeX (MIT). Ứng dụng phục vụ mục đích học tập; khi làm bài thi hãy đối chiếu với văn bản pháp luật hiện hành.</p></div>`;
  }

  // ---------- Hộp chat AI ----------
  const Chat = {
    el: null, history: [], ctl: null,
    open(first, title) {
      this.close(); this.history = [];
      const c = document.createElement('div'); c.className = 'chat'; c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', title);
      c.innerHTML = `<div class="chead"><b>${esc(title)}</b><button data-a="x" aria-label="Đóng">✕</button></div><div class="msgs" aria-live="polite"></div>
        <form><textarea placeholder="Hỏi tiếp…" aria-label="Câu hỏi" rows="1"></textarea><button class="btn" type="submit">Gửi</button></form>`;
      document.body.appendChild(c); this.el = c;
      c.querySelector('[data-a=x]').onclick = () => this.close();
      const ta = c.querySelector('textarea');
      ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); c.querySelector('form').requestSubmit(); } };
      c.querySelector('form').onsubmit = e => { e.preventDefault(); const t = ta.value.trim(); if (!t || this.ctl) return; ta.value = ''; this.send(t, t); };
      if (!AI.providersWithKey().length) {
        this.add('ai err', 'Chưa có API key. <a href="#/cai-dat">Vào Cài đặt</a> để nhập key Gemini, OpenAI, Claude, Groq hoặc Grok.');
        c.querySelector('a').onclick = () => this.close();
        return;
      }
      this.send(first, 'Đã gửi nội dung câu hỏi/bài làm cho AI.');
    },
    close() { if (this.ctl) this.ctl.abort(); this.ctl = null; if (this.el) this.el.remove(); this.el = null; },
    add(cls, html) { const m = document.createElement('div'); m.className = 'msg ' + cls; m.innerHTML = html; this.el.querySelector('.msgs').appendChild(m); m.scrollIntoView({ block: 'end' }); return m; },
    async send(text, shown) {
      this.history.push({ role: 'user', content: text });
      this.add('user', esc(shown));
      const m = this.add('ai', '<div class="body cursor"></div><div class="meta">Đang kết nối…</div>');
      const body = m.querySelector('.body'), meta = m.querySelector('.meta');
      let acc = '', pending = false; const msgs = this.el.querySelector('.msgs');
      const paint = () => { pending = false; const atBottom = msgs.scrollHeight - msgs.scrollTop - msgs.clientHeight < 80; body.innerHTML = MD.md(acc); if (atBottom) msgs.scrollTop = msgs.scrollHeight; };
      this.ctl = new AbortController();
      const btn = this.el.querySelector('form .btn'); btn.textContent = 'Dừng'; btn.type = 'button'; btn.onclick = () => this.ctl && this.ctl.abort();
      try {
        const r = await AI.ask(this.history, { signal: this.ctl.signal, onStatus: s => meta.textContent = s, onDelta: t => { acc += t; if (!pending) { pending = true; requestAnimationFrame(paint); } } });
        paint(); meta.textContent = AI.PROVIDERS[r.provider].name + ' · ' + r.model;
        this.history.push({ role: 'assistant', content: acc });
      } catch (e) {
        paint();
        if (acc) { this.history.push({ role: 'assistant', content: acc }); meta.textContent = 'Bị ngắt: ' + e.message; }
        else { m.classList.add('err'); body.textContent = e.message; meta.textContent = ''; this.history.pop(); }
      } finally {
        body.classList.remove('cursor'); this.ctl = null;
        if (this.el) { btn.textContent = 'Gửi'; btn.type = 'submit'; btn.onclick = null; }
      }
    }
  };
  window.Chat = Chat;

  // ---------- Thông báo ----------
  function toast(msg, action, fn) {
    const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `<span>${esc(msg)}</span>`;
    if (action) { const b = document.createElement('button'); b.textContent = action; b.onclick = () => { t.remove(); fn(); }; t.appendChild(b); }
    document.body.appendChild(t); setTimeout(() => t.remove(), action ? 30000 : 3500);
  }

  // ---------- Service worker: offline + cập nhật ----------
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').then(reg => {
      const ask = w => toast('Đã có phiên bản mới.', 'Cập nhật', () => w.postMessage('skipWaiting'));
      if (reg.waiting && navigator.serviceWorker.controller) ask(reg.waiting);
      reg.addEventListener('updatefound', () => { const w = reg.installing; w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) ask(w); }); });
      setInterval(() => reg.update().catch(() => { }), 60 * 60 * 1000);
    }).catch(() => { });
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
  }

  route();
})();
