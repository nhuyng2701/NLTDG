// Markdown tối giản + công thức KaTeX (an toàn: escape HTML trước)
(function () {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function renderMath(tex, display) {
    try { return katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: 'ignore', output: 'html' }); }
    catch (e) { return '<code>' + esc(tex) + '</code>'; }
  }

  // Tách công thức ra khỏi văn bản trước khi xử lý markdown
  function protectMath(src, store) {
    const put = (tex, d) => { store.push(renderMath(tex.trim(), d)); return '\u0000M' + (store.length - 1) + '\u0000'; };
    return src
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => put(t, true))
      .replace(/\\\[([\s\S]+?)\\\]/g, (_, t) => put(t, true))
      .replace(/\\\(([\s\S]+?)\\\)/g, (_, t) => put(t, false))
      .replace(/(^|[^\\$\d])\$(?!\s)([^$\n]{1,300}?[^\s$])\$(?!\d)/g, (_, pre, t) => pre + put(t, false));
  }

  function inline(s) {
    return s
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/__([^_]+)__/g, '<b>$1</b>')
      .replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<i>$2</i>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }

  function md(src) {
    if (!src) return '';
    // Chuẩn hóa: thẻ <br> do mô hình sinh ra → xuống dòng
    src = String(src).replace(/\r\n?/g, '\n').replace(/<br\s*\/?>/gi, '\n').replace(/&nbsp;/g, ' ');
    const math = [];
    src = protectMath(src, math);
    // code block
    const codes = [];
    src = src.replace(/```[\w-]*\n?([\s\S]*?)```/g, (_, c) => { codes.push('<pre><code>' + esc(c) + '</code></pre>'); return '\u0000C' + (codes.length - 1) + '\u0000'; });
    src = esc(src);
    const lines = src.split('\n');
    let html = '', list = null, para = [], table = [];
    const flushP = () => { if (para.length) { html += '<p>' + inline(para.join('<br>')) + '</p>'; para = []; } };
    const flushL = () => { if (list) { html += '</' + list + '>'; list = null; } };
    const flushT = () => {
      if (!table.length) return;
      const rows = table.filter(r => !/^\s*\|?\s*:?-{2,}/.test(r));
      html += '<table>' + rows.map((r, i) => {
        const cells = r.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|');
        const tag = i === 0 ? 'th' : 'td';
        return '<tr>' + cells.map(c => `<${tag}>${inline(c.trim())}</${tag}>`).join('') + '</tr>';
      }).join('') + '</table>';
      table = [];
    };
    for (const raw of lines) {
      const l = raw.trimEnd();
      if (/^\s*\|.*\|\s*$/.test(l)) { flushP(); flushL(); table.push(l); continue; } else flushT();
      let m;
      if (!l.trim()) { flushP(); flushL(); continue; }
      if ((m = l.match(/^(#{1,6})\s+(.*)/))) { flushP(); flushL(); const n = Math.min(6, m[1].length + 2); html += `<h${n}>${inline(m[2])}</h${n}>`; continue; }
      if (/^\s*([-*_])\s*\1\s*\1[\s\1]*$/.test(l)) { flushP(); flushL(); html += '<hr>'; continue; }
      if ((m = l.match(/^\s*[-*+•]\s+(.*)/))) { flushP(); if (list !== 'ul') { flushL(); html += '<ul>'; list = 'ul'; } html += '<li>' + inline(m[1]) + '</li>'; continue; }
      if ((m = l.match(/^\s*\d+[.)]\s+(.*)/))) { flushP(); if (list !== 'ol') { flushL(); html += '<ol>'; list = 'ol'; } html += '<li>' + inline(m[1]) + '</li>'; continue; }
      if ((m = l.match(/^&gt;\s?(.*)/))) { flushP(); flushL(); html += '<blockquote>' + inline(m[1]) + '</blockquote>'; continue; }
      if (list && /^\s{2,}\S/.test(raw)) { html = html.replace(/<\/li>$/, '<br>' + inline(l.trim()) + '</li>'); continue; }
      flushL(); para.push(l);
    }
    flushP(); flushL(); flushT();
    html = html.replace(/\u0000C(\d+)\u0000/g, (_, i) => codes[i]).replace(/\u0000M(\d+)\u0000/g, (_, i) => math[i]);
    return html;
  }

  // Render công thức trong nội dung tĩnh (lý thuyết, giải thích)
  function typeset(el) {
    if (!window.renderMathInElement || !el) return;
    renderMathInElement(el, {
      delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }, { left: '$', right: '$', display: false }],
      throwOnError: false, strict: 'ignore', ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'input']
    });
  }

  window.MD = { md, typeset, esc };
})();
