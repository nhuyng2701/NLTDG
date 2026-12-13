// AI đa nhà cung cấp: Gemini, OpenAI, Claude, Groq, Grok (xAI). Key chỉ lưu trong localStorage của thiết bị.
(function () {
  const PROVIDERS = {
    gemini: { name: 'Google Gemini (AI Studio)', keyUrl: 'https://aistudio.google.com/apikey', models: ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash', 'gemini-2.0-flash-lite'], pick: /^gemini-[\d.]+-(flash|pro)(-lite)?$/ },
    openai: { name: 'OpenAI', keyUrl: 'https://platform.openai.com/api-keys', base: 'https://api.openai.com/v1', models: ['gpt-4.1-mini', 'gpt-4o-mini', 'gpt-4.1-nano'], pick: /^gpt-[\d.]+o?(-mini|-nano)?$/ },
    claude: { name: 'Anthropic Claude', keyUrl: 'https://console.anthropic.com/settings/keys', models: ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'], pick: /^claude-/ },
    groq: { name: 'Groq', keyUrl: 'https://console.groq.com/keys', base: 'https://api.groq.com/openai/v1', models: ['llama-3.3-70b-versatile', 'openai/gpt-oss-120b', 'llama-3.1-8b-instant'], pick: /llama|gpt-oss|qwen/ },
    grok: { name: 'xAI Grok', keyUrl: 'https://console.x.ai', base: 'https://api.x.ai/v1', models: ['grok-4-fast', 'grok-3-mini', 'grok-3'], pick: /^grok-/ },
  };
  const LS = 'nltdg.ai';
  const cfg = () => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } };
  const saveCfg = c => localStorage.setItem(LS, JSON.stringify(c));

  const SYSTEM = `Bạn là trợ giảng môn Nguyên lý Thẩm định giá (UEH), am hiểu Luật Giá 2023, các Thông tư 30, 31, 32, 34/2024/TT-BTC (Chuẩn mực Thẩm định giá Việt Nam) và IVS 2025.
Trả lời bằng tiếng Việt, ngắn gọn, chính xác, có trích dẫn căn cứ (điều, khoản của thông tư/chuẩn mực) khi phù hợp.
Khi tính toán: trình bày từng bước, công thức viết bằng LaTeX đặt trong $...$ (cùng dòng) hoặc $$...$$ (dòng riêng); dùng dấu phẩy thập phân kiểu Việt Nam khi ghi số trong lời văn.
Định dạng bằng Markdown (tiêu đề ngắn, gạch đầu dòng, bảng khi cần). Không dùng thẻ HTML như <br>.
Khi chấm bài tự luận/tính toán của học viên: so sánh với đáp án, nêu điểm đúng, điểm sai, cách sửa và cho điểm trên thang 10.`;

  // ---------- Đọc SSE ----------
  async function* sse(resp) {
    const reader = resp.body.getReader(); const dec = new TextDecoder(); let buf = '';
    while (true) {
      const { value, done } = await reader.read(); if (done) break;
      buf += dec.decode(value, { stream: true });
      let i;
      while ((i = buf.search(/\r?\n\r?\n/)) >= 0) {
        const chunk = buf.slice(0, i); buf = buf.slice(i).replace(/^\r?\n\r?\n/, '');
        const data = chunk.split(/\r?\n/).filter(l => l.startsWith('data:')).map(l => l.slice(5).trimStart()).join('\n');
        if (data) yield data;
      }
    }
    if (buf.trim().startsWith('data:')) yield buf.trim().slice(5).trim();
  }

  class AIError extends Error { constructor(msg, status, retry) { super(msg); this.status = status; this.retry = retry; } }
  async function fail(resp) {
    let t = ''; try { t = await resp.text(); } catch (e) { }
    let msg = t; try { const j = JSON.parse(t); msg = (j.error && (j.error.message || j.error)) || j.message || t; } catch (e) { }
    if (typeof msg !== 'string') msg = JSON.stringify(msg);
    // 429 (hết hạn mức/limit: 0), 5xx (quá tải), 404 (model không có) → thử model khác
    const retry = resp.status === 429 || resp.status >= 500 || resp.status === 404 || resp.status === 529 || /overload|high demand|quota|unavailable|not found|not supported/i.test(msg);
    throw new AIError(msg.slice(0, 400), resp.status, retry);
  }

  // ---------- Gọi từng nhà cung cấp (stream) ----------
  async function* callGemini(key, model, messages, signal) {
    const contents = messages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`, {
      method: 'POST', signal, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM }] }, contents, generationConfig: { temperature: 0.4, maxOutputTokens: 8192 } })
    });
    if (!r.ok) await fail(r);
    for await (const d of sse(r)) {
      let j; try { j = JSON.parse(d); } catch (e) { continue; }
      if (j.error) throw new AIError(j.error.message, j.error.code, true);
      const parts = j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts;
      if (parts) for (const p of parts) if (p.text && !p.thought) yield p.text;
    }
  }
  async function* callOpenAICompat(base, key, model, messages, signal) {
    const r = await fetch(base + '/chat/completions', {
      method: 'POST', signal, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
      body: JSON.stringify({ model, stream: true, messages: [{ role: 'system', content: SYSTEM }, ...messages] })
    });
    if (!r.ok) await fail(r);
    for await (const d of sse(r)) {
      if (d === '[DONE]') break;
      let j; try { j = JSON.parse(d); } catch (e) { continue; }
      if (j.error) throw new AIError(j.error.message || 'Lỗi', 0, true);
      const t = j.choices && j.choices[0] && j.choices[0].delta && j.choices[0].delta.content;
      if (t) yield t;
    }
  }
  async function* callClaude(key, model, messages, signal) {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST', signal,
      headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true', 'anthropic-beta': 'server-side-fallback-2026-07-01' },
      body: JSON.stringify({ model, max_tokens: 16000, stream: true, system: SYSTEM, messages, fallbacks: 'default' })
    });
    if (!r.ok) await fail(r);
    for await (const d of sse(r)) {
      let j; try { j = JSON.parse(d); } catch (e) { continue; }
      if (j.type === 'content_block_delta' && j.delta && j.delta.type === 'text_delta') yield j.delta.text;
      else if (j.type === 'message_delta' && j.delta && j.delta.stop_reason === 'refusal') yield '\n\n*(Mô hình từ chối trả lời câu này.)*';
      else if (j.type === 'error') throw new AIError((j.error && j.error.message) || 'Lỗi', 0, /overload/i.test(JSON.stringify(j)));
    }
  }
  function call(p, key, model, messages, signal) {
    if (p === 'gemini') return callGemini(key, model, messages, signal);
    if (p === 'claude') return callClaude(key, model, messages, signal);
    return callOpenAICompat(PROVIDERS[p].base, key, model, messages, signal);
  }

  // ---------- Danh sách model (cũng dùng để kiểm tra key) ----------
  async function listModels(p, key, signal) {
    let r;
    if (p === 'gemini') r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { signal, headers: { 'x-goog-api-key': key } });
    else if (p === 'claude') r = await fetch('https://api.anthropic.com/v1/models?limit=100', { signal, headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' } });
    else r = await fetch(PROVIDERS[p].base + '/models', { signal, headers: { Authorization: 'Bearer ' + key } });
    if (!r.ok) await fail(r);
    const j = await r.json();
    if (p === 'gemini') return (j.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace(/^models\//, ''));
    return (j.data || []).map(m => m.id);
  }

  // Kiểm tra key nhanh: tối đa ~8 giây, không chặn giao diện
  async function checkKey(p, key) {
    const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 8000);
    try {
      const models = await listModels(p, key, ctl.signal);
      const c = cfg(); c[p] = Object.assign({}, c[p], { key, available: models, checked: Date.now() }); saveCfg(c);
      return { ok: true, count: models.length };
    } catch (e) {
      if (e.name === 'AbortError') return { ok: false, msg: 'Hết thời gian chờ (8 giây). Kiểm tra mạng rồi thử lại.' };
      if (e.status === 401 || e.status === 403 || e.status === 400) return { ok: false, msg: 'Key không hợp lệ hoặc không có quyền.' };
      return { ok: false, msg: e.message || 'Không kết nối được.' };
    } finally { clearTimeout(timer); }
  }

  // Chuỗi model để thử: model đã chọn → model ưu tiên có sẵn → model khác cùng họ
  function chain(p) {
    const c = cfg()[p] || {}; const pref = PROVIDERS[p].models; const av = c.available || [];
    let list = [];
    if (c.model) list.push(c.model);
    if (av.length) {
      list.push(...pref.filter(m => av.includes(m)));
      list.push(...av.filter(m => PROVIDERS[p].pick.test(m) && !/preview|exp|tts|image|audio|live|embed|vision|guard|whisper|search|realtime|transcribe/i.test(m)).slice(0, 4));
    }
    list.push(...pref);
    return [...new Set(list)].slice(0, 6);
  }

  function providersWithKey() {
    const c = cfg(); const order = c._order || Object.keys(PROVIDERS);
    const first = c._default && c[c._default] && c[c._default].key ? [c._default] : [];
    return [...new Set([...first, ...order])].filter(p => c[p] && c[p].key);
  }

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  // Gửi câu hỏi: stream từng đoạn qua onDelta; tự thử lại / đổi model / đổi nhà cung cấp khi quá tải hoặc hết hạn mức
  async function ask(messages, { onDelta, onStatus, signal } = {}) {
    const provs = providersWithKey();
    if (!provs.length) throw new AIError('Chưa có API key. Vào Cài đặt → AI để nhập key.', 0, false);
    const errors = [];
    for (const p of provs) {
      const key = cfg()[p].key;
      for (const model of chain(p)) {
        for (let attempt = 0; attempt < 2; attempt++) {
          if (signal && signal.aborted) throw new AIError('Đã dừng.', 0, false);
          let got = false;
          try {
            onStatus && onStatus(`${PROVIDERS[p].name} · ${model}${attempt ? ' (thử lại)' : ''}`);
            for await (const t of call(p, key, model, messages, signal)) { got = true; onDelta && onDelta(t); }
            if (!got) throw new AIError('Phản hồi rỗng', 0, true);
            return { provider: p, model };
          } catch (e) {
            if (e.name === 'AbortError') throw new AIError('Đã dừng.', 0, false);
            if (got) throw e; // đã stream một phần thì không thử lại để tránh lặp nội dung
            errors.push(`${p}/${model}: ${e.message}`);
            if (e.status === 401 || e.status === 403) break; // key lỗi → sang nhà cung cấp khác
            if (!e.retry) break;
            const limit0 = /limit: ?0|quota/i.test(e.message);
            if (limit0 || e.status === 404) break; // hết hạn mức của model này → đổi model ngay
            await sleep(800 * (attempt + 1));
          }
        }
        if (errors.length && /401|403|invalid|API key/i.test(errors[errors.length - 1])) break;
      }
    }
    throw new AIError('Tất cả mô hình đều lỗi hoặc quá tải. Chi tiết: ' + errors.slice(-3).join(' | '), 0, false);
  }

  window.AI = { PROVIDERS, cfg, saveCfg, checkKey, ask, providersWithKey, chain };
})();
