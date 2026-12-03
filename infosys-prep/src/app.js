(function () {
  'use strict';
  const D = window.DATA;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sup = s => esc(s).replace(/\^([A-Za-z0-9]+)/g, '<sup>$1</sup>');  // "2^N" -> 2<sup>N</sup> in complexity text

  /* ---------------- per-viewer storage (convenience only) ---------------- */
  const KEY = 'infy-playbook-v1';
  let store = { solved: {}, plan: {}, lang: 'python', check: {}, practice: false, mock: null, revisit: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') store = Object.assign(store, s); } catch (e) { /* storage blocked */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* ignore */ } }

  /* ---------------- data ---------------- */
  const problems = D.problems.slice().sort((a, b) => a.order - b.order);
  const concepts = D.concepts.slice().sort((a, b) => a.order - b.order);
  const P = Object.fromEntries(problems.map(p => [p.id, p]));
  const C = Object.fromEntries(concepts.map(c => [c.id, c]));
  const TOPIC = Object.fromEntries(concepts.map(c => [c.id, c.title]));
  TOPIC.basics = 'Warm-up';
  const SHORT_TOPIC = {
    complexity: 'Big-O', hashing: 'Hashing', 'prefix-sum': 'Prefix sums', 'two-pointers': 'Two pointers',
    'sliding-window': 'Sliding window', 'binary-search': 'Binary search', 'sorting-greedy': 'Greedy',
    stack: 'Stack', recursion: 'Recursion', dp: 'DP', graphs: 'Graphs', bits: 'Bits', math: 'Maths',
    'linked-list': 'Linked list', basics: 'Warm-up'
  };
  const SRC = { reported: 'Reported in Infosys tests', 'official-sample': 'Infosys sample paper', classic: 'Classic' };
  const LANGS = [['python', 'Python'], ['java', 'Java']];
  const isInfy = p => p.source === 'reported' || p.source === 'official-sample';

  const main = $('#main');
  const rail = $('#rail');

  /* ---------------- small builders ---------------- */
  function diffPill(d) { return `<span class="pill ${String(d).toLowerCase()}"><span class="dot"></span>${esc(d)}</span>`; }
  function topicPills(ts, link) {
    return (ts || []).map(t => link && C[t]
      ? `<a class="pill topic" href="#concept-${t}">${esc(SHORT_TOPIC[t] || t)}</a>`
      : `<span class="pill topic">${esc(SHORT_TOPIC[t] || t)}</span>`).join('');
  }
  function srcPill(s) { return `<span class="pill src ${s === 'classic' ? '' : 'rep'}">${esc(SRC[s] || s)}</span>`; }
  function problemRow(p) {
    return `<a class="prow" href="#problem-${p.id}">
      <span class="check ${store.solved[p.id] ? 'on' : ''}" aria-label="${store.solved[p.id] ? 'Solved' : 'Not solved yet'}"></span>
      <span><div class="t">${esc(p.title)}</div><div class="s">${esc(p.summary || '')}</div></span>
      <span class="meta">${isRevisit(p.id) ? '<span class="pill revisit">Revisit</span>' : ''}${diffPill(p.difficulty)}${topicPills(p.topics)}</span></a>`;
  }
  function isRevisit(id) { return !!(store.revisit && store.revisit[id]); }
  function revisitCount() { return Object.keys(store.revisit || {}).filter(id => P[id]).length; }
  function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content; }
  function fromTpl(id) { return document.getElementById(id).content.cloneNode(true); }

  /* ---------------- navigation rail ---------------- */
  function renderRail() {
    const solved = problems.filter(p => store.solved[p.id]).length;
    const pct = problems.length ? Math.round(solved / problems.length * 100) : 0;
    const learn = concepts.filter(c => c.id !== 'complexity');
    const SITE_BASE = location.protocol === 'file:' ? 'https://study-playbooks.vercel.app' : '';   // the offline file links to the website
    const BOOKS = [['infy', 'Infosys coding (SP / DSE)'], ['ai', 'AI engineering'], ['fullstack', 'Full stack']];
    const otherBooks = `<div class="nav-group"><h4>Other playbooks</h4>${BOOKS.filter(([k]) => k !== 'infy').map(([k, n]) => `<a href="${SITE_BASE}/${k}/">${n}</a>`).join('')}<a href="${SITE_BASE}/">All playbooks</a></div>`;
    rail.innerHTML = `
      ${otherBooks}
      <div class="rail-progress"><div class="nums"><span>Problems solved</span><span><b>${solved}</b> / ${problems.length}</span></div>
        <div class="bar"><i style="width:${pct}%"></i></div></div>
      <div class="nav-group"><h4>Start</h4>
        <a href="#home">Home</a><a href="#exam">Exam pattern</a><a href="#plan">21-day plan</a></div>
      <div class="nav-group"><h4>Think like a solver</h4>
        <a href="#method">How to read any question</a><a href="#patterns">Pattern finder</a>
        ${C.complexity ? '<a href="#concept-complexity">Speed limits (Big-O)</a>' : ''}</div>
      <div class="nav-group"><h4>Concepts</h4>
        ${learn.map(c => `<a href="#concept-${c.id}">${esc(c.title)}</a>`).join('')}</div>
      <div class="nav-group"><h4>Practise</h4>
        <a href="#problems">Problem bank <span class="count">${problems.length}</span></a>
        <a href="#revisit">Revisit list <span class="count">${revisitCount()}</span></a>
        <a href="#notes">My notes <span class="count">${NOTES.count('infy:')}</span></a>
        <a href="#mock">Mock test</a><a href="#ai-helper">AI helper (free)</a></div>
      <div class="nav-group"><h4>Exam day</h4>
        <a href="#revision">Quick revision</a><a href="#exam-day">Exam-day playbook</a><a href="#cheatsheet">Python &amp; Java cheat sheet</a><a href="#sources">Sources</a></div>`;
    markActive();
  }
  function markActive() {
    const raw = location.hash.slice(1) || 'home';
    const h = raw.split('?')[0];
    const key = raw.includes('?plan=') ? 'plan' : h.startsWith('problem-') ? 'problems' : h;
    $$('a', rail).forEach(a => {
      if (a.getAttribute('href') === '#' + key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }
  const menuBtn = $('#menuBtn'), scrim = $('#scrim');
  function openRail(on) {
    rail.classList.toggle('open', on); scrim.classList.toggle('open', on);
    menuBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  menuBtn.addEventListener('click', () => openRail(!rail.classList.contains('open')));
  scrim.addEventListener('click', () => openRail(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') openRail(false); });

  /* ---------------- language picker ---------------- */
  function setLang(l) {
    store.lang = l; save();
    $$('.lang-pick button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'));
    $$('.code').forEach(showCodeLang);
    $$('[data-tl]').forEach(x => { x.hidden = x.dataset.tl !== l; });
    document.dispatchEvent(new CustomEvent('langchange'));
  }
  $$('.lang-pick button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------------- code tabs ---------------- */
  function codeBlock(code) {
    const wrap = document.createElement('div');
    wrap.className = 'code';
    const avail = LANGS.filter(([k]) => code && code[k]);
    if (!avail.length) { wrap.innerHTML = '<pre><code>Code is not available.</code></pre>'; return wrap; }
    const sc = code.java && code.javasc;   // a Scanner version of the Java code exists: show it first
    wrap.innerHTML = `<div class="code-bar" role="tablist">${avail.map(([k, n]) =>
      `<button class="tab" role="tab" data-l="${k}" aria-selected="false">${n}</button>`).join('')}
      ${sc ? '<span class="io-pick" role="group" aria-label="How the Java code reads input"><button type="button" data-io="sc">Scanner</button><button type="button" data-io="br">BufferedReader</button></span>' : ''}
      <button class="copy" type="button">Copy</button></div>
      ${sc ? `<pre data-l="java" data-io="sc" hidden><code class="language-java">${esc(code.javasc)}</code></pre>` : ''}
      ${avail.map(([k]) => `<pre data-l="${k}" ${k === 'java' ? 'data-io="br" ' : ''}hidden><code class="language-${k === 'cpp' ? 'cpp' : k}">${esc(code[k])}</code></pre>`).join('')}`;
    $$('.tab', wrap).forEach(t => t.addEventListener('click', () => setLang(t.dataset.l)));
    $$('.io-pick button', wrap).forEach(b => b.addEventListener('click', () => {
      store.javaIO = b.dataset.io; save();
      $$('.code').forEach(showCodeLang);
    }));
    $('.copy', wrap).addEventListener('click', ev => {
      const pre = $$('pre', wrap).find(p => !p.hidden);
      const text = pre ? pre.textContent : '';
      const btn = ev.currentTarget;
      const done = ok => { btn.textContent = ok ? 'Copied' : 'Select and copy'; setTimeout(() => { btn.textContent = 'Copy'; }, 1600); };
      try {
        navigator.clipboard.writeText(text).then(() => done(true), () => { selectText(pre); done(false); });
      } catch (e) { selectText(pre); done(false); }
    });
    if (window.hljs) $$('pre code', wrap).forEach(c => { try { window.hljs.highlightElement(c); } catch (e) { /* plain */ } });
    showCodeLang(wrap);
    return wrap;
  }
  function selectText(node) {
    if (!node) return;
    const r = document.createRange(); r.selectNodeContents(node);
    const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  function showCodeLang(wrap) {
    const pres = $$('pre', wrap);
    if (!pres.length) return;
    let l = store.lang;
    if (!pres.some(p => p.dataset.l === l)) l = pres[0].dataset.l;
    const hasSc = pres.some(p => p.dataset.io === 'sc');
    const io = hasSc && store.javaIO !== 'br' ? 'sc' : 'br';   // Scanner first unless the reader picked BufferedReader
    pres.forEach(p => { p.hidden = !(p.dataset.l === l && (l !== 'java' || (p.dataset.io || 'br') === io)); });
    $$('.tab', wrap).forEach(t => t.setAttribute('aria-selected', t.dataset.l === l ? 'true' : 'false'));
    const pick = $('.io-pick', wrap);
    if (pick) {
      pick.hidden = l !== 'java';
      $$('button', pick).forEach(b => b.setAttribute('aria-pressed', b.dataset.io === io ? 'true' : 'false'));
    }
  }

  /* ---------------- step player ---------------- */
  const ICON = {
    first: '<svg viewBox="0 0 16 16"><path d="M3 2h2v12H3zM14 2v12L6 8z"/></svg>',
    prev: '<svg viewBox="0 0 16 16"><path d="M11 2v12L3 8z"/></svg>',
    next: '<svg viewBox="0 0 16 16"><path d="M5 2v12l8-6z"/></svg>',
    last: '<svg viewBox="0 0 16 16"><path d="M11 2h2v12h-2zM2 2v12l8-6z"/></svg>',
    play: '<svg viewBox="0 0 16 16"><path d="M4 2v12l10-6z"/></svg>',
    pause: '<svg viewBox="0 0 16 16"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>'
  };
  function fmt(v) {
    if (v === null || v === undefined) return '';
    if (v === Infinity) return '∞';
    if (v === -Infinity) return '-∞';
    if (typeof v === 'boolean') return v ? 'yes' : 'no';
    if (Array.isArray(v)) return v.map(fmt).join(', ');
    if (typeof v === 'object') return JSON.stringify(v);
    return String(v);
  }
  function renderArray(a) {
    const showIdx = a.idx !== false;
    const cls = a.cls || {}, ptrs = a.ptrs || {};
    const cells = (a.values || []).map((v, i) => `<div class="cell ${esc(cls[i] || '')}"><span class="ci">${showIdx ? i : ''}</span><span class="cv">${esc(fmt(v))}</span><span class="cp">${ptrs[i] != null ? esc(ptrs[i]) : ''}</span></div>`).join('');
    return `<div class="arr">${a.label ? `<div class="arr-label">${esc(a.label)}</div>` : ''}<div class="arr-scroll"><div class="arr-cells">${cells || '<span class="muted">(empty)</span>'}</div></div></div>`;
  }
  function renderTable(t) {
    const cls = t.cls || {};
    const rows = t.cells || [];
    const head = t.colLabels ? `<thead><tr>${t.rowLabels ? '<th></th>' : ''}${t.colLabels.map(c => `<th>${esc(fmt(c))}</th>`).join('')}</tr></thead>` : '';
    const body = rows.map((r, i) => `<tr>${t.rowLabels ? `<th>${esc(fmt(t.rowLabels[i]))}</th>` : ''}${(r || []).map((c, j) => `<td class="${esc(cls[i + ',' + j] || '')}">${esc(fmt(c))}</td>`).join('')}</tr>`).join('');
    return `<div class="pl-table">${t.title ? `<div class="tbl-title">${esc(t.title)}</div>` : ''}<table>${head}<tbody>${body}</tbody></table></div>`;
  }
  function renderStack(s) {
    const v = s.values || [];
    return `<div class="arr"><div class="arr-label">${esc(s.label || 'stack')}</div>
      <div class="stk-cells">${v.length ? v.map((x, i) => `<span class="${i === v.length - 1 ? 'top' : ''}">${esc(fmt(x))}</span>`).join('') : '<span class="muted" style="border:0;background:none">(empty)</span>'}</div>
      <div class="stk-hint">bottom on the left, top on the right</div></div>`;
  }
  function renderFrame(f) {
    let h = `<div class="pl-note" aria-live="polite">${f.note || ''}</div>`;
    (f.arrays || []).forEach(a => { h += renderArray(a); });
    if (f.table) h += renderTable(f.table);
    if (f.stack) h += renderStack(f.stack);
    if (f.vars && Object.keys(f.vars).length) h += `<div class="pl-vars">${Object.entries(f.vars).map(([k, v]) => `<span class="var"><span class="k">${esc(k)}</span><span class="v">${esc(fmt(v))}</span></span>`).join('')}</div>`;
    if (f.done) h += `<div class="pl-result"><span>Answer</span><b>${esc(f.result != null ? f.result : '')}</b></div>`;
    return h;
  }
  let playerSeq = 0;
  function mountPlayer(host) {
    const id = host.dataset.tracer;
    const def = window.TRACE && TRACE.get(id);
    if (!def) { host.innerHTML = '<p class="muted">The step-by-step player for this one is not ready yet. Use the dry-run table above.</p>'; return; }
    const uid = 'pl' + (++playerSeq);
    const inputs = def.inputs || [];
    host.innerHTML = `<div class="player" tabindex="-1">
      ${inputs.length ? `<form class="pl-form">${inputs.map(x => `<label for="${uid}-${esc(x.id)}">${esc(x.label)}${x.type === 'textarea'
        ? `<textarea id="${uid}-${esc(x.id)}" rows="${x.rows || 3}" spellcheck="false">${esc(x.value)}</textarea>`
        : `<input id="${uid}-${esc(x.id)}" type="text" value="${esc(x.value)}" spellcheck="false" autocomplete="off">`}</label>`).join('')}
        <div class="pl-btns"><button class="btn small" type="submit">Run this input</button><button class="btn small ghost" type="button" data-act="reset">Back to sample</button></div></form>` : ''}
      <div class="pl-err" hidden></div>
      <div class="pl-stage"></div>
      <div class="pl-controls">
        <button class="icon-btn" data-act="first" aria-label="First step">${ICON.first}</button>
        <button class="icon-btn" data-act="prev" aria-label="Previous step">${ICON.prev}</button>
        <button class="icon-btn primary" data-act="play" aria-label="Play">${ICON.play}</button>
        <button class="icon-btn" data-act="next" aria-label="Next step">${ICON.next}</button>
        <button class="icon-btn" data-act="last" aria-label="Last step">${ICON.last}</button>
        <input type="range" min="0" max="0" value="0" aria-label="Step" id="${uid}-range">
        <select class="pl-speed" aria-label="Speed" id="${uid}-speed"><option value="1800">Slow</option><option value="1100" selected>Normal</option><option value="550">Fast</option></select>
        <span class="pl-count"></span>
      </div>
      <div class="kbd-hint">Tip: click the player, then use the left and right arrow keys.</div></div>`;
    const box = $('.player', host), stage = $('.pl-stage', host), err = $('.pl-err', host);
    const range = $('input[type=range]', host), count = $('.pl-count', host), speed = $('.pl-speed', host);
    const btn = a => $(`[data-act="${a}"]`, host);
    let frames = [], k = 0, timer = null;
    function stop() { if (timer) { clearInterval(timer); timer = null; } btn('play').innerHTML = ICON.play; btn('play').setAttribute('aria-label', 'Play'); }
    function draw() {
      if (!frames.length) return;
      stage.innerHTML = renderFrame(frames[k]);
      range.max = frames.length - 1; range.value = k;
      count.textContent = `Step ${k + 1} of ${frames.length}`;
      btn('first').disabled = btn('prev').disabled = k === 0;
      btn('last').disabled = btn('next').disabled = k === frames.length - 1;
    }
    function go(n) { k = Math.max(0, Math.min(frames.length - 1, n)); draw(); }
    function run() {
      stop();
      const inp = {};
      inputs.forEach(x => { const f = document.getElementById(`${uid}-${x.id}`); inp[x.id] = f ? f.value : x.value; });
      try {
        const out = def.run(inp, TRACE.T);
        if (!Array.isArray(out) || !out.length) throw new TRACE.TraceInputError('This input produced no steps. Try a different one.');
        frames = out.slice(0, 400); k = 0; err.hidden = true; draw();
      } catch (e) {
        err.textContent = (e instanceof TRACE.TraceInputError) ? e.message : 'That input could not be traced. Check the format, or press "Back to sample".';
        err.hidden = false;
        if (!(e instanceof TRACE.TraceInputError)) console.error(e);
      }
    }
    const form = $('form', host);
    if (form) {
      form.addEventListener('submit', e => { e.preventDefault(); run(); });
      btn('reset').addEventListener('click', () => { inputs.forEach(x => { const f = document.getElementById(`${uid}-${x.id}`); if (f) f.value = x.value; }); run(); });
    }
    btn('first').addEventListener('click', () => { stop(); go(0); });
    btn('prev').addEventListener('click', () => { stop(); go(k - 1); });
    btn('next').addEventListener('click', () => { stop(); go(k + 1); });
    btn('last').addEventListener('click', () => { stop(); go(frames.length - 1); });
    btn('play').addEventListener('click', () => {
      if (timer) { stop(); return; }
      if (k >= frames.length - 1) go(0);
      btn('play').innerHTML = ICON.pause; btn('play').setAttribute('aria-label', 'Pause');
      timer = setInterval(() => { if (k >= frames.length - 1 || !document.body.contains(host)) stop(); else go(k + 1); }, Number(speed.value));
    });
    speed.addEventListener('change', () => { if (timer) { stop(); btn('play').click(); } });
    range.addEventListener('input', () => { stop(); go(Number(range.value)); });
    box.addEventListener('keydown', e => {
      if (e.target.matches('input[type=text], textarea, select')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); stop(); go(k + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); go(k - 1); }
    });
    box.addEventListener('click', e => { if (!e.target.closest('input, textarea, select, button, a')) box.focus({ preventScroll: true }); });
    run();
  }

  /* ---------------- speed (Big-O) widget ---------------- */
  function mountSpeed(host) {
    host.innerHTML = `<div class="speed">
      <div class="speed-top"><label for="spN">n = <b id="spNv"></b></label>
        <input type="range" id="spN" min="1" max="9" step="0.5" value="5" aria-label="Input size n (power of ten)">
        <div class="seg" role="group" aria-label="Language speed"><button data-r="1e8" aria-pressed="true">Java</button><button data-r="1e7" aria-pressed="false">Python</button></div></div>
      <div class="speed-rows" id="spRows"></div>
      <div class="speed-foot">Dashed line = 1 second. Bars use a log scale: each step to the right is 10 times slower. Rough speeds: 10<sup>8</sup> simple steps per second in Java, 10<sup>7</sup> in Python.</div></div>`;
    const rowsEl = $('#spRows', host), nIn = $('#spN', host), nv = $('#spNv', host);
    let rate = 1e8;
    const FUNCS = [
      ['O(log n)', n => Math.log2(n)], ['O(n)', n => n], ['O(n log n)', n => n * Math.log2(n)],
      ['O(n²)', n => n * n], ['O(n³)', n => n * n * n], ['O(2ⁿ)', n => (n > 1000 ? Infinity : Math.pow(2, n))]
    ];
    const LO = -9, HI = 5;
    const pos = t => Math.max(0, Math.min(100, (Math.log10(Math.max(t, 1e-12)) - LO) / (HI - LO) * 100));
    function human(t) {
      if (!isFinite(t) || t > 3.15e9) return 'centuries';
      if (t < 1e-3) return 'under 1 ms';
      if (t < 1) return Math.round(t * 1000) + ' ms';
      if (t < 60) return t.toFixed(t < 10 ? 1 : 0) + ' s';
      if (t < 3600) return Math.round(t / 60) + ' min';
      if (t < 86400) return Math.round(t / 3600) + ' hours';
      if (t < 3.15e7) return Math.round(t / 86400) + ' days';
      return Math.round(t / 3.15e7) + ' years';
    }
    function draw() {
      const n = Math.round(Math.pow(10, Number(nIn.value)));
      nv.textContent = n.toLocaleString('en-IN') + ' (10' + toSup(nIn.value) + ')';
      rowsEl.innerHTML = FUNCS.map(([name, f]) => {
        const ops = f(n), t = ops / rate;
        const v = t <= 0.5 ? ['ok', 'Fast'] : t <= 2 ? ['warn', 'Risky'] : ['bad', 'TLE'];
        return `<div class="srow" title="${name}: about ${isFinite(ops) ? ops.toExponential(1) : 'too many'} steps, ${human(t)}">
          <span class="nm">${name}</span>
          <span class="track"><i style="width:${pos(t)}%"></i><span class="limit" style="left:${pos(1)}%"></span></span>
          <span class="tm">${human(t)} <span class="verdict ${v[0]}">${v[1]}</span></span></div>`;
      }).join('');
    }
    function toSup(v) { const map = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '.': '·' }; return String(v).split('').map(c => map[c] || c).join(''); }
    nIn.addEventListener('input', draw);
    $$('.seg button', host).forEach(b => b.addEventListener('click', () => {
      rate = Number(b.dataset.r);
      $$('.seg button', host).forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      draw();
    }));
    draw();
  }

  /* ---------------- mount dynamic bits inside a rendered view ---------------- */
  function mount(root, codeSrc) {
    $$('[data-code]', root).forEach(h => {
      const ref = h.dataset.code;
      const src = ref ? (C[ref] && C[ref].code) || (P[ref] && P[ref].code) : codeSrc;
      h.replaceWith(codeBlock(src));
    });
    $$('[data-alt]', root).forEach(h => {
      const alt = codeSrc && codeSrc.alts && codeSrc.alts[Number(h.dataset.alt) - 1];
      h.replaceWith(alt ? codeBlock(alt) : el('<p class="muted">This code is missing.</p>'));
    });
    $$('[data-brute]', root).forEach(h => {
      const b = codeSrc && codeSrc.brute;
      h.replaceWith(b ? codeBlock(b) : el('<p class="muted">This code is missing.</p>'));
    });
    $$('[data-tracer]', root).forEach(mountPlayer);
    $$('[data-widget="speed"]', root).forEach(mountSpeed);
    $$('svg[role="img"]', root).forEach(svg => {
      const vb = (svg.getAttribute('viewBox') || '').split(/\s+/).map(Number);
      if (vb[2] >= 460 && !svg.parentElement.classList.contains('svg-scroll')) { const w = document.createElement('div'); w.className = 'svg-scroll'; svg.replaceWith(w); w.appendChild(svg); }
    });
    $$('a[href^="http"]', root).forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  }


  /* ---------------- in-page code editor: write, run on the examples, check all ---------------- */
  // Code runs on the free public Judge0 CE server (Java 17, Python 3.13). Drafts stay in this browser.
  const IDE_KEY = 'infy-ide-v1';
  const JUDGE0 = 'https://ce.judge0.com/submissions?base64_encoded=true&wait=true&fields=stdout,stderr,compile_output,status,time,message';
  const JUDGE_LANG = { java: 91, python: 109 };
  function ideDrafts() { try { return JSON.parse(localStorage.getItem(IDE_KEY) || '{}'); } catch (e) { return {}; } }
  function ideSave(id, lang, code) {
    try { const all = ideDrafts(); all[id] = Object.assign({}, all[id], { [lang]: code }); localStorage.setItem(IDE_KEY, JSON.stringify(all)); } catch (e) { /* storage blocked */ }
  }
  const toB64 = s => { const bytes = new TextEncoder().encode(s); let bin = ''; bytes.forEach(b => { bin += String.fromCharCode(b); }); return btoa(bin); };
  const fromB64 = s => { if (!s) return ''; const bin = atob(s); return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))); };
  const sameOutput = (a, b) => a.replace(/\s+$/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n') === b.replace(/\s+$/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n');
  async function runCode(lang, code, stdin) {
    let res;
    try {
      res = await fetch(JUDGE0, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language_id: JUDGE_LANG[lang], source_code: toB64(code), stdin: toB64(stdin), cpu_time_limit: 5 }) });
    } catch (e) { throw new Error('Could not reach the code runner. It needs internet. You can still copy the code into a compiler app.'); }
    if (res.status === 429) throw new Error('Too many runs in a short time. Wait a minute and try again.');
    if (!res.ok) throw new Error('The code runner did not answer (error ' + res.status + '). Try again later, or copy the code into a compiler app.');
    const j = await res.json();
    return { id: j.status ? j.status.id : 0, status: j.status ? j.status.description : 'Unknown', stdout: fromB64(j.stdout), stderr: fromB64(j.stderr),
      compile: fromB64(j.compile_output), message: fromB64(j.message), time: j.time };
  }
  function ideExamples(p, questionSection) {
    const list = [];
    $$('.sample', questionSection).forEach((s, k) => {
      const pres = $$('pre', s);
      if (pres.length === 2) list.push({ name: k === 0 ? 'Sample' : 'Example ' + (k + 1), input: pres[0].textContent.trim() + '\n', output: pres[1].textContent.trim() });
    });
    const seen = new Set(list.map(x => x.input.trim()));
    (p.tests || []).forEach(([i, o]) => { if (!seen.has(i.trim())) { seen.add(i.trim()); list.push({ name: 'Hidden test ' + (list.length - $$('.sample', questionSection).length + 1), input: i.trim() + '\n', output: o.trim(), hidden: true }); } });
    return list;
  }
  function mountIde(p, questionSection) {
    const box = document.createElement('section');
    box.className = 'part try-first';
    const examples = ideExamples(p, questionSection);
    const shown = examples.filter(x => !x.hidden);
    box.innerHTML = `<h3>Try it yourself</h3>
      <p>Write your solution here. The input is already read for you; write your logic in <code>solve()</code>. Run it on the examples, then press <b>Check all examples</b>.</p>
      <div class="ide">
        <div class="ide-bar"><span class="ide-lang"></span><span class="ide-tools"><button type="button" class="btn small ghost" data-act="copy">Copy</button><button type="button" class="btn small ghost" data-act="reset">Reset to starter</button></span></div>
        <textarea class="ide-code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Your code"></textarea>
        <div class="ide-input-head"><span>Input</span><span class="ide-pick">${shown.map((x, k) => `<button type="button" class="chip-btn" data-ex="${k}">${esc(x.name)}</button>`).join('')}</span></div>
        <textarea class="ide-stdin" rows="3" spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="Input for your program"></textarea>
        <div class="ide-row"><button type="button" class="btn small" data-act="run">Run</button><button type="button" class="btn small ghost" data-act="check">Check all examples</button><span class="ide-status" aria-live="polite"></span></div>
        <div class="ide-out" hidden></div>
        <p class="ide-note">Runs on the free Judge0 server, so it needs internet, and your code is sent there to run. Keep the Java class name <code>Main</code>. Your code is saved on this device.</p>
      </div>`;
    const code = $('.ide-code', box), stdin = $('.ide-stdin', box), out = $('.ide-out', box), status = $('.ide-status', box), langLabel = $('.ide-lang', box);
    let lang = store.lang === 'java' ? 'java' : 'python';
    const starter = l => (p.code.starter && p.code.starter[l]) || '';
    function load() {
      lang = store.lang === 'java' ? 'java' : 'python';
      code.value = (ideDrafts()[p.id] || {})[lang] || starter(lang);
      langLabel.textContent = lang === 'java' ? 'Java (Scanner)' : 'Python';
    }
    load();
    if (shown[0]) stdin.value = shown[0].input;
    document.addEventListener('langchange', () => { if (box.isConnected) load(); });
    code.addEventListener('input', () => ideSave(p.id, lang, code.value));
    code.addEventListener('keydown', e => {   // Tab inserts spaces; Enter keeps the indentation
      const start = code.selectionStart, end = code.selectionEnd, v = code.value;
      if (e.key === 'Tab') {
        e.preventDefault();
        code.value = v.slice(0, start) + '    ' + v.slice(end);
        code.selectionStart = code.selectionEnd = start + 4;
        ideSave(p.id, lang, code.value);
      } else if (e.key === 'Enter') {
        const lineStart = v.lastIndexOf('\n', start - 1) + 1;
        const line = v.slice(lineStart, start);
        let indent = (line.match(/^[ \t]*/) || [''])[0];
        if (/[{:(\[]\s*$/.test(line)) indent += '    ';
        e.preventDefault();
        code.value = v.slice(0, start) + '\n' + indent + v.slice(end);
        code.selectionStart = code.selectionEnd = start + 1 + indent.length;
        ideSave(p.id, lang, code.value);
      }
    });
    $$('[data-ex]', box).forEach(b => b.addEventListener('click', () => { stdin.value = shown[Number(b.dataset.ex)].input; }));
    $('[data-act="reset"]', box).addEventListener('click', () => {
      if (!confirm('Replace your code with the starter code? Your current code will be lost.')) return;
      code.value = starter(lang); ideSave(p.id, lang, code.value);
    });
    $('[data-act="copy"]', box).addEventListener('click', ev => {
      const btn = ev.currentTarget;
      const done = ok => { btn.textContent = ok ? 'Copied' : 'Select and copy'; setTimeout(() => { btn.textContent = 'Copy'; }, 1600); };
      try { navigator.clipboard.writeText(code.value).then(() => done(true), () => { code.select(); done(false); }); } catch (e) { code.select(); done(false); }
    });
    function problemText(r) {
      if (r.id === 6) return { title: 'Your code does not compile', body: r.compile || r.message };
      if (r.id === 5) return { title: 'Too slow: it ran past the time limit', body: 'Check for a loop that never ends, or a solution that is too slow for the input size.' };
      if (r.id >= 7 && r.id <= 12) return { title: 'Your program crashed: ' + r.status, body: r.stderr || r.message };
      if (r.id !== 3 && r.id !== 4) return { title: 'The runner said: ' + r.status, body: r.message || r.stderr };
      return null;
    }
    const busy = on => { $$('[data-act="run"], [data-act="check"]', box).forEach(b => { b.disabled = on; }); };
    $('[data-act="run"]', box).addEventListener('click', async () => {
      busy(true); status.textContent = 'Running…'; out.hidden = true;
      try {
        const r = await runCode(lang, code.value, stdin.value);
        const bad = problemText(r);
        const match = shown.find(x => x.input.trim() === stdin.value.trim());
        let verdict = '';
        if (!bad && match) verdict = sameOutput(r.stdout, match.output)
          ? `<p class="ide-pass">Matches the expected output of the ${esc(match.name.toLowerCase())}.</p>`
          : `<p class="ide-fail">Expected <code>${esc(match.output)}</code> for the ${esc(match.name.toLowerCase())}.</p>`;
        out.innerHTML = bad ? `<p class="ide-fail"><b>${esc(bad.title)}</b></p><pre>${esc(bad.body || '')}</pre>`
          : `<p class="muted">Output${r.time ? ` (in ${esc(r.time)} s)` : ''}:</p><pre>${esc(r.stdout || '(nothing was printed)')}</pre>${r.stderr ? `<p class="muted">Error output:</p><pre>${esc(r.stderr)}</pre>` : ''}${verdict}`;
        out.hidden = false; status.textContent = '';
      } catch (e) { out.innerHTML = `<p class="ide-fail">${esc(e.message)}</p>`; out.hidden = false; status.textContent = ''; }
      busy(false);
    });
    $('[data-act="check"]', box).addEventListener('click', async () => {
      busy(true); out.hidden = false;
      const rows = [];
      let passed = 0, stop = '';
      for (let k = 0; k < examples.length; k++) {
        status.textContent = `Running ${k + 1} of ${examples.length}…`;
        try {
          const ex = examples[k];
          const r = await runCode(lang, code.value, ex.input);
          const bad = problemText(r);
          if (bad && r.id === 6) { stop = `<p class="ide-fail"><b>${esc(bad.title)}</b></p><pre>${esc(bad.body || '')}</pre>`; break; }
          const ok = !bad && sameOutput(r.stdout, ex.output);
          if (ok) passed++;
          rows.push(`<tr><td>${esc(ex.name)}</td><td><pre>${esc(ex.input.trim())}</pre></td><td><pre>${esc(ex.output)}</pre></td><td><pre>${esc(bad ? bad.title : (r.stdout.trim() || '(nothing)'))}</pre></td><td class="${ok ? 'ide-pass' : 'ide-fail'}">${ok ? 'Pass' : 'Fail'}</td></tr>`);
        } catch (e) { stop = `<p class="ide-fail">${esc(e.message)}</p>`; break; }
      }
      status.textContent = '';
      out.innerHTML = stop || `<p class="${passed === examples.length ? 'ide-pass' : 'ide-fail'}"><b>${passed} of ${examples.length} passed.</b>${passed === examples.length ? ' Your code is right on every example and hidden test we have. Compare it with the solution next.' : ' Look at the first failing row: run that input on paper.'}</p>
        <div class="ide-table"><table class="mini"><tr><th>Test</th><th>Input</th><th>Expected</th><th>Your output</th><th></th></tr>${rows.join('')}</table></div>`;
      busy(false);
    });
    box._code = () => code.value;
    return box;
  }

  /* ---------------- views ---------------- */
  function viewHome() {
    const f = fromTpl('tpl-home');
    const solved = problems.filter(p => store.solved[p.id]);
    const byD = d => problems.filter(p => p.difficulty === d);
    const meter = (label, a, b) => `<div class="meter"><div class="row"><span>${label}</span><b>${a}<span class="muted" style="font-size:.9rem"> / ${b}</span></b></div><div class="track"><i style="width:${b ? Math.round(a / b * 100) : 0}%"></i></div></div>`;
    const days = PLAN.length, daysDone = PLAN.filter(d => store.plan[d.day]).length;
    $('#homeProgress', f).innerHTML = `<div class="pg two">${meter('Plan days done', daysDone, days) + meter('Problems solved', solved.length, problems.length)}</div>
      <div class="pg three">${['Easy', 'Medium', 'Hard'].map(d => meter(d + ' solved', byD(d).filter(p => store.solved[p.id]).length, byD(d).length)).join('')}</div>`;
    const rv = revisitCount();
    if (rv) $('#homeProgress', f).insertAdjacentHTML('beforeend', `<p class="rv-home"><a href="#revisit">${rv} question${rv === 1 ? '' : 's'} in your revisit list</a></p>`);
    $('#homeReported', f).innerHTML = problems.filter(isInfy).slice(0, 8).map(problemRow).join('');
    return f;
  }
  function viewStatic(id) { return () => fromTpl('tpl-' + id); }

  /* ---------------- Python & Java cheat sheet ---------------- */
  function snippet(it, only) {
    const wrap = document.createElement('div');
    wrap.className = 'code snip';
    wrap.innerHTML = LANGS.filter(([k]) => !only || k === only).map(([k]) =>
      `<pre data-l="${k}"><code class="language-${k}">${esc(k === 'python' ? it.py : it.java)}</code></pre>`).join('');
    if (window.hljs) $$('pre code', wrap).forEach(c => { try { window.hljs.highlightElement(c); } catch (e) { /* plain */ } });
    if (!only) showCodeLang(wrap);
    return wrap;
  }
  function viewCheatsheet(only) {
    const CS = window.CHEATSHEET || [];
    const name = only ? (LANGS.find(([k]) => k === only) || [only, only])[1] : '';
    const f = el(`<div class="page"><div class="head"><div class="eyebrow">Exam day</div><h1>${only ? esc(name) + ' cheat sheet' : 'Python &amp; Java cheat sheet'}</h1>
      <p class="lead">The everyday lines an exam solution needs, for when there is no autocomplete to help you. ${only ? '' : 'The Py / Java switch at the top changes the language. '}Every snippet here was run before publishing.</p></div>
      ${only === 'python' ? '' : '<div class="callout note"><b>Java</b> Every Java snippet assumes these two lines at the top of the file: <code>import java.util.*;</code> and <code>import java.io.*;</code>. Methods marked <code>static</code> go inside <code>public class Main</code>, next to <code>main</code>.</div>'}
      ${CS.map((g, gi) => `<section class="part"><h3>${esc(g.group)}</h3>${g.note ? `<p>${esc(g.note)}</p>` : ''}
        <div class="cs-list">${g.items.map((it, ii) => `<div class="cs-row"><div class="cs-t"><b>${esc(it.t)}</b>${it.tip && (!only || !it.tipLang || it.tipLang === only) ? `<p class="cs-tip"${it.tipLang && !only ? ` data-tl="${it.tipLang}"` : ''}>${it.tip}</p>` : ''}</div><div class="cs-code" data-cs="${gi}:${ii}"></div></div>`).join('')}</div></section>`).join('')}</div>`);
    $$('[data-cs]', f).forEach(h => { const [gi, ii] = h.dataset.cs.split(':').map(Number); h.appendChild(snippet(CS[gi].items[ii], only)); });
    return f;
  }

  /* ---------------- quick revision: every pattern and problem on one page ---------------- */
  const SPEED = [['10 – 11', 'O(n!)', 'try every order'], ['20 – 25', 'O(2ⁿ)', 'every subset, backtracking'],
    ['100 – 500', 'O(n³)', 'three nested loops, small 3D DP'], ['1,000 – 5,000', 'O(n²)', 'two nested loops, 2D DP'],
    ['10⁵ – 10⁶', 'O(n log n) or O(n)', 'sort, hash map, prefix sums, two pointers, sliding window, greedy'],
    ['10⁹ – 10¹⁸', 'O(log n) or O(1)', 'a maths formula, binary search on the answer, bit tricks']];
  const OPS = {
    python: [
      ['a.append(x), a.pop()', 'O(1)', ''],
      ['a.insert(0, x), a.pop(0)', 'O(n)', 'Use collections.deque: appendleft and popleft are O(1).'],
      ['x in a  (a is a list)', 'O(n)', 'Turn it into a set first if you check many times.'],
      ['x in s, d[k], d[k] = v, d.get(k, 0)  (set or dict)', 'O(1) on average', ''],
      ['a.sort(), sorted(a)', 'O(n log n)', ''],
      ['heapq.heappush(h, x), heapq.heappop(h)', 'O(log n)', 'h[0] is the smallest, O(1). heapq.heapify(a) is O(n).'],
      ['bisect.bisect_left(a, x)', 'O(log n)', 'a must be sorted.'],
      ['min(a), max(a), sum(a), a.count(x), a.index(x)', 'O(n)', 'Avoid calling them inside a loop over a.'],
      ['a[i:j], a[:], list(a)', 'O(size copied)', 'A slice is a copy.'],
      ['s += t inside a loop', 'O(n²) in total', 'Collect the pieces in a list, then "".join(parts): O(n).'],
      ['math.gcd(a, b), pow(b, e, m)', 'O(log)', 'Built-in gcd and fast modular power.']
    ],
    java: [
      ['list.add(x), list.get(i), list.set(i, x)  (ArrayList)', 'O(1)', 'add is O(1) on average.'],
      ['list.add(0, x), list.remove(0)', 'O(n)', 'Use ArrayDeque: addFirst and pollFirst are O(1).'],
      ['list.contains(x), list.indexOf(x)', 'O(n)', 'Use a HashSet if you check many times.'],
      ['set.contains(x), map.get(k), map.put(k, v), map.getOrDefault(k, 0)  (HashSet, HashMap)', 'O(1) on average', ''],
      ['TreeMap / TreeSet: get, put, floorKey, ceilingKey, first', 'O(log n)', 'Keeps the keys in sorted order.'],
      ['Arrays.sort(a), Collections.sort(list)', 'O(n log n)', ''],
      ['pq.offer(x), pq.poll()  (PriorityQueue)', 'O(log n)', 'pq.peek() is O(1). The smallest comes out first.'],
      ['Arrays.binarySearch(a, x)', 'O(log n)', 'a must be sorted.'],
      ['s.charAt(i), s.length()', 'O(1)', ''],
      ['s.substring(i, j), s.equals(t)', 'O(length)', 'Compare strings with equals, never with ==.'],
      ['s = s + t inside a loop', 'O(n²) in total', 'Use a StringBuilder and append: O(n) in total.']
    ]
  };
  const REV_TRAPS = [
    ['Read n in the limits first, and pick the plan from the speed table before you write code.'],
    ['Use long once a sum or product can pass about 2 × 10⁹. Ten thousand numbers of 10⁹ already reach 10¹³.', 'java'],
    ['Python integers never overflow, but huge ones get slow: take the modulo as you go.', 'python'],
    ['Take the modulo (often 1,000,000,007) after every addition and multiplication, not only at the end.'],
    ['Read all input at once with sys.stdin.read().split(). Calling input() 10⁵ times is slow.', 'python'],
    ['Read input with BufferedReader, not Scanner, when there are 10⁵ numbers or more.', 'java'],
    ['Recursion stops near 1,000 levels. Raise it with sys.setrecursionlimit, or use a loop or BFS.', 'python'],
    ['Very deep recursion (around 10⁴ to 10⁵ calls) can throw StackOverflowError. Prefer a loop or BFS.', 'java'],
    ['Off by one: a prefix array has n + 1 slots. Check every loop end on the sample by hand.'],
    ['The impossible case: print exactly what the statement asks for, often -1 or 0.'],
    ['Use // for whole-number division. A single / always gives a decimal.', 'python'],
    ['Compare strings with equals. == compares where they live in memory, not the letters.', 'java'],
    ['Print only the answer, in the exact format: no "Answer:", no extra spaces or blank lines.'],
    ['Stuck on a hard one? Submit the brute force. Every hidden test it passes earns marks.']
  ];
  function viewRevision(only) {
    const revItem = (name, ans) => `<div class="rev-item"><div class="rev-name">${name}</div><div class="rev-ans">${ans}</div>${only ? '' : '<button type="button" class="btn small ghost rev-show">Show the answer</button>'}</div>`;
    const cxLine = (t, s) => `<p class="rev-cx"><span>Time ${sup(t)}</span><span>Space ${sup(s)}</span></p>`;
    const pats = concepts.filter(c => c.revise && c.id !== 'complexity');
    const firstTopic = p => (p.topics || [])[0];
    const groups = [['Warm-up', problems.filter(p => !C[firstTopic(p)])]]
      .concat(concepts.map(c => [c.title, problems.filter(p => firstTopic(p) === c.id)]))
      .filter(([, ps]) => ps.length);
    const probItem = p => revItem(`<a href="#problem-${p.id}">${esc(p.title)}</a><span class="rev-lvl">${esc(p.difficulty)}${!only && store.solved[p.id] ? ' · solved' : ''}</span>`,
      `<p>${sup(p.revise || p.summary || '')}</p>${p.complexity && p.complexity.best ? cxLine(p.complexity.best.time, p.complexity.best.space) : ''}`);
    const langs = only ? [only] : LANGS.map(([k]) => k);
    const tl = k => only ? '' : ` data-tl="${k}"`;
    const f = el(`<div class="page"><div class="head"><div class="eyebrow">Exam day</div><h1>Quick revision</h1>
      <p class="lead">Every pattern and every problem on one page, each with its key idea, its time and its space. Read it in the last days before the exam${only ? '' : ', or turn on <b>Test me</b>, say each answer aloud, and then check it'}.</p></div>
      ${only ? '' : `<label class="toggle rev-toggle"><input type="checkbox" id="revTest" ${store.revTest ? 'checked' : ''}> Test me: hide the answers</label>`}
      <section class="part"><h3>1. Which speed fits the limits</h3>
        <p>Find the biggest n in the constraints. About 10<sup>8</sup> simple steps run in one second in Java (Python is roughly ten times slower).</p>
        <table class="mini"><tr><th>If n is up to</th><th>You can afford</th><th>Techniques that fit</th></tr>
        ${SPEED.map(([n, o, t]) => `<tr><td class="nowrap">${n}</td><td>${o.split(' or ').map(x => `<span class="cx-o">${x}</span>`).join(' or ')}</td><td>${t}</td></tr>`).join('')}</table></section>
      <section class="part"><h3>2. Patterns at a glance</h3>
        <div class="rev-list">${pats.map(c => revItem(`<a href="#concept-${c.id}">${esc(c.title)}</a>`,
          `<p><span class="muted">Clue words:</span> ${esc(c.revise.when)}</p><p>${esc(c.revise.idea)}</p>${cxLine(c.revise.time, c.revise.space)}`)).join('')}</div></section>
      <section class="part"><h3>3. Every problem in one line</h3>
        <p>Grouped by the main idea. The time and space are for the smart solution in the code.</p>
        ${groups.map(([g, ps]) => `<h4 class="rev-group">${esc(g)}</h4><div class="rev-list">${ps.map(probItem).join('')}</div>`).join('')}</section>
      <section class="part"><h3>4. What everyday operations cost</h3>
        ${langs.map(k => `<div${tl(k)}><table class="mini rev-ops"><tr><th>${k === 'python' ? 'Python' : 'Java'}</th><th>Cost</th></tr>
          ${OPS[k].map(([code, cost, note]) => `<tr><td><code>${esc(code)}</code>${note ? `<div class="muted rev-note">${esc(note)}</div>` : ''}</td><td class="cx-o">${esc(cost)}</td></tr>`).join('')}</table></div>`).join('')}</section>
      <section class="part"><h3>5. Last checks before you submit</h3>
        <ul class="traps">${REV_TRAPS.filter(([, l]) => !only || !l || l === only).map(([t, l]) => `<li${l ? tl(l) : ''}>${esc(t)}</li>`).join('')}</ul></section>
    </div>`);
    if (!only) {
      const lists = $$('.rev-list', f);
      const set = on => { lists.forEach(x => { x.classList.toggle('testing', on); $$('.rev-item', x).forEach(i => i.classList.remove('open')); }); };
      set(!!store.revTest);
      $('#revTest', f).addEventListener('change', e => { store.revTest = e.target.checked; save(); set(store.revTest); });
      $$('.rev-show', f).forEach(b => b.addEventListener('click', () => b.closest('.rev-item').classList.add('open')));
    }
    return f;
  }

  function viewBank() {
    const f = el(`<div class="page wide">
      <div class="head"><div class="eyebrow">Practise</div><h1>Problem bank</h1>
        <p class="lead">${problems.length} problems, each fully solved in Python and Java with a step player. ${problems.filter(isInfy).length} of them are reported from Infosys tests.</p></div>
      <div class="filters">
        <div class="seg" role="group" aria-label="Difficulty" id="fDiff"><button data-v="" aria-pressed="true">All</button><button data-v="Easy" aria-pressed="false">Easy</button><button data-v="Medium" aria-pressed="false">Medium</button><button data-v="Hard" aria-pressed="false">Hard</button></div>
        <select id="fTopic" aria-label="Topic"><option value="">All topics</option>${Object.keys(SHORT_TOPIC).filter(t => problems.some(p => (p.topics || []).includes(t))).map(t => `<option value="${t}">${esc(TOPIC[t] || SHORT_TOPIC[t])}</option>`).join('')}</select>
        <select id="fSrc" aria-label="Source"><option value="">Any source</option><option value="infy">Reported from Infosys</option><option value="classic">Classic</option></select>
        <select id="fStatus" aria-label="Status"><option value="">Solved or not</option><option value="todo">Not solved yet</option><option value="done">Solved</option><option value="revisit">In revisit list</option></select>
        <input type="search" id="fText" placeholder="Filter by name" aria-label="Filter by name">
      </div>
      <div class="plist" id="bankList"></div></div>`);
    const st = { d: '', t: '', s: '', st: '', q: '' };
    const list = $('#bankList', f);
    function draw() {
      const rows = problems.filter(p => (!st.d || p.difficulty === st.d)
        && (!st.t || (p.topics || []).includes(st.t))
        && (!st.s || (st.s === 'infy' ? isInfy(p) : p.source === 'classic'))
        && (!st.st || (st.st === 'revisit' ? isRevisit(p.id) : st.st === 'done' ? store.solved[p.id] : !store.solved[p.id]))
        && (!st.q || (p.title + ' ' + (p.summary || '')).toLowerCase().includes(st.q)));
      list.innerHTML = rows.length ? rows.map(problemRow).join('') : '<div class="empty">No problems match these filters. Clear one of them to see more.</div>';
    }
    $$('#fDiff button', f).forEach(b => b.addEventListener('click', () => {
      st.d = b.dataset.v; $$('#fDiff button', list.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); draw();
    }));
    $('#fTopic', f).addEventListener('change', e => { st.t = e.target.value; draw(); });
    $('#fSrc', f).addEventListener('change', e => { st.s = e.target.value; draw(); });
    $('#fStatus', f).addEventListener('change', e => { st.st = e.target.value; draw(); });
    $('#fText', f).addEventListener('input', e => { st.q = e.target.value.trim().toLowerCase(); draw(); });
    draw();
    return f;
  }

  /* ---------------- revisit list: questions the reader marked to try again ---------------- */
  function agoText(t) {
    const days = Math.floor((Date.now() - t) / 86400000);
    return days <= 0 ? 'today' : days === 1 ? 'yesterday' : days + ' days ago';
  }
  function viewRevisit() {
    const f = el(`<div class="page wide">
      <div class="head"><div class="eyebrow">Practise</div><h1>Revisit list</h1>
        <p class="lead">Questions you marked to look at again. Try each one fresh: read the question, write your code in the starter, and open the solution only after.</p></div>
      <div class="filters"><div class="seg" role="group" aria-label="Order" id="rvSort"><button data-v="new" aria-pressed="true">Newest first</button><button data-v="old" aria-pressed="false">Oldest first</button></div></div>
      <div class="plist" id="rvList"></div></div>`);
    let order = 'new';
    const list = $('#rvList', f);
    function draw() {
      const R = store.revisit || {};
      const ids = Object.keys(R).filter(id => P[id]).sort((a, b) => order === 'new' ? R[b].t - R[a].t : R[a].t - R[b].t);
      list.innerHTML = ids.length ? ids.map(id => {
        const p = P[id], r = R[id];
        return `<div class="prow rv-row">
          <span class="check ${store.solved[id] ? 'on' : ''}" aria-label="${store.solved[id] ? 'Solved' : 'Not solved yet'}"></span>
          <span><a class="t" href="#problem-${id}">${esc(p.title)}</a>
            <div class="s">${r.note ? '<b>Your note:</b> ' + esc(r.note) : esc(p.summary || '')}</div>
            <div class="s rv-when">Added ${agoText(r.t)}</div></span>
          <span class="meta">${diffPill(p.difficulty)}${topicPills(p.topics)}<button class="btn small ghost rv-remove" type="button" data-id="${id}" aria-label="Remove ${esc(p.title)} from the revisit list">Remove</button></span>
        </div>`;
      }).join('') : '<div class="empty">Nothing here yet. On any question, tap <b>Revisit later</b> and it shows up here.</div>';
      $$('.rv-remove', list).forEach(b => b.addEventListener('click', () => { delete store.revisit[b.dataset.id]; save(); renderRail(); draw(); }));
    }
    $$('#rvSort button', f).forEach(b => b.addEventListener('click', () => {
      order = b.dataset.v; $$('#rvSort button', list.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); draw();
    }));
    draw();
    return f;
  }

  /* ---------------- time and space (built from meta.complexity) ---------------- */
  function cxHtml(p) {
    const c = p.complexity;
    if (!c || !c.best) return '';
    const rows = [['Brute force', c.brute], ['A better way', c.better], ['Smart idea (the code above)', c.best]].filter(([, r]) => r);
    return `<section class="part cx-part"><h3>Time and space</h3>
      <table class="mini cx-table"><tr><th>Approach</th><th>Time</th><th>Space</th></tr>
      ${rows.map(([k, r], i) => `<tr${i === rows.length - 1 ? ' class="cx-best"' : ''}><td><span class="cx-k">${k}</span>${sup(r.idea || '')}</td><td class="cx-o">${sup(r.time)}</td><td class="cx-o">${sup(r.space)}</td></tr>`).join('')}</table>
      ${c.n ? `<p class="muted">Here ${sup(c.n)}. Space means the extra memory the program needs besides the input.</p>` : ''}
      ${c.timeWhy ? `<p><b>Why this time.</b> ${sup(c.timeWhy)}</p>` : ''}
      ${c.spaceWhy ? `<p><b>Why this space.</b> ${sup(c.spaceWhy)}</p>` : ''}
      ${c.feel ? `<p class="cx-feel"><b>In real numbers.</b> ${sup(c.feel)}</p>` : ''}
    </section>`;
  }
  function insertCx(root, p) {
    const html = cxHtml(p);
    if (!html) return;
    const code = $$('section.part', root).find(s => { const h = $('h3', s); return h && h.textContent.trim() === 'Code'; });
    const frag = el(html);
    if (code) code.after(frag); else root.appendChild(frag);
  }
  function problemHtml(p) {
    const t = document.createElement('template');
    t.innerHTML = p.html;
    insertCx(t.content, p);
    const d = document.createElement('div');
    d.appendChild(t.content);
    return d.innerHTML;
  }

  const PART_NAMES = { 'The question in simple words': 'Question', 'Understand it': 'Understand', 'Spot the pattern': 'Pattern', 'Brute force first': 'Brute force', 'The smart idea': 'Smart idea', 'Watch it run': 'Watch it run', 'Code': 'Code', 'Time and space': 'Time & space', 'Other ways to solve it': 'Other ways', 'Questions you might have': 'Questions', 'Traps to avoid': 'Traps' };

  /* ---------------- reading helpers: in-short card, folded side sections, reading time ---------------- */
  const SIDE_PROBLEM = ['Understand it', 'Other ways to solve it', 'Questions you might have', 'Traps to avoid'];
  const SIDE_CONCEPT = ['Clue words', 'Common mistakes', 'Variations you will meet', 'Questions you might have'];
  const readMins = html => Math.max(1, Math.round(String(html).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 180));
  function foldSides(root, titles) {
    $$('section.part', root).forEach(sec => {
      const h = $('h3', sec);
      const t = h ? h.textContent.trim() : '';
      if (!titles.includes(t) || $('details.fold', sec)) return;
      const d = document.createElement('details');
      d.className = 'fold';
      const n = $$('li', sec).length || $$('p > b:first-child', sec).length;
      const hint = t === 'Other ways to solve it' ? `${$$('[data-alt]', sec).length || n} more way${($$('[data-alt]', sec).length || n) === 1 ? '' : 's'}`
        : n ? `${n} short point${n === 1 ? '' : 's'}` : 'tap to open';
      const sum = document.createElement('summary');
      sum.innerHTML = `<span class="fold-t">${esc(t)}</span><span class="fold-hint">${esc(hint)}</span>`;
      d.appendChild(sum);
      while (h.nextSibling) d.appendChild(h.nextSibling);
      h.remove();
      sec.appendChild(d);
      sec.classList.add('folded');
    });
    $$('section.part', root).forEach(sec => { const h = $('h3', sec); if (h && h.textContent.trim() === 'The smart idea') sec.classList.add('main-idea'); });
  }
  function inShortProblem(p) {
    const cx = p.complexity || {};
    const best = cx.best || {}, brute = cx.brute || {};
    const speed = best.time ? `${brute.time ? `brute force <code>${sup(brute.time)}</code> → ` : ''}smart <code>${sup(best.time)}</code>${best.space ? `, extra space <code>${sup(best.space)}</code>` : ''}` : '';
    return `<div class="in-short">
      <div class="is-row is-sol"><span class="is-k">Idea</span><span>${sup(p.revise || p.summary || '')}</span></div>
      ${speed ? `<div class="is-row is-sol"><span class="is-k">Speed</span><span>${speed}</span></div>` : ''}
      <div class="is-row"><span class="is-k">Pattern</span><span>${topicPills(p.topics, true)}</span></div>
      <div class="is-row is-practice"><span class="is-k">Your turn</span><span>The idea and speed are hidden until you open the solution.</span></div>
    </div>`;
  }
  function inShortConcept(c) {
    const r = c.revise || {};
    return `<div class="in-short">
      ${r.when ? `<div class="is-row"><span class="is-k">Use it when</span><span>${esc(r.when)}</span></div>` : ''}
      ${r.idea ? `<div class="is-row"><span class="is-k">Idea</span><span>${sup(r.idea)}</span></div>` : ''}
      ${r.time ? `<div class="is-row"><span class="is-k">Speed</span><span>time <code>${sup(r.time)}</code>${r.space ? `, extra space <code>${sup(r.space)}</code>` : ''}</span></div>` : ''}
    </div>`;
  }

  /* plain text of page sections, and the code in the reader's language, for the AI coach */
  function partText(list) {
    return list.map(sec => {
      const c = sec.cloneNode(true);
      $$('svg, .player, [data-tracer], [data-code], .coach', c).forEach(x => x.remove());
      return c.textContent.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
    }).join('\n\n');
  }
  function codeFor(code) {
    if (!code) return '';
    if (store.lang === 'java') return (code.javasc && store.javaIO !== 'br' ? code.javasc : code.java) || '';
    return code.python || '';
  }
  const langName = () => (store.lang === 'java' ? 'Java' : 'Python');
  function viewProblem(id, ctx) {
    const p = P[id];
    if (!p) return notFound();
    const i = problems.indexOf(p);
    const prev = problems[i - 1], next = problems[i + 1];
    const planDay = ctx && Number(ctx.get('plan')) || 0;
    const planNav = planDay ? planPager('problem', id, planDay) : null;
    const f = el(`<div class="page">
      <div class="p-head">
        <div class="crumbs">${planDay ? `<a href="#plan">21-day plan</a><span>/</span><span>Day ${planDay}</span>` : '<a href="#problems">Problem bank</a>'}<span>/</span><span>${esc(p.title)}</span></div>
        <h1>${esc(p.title)}</h1>
        <div class="chips">${diffPill(p.difficulty)}${topicPills(p.topics, true)}${srcPill(p.source)}</div>
        ${p.sourceNote ? `<p class="src-note">${esc(p.sourceNote)}</p>` : ''}
        <div class="p-actions">
          <button class="btn small js-solved ${store.solved[id] ? '' : 'ghost'}" id="solvedBtn" type="button" aria-pressed="${store.solved[id] ? 'true' : 'false'}">${store.solved[id] ? 'Solved' : 'Mark as solved'}</button>
          <button class="btn small js-revisit ${isRevisit(id) ? 'rv-on' : 'ghost'}" id="revisitBtn" type="button" aria-pressed="${isRevisit(id) ? 'true' : 'false'}">${isRevisit(id) ? 'In revisit list' : 'Revisit later'}</button>
          <label class="toggle"><input type="checkbox" id="practiceToggle" ${store.practice ? 'checked' : ''}> Hide the solution until I try</label>
        </div>
        <div class="rv-note" id="revisitNote" ${isRevisit(id) ? '' : 'hidden'}><input type="text" id="revisitText" maxlength="140" placeholder="Why revisit? (optional) e.g. forgot when to shrink the window" aria-label="Note for the revisit list (optional)" value="${esc((store.revisit[id] || {}).note || '')}"><a href="#revisit">See the list</a></div>
      </div>
      ${inShortProblem(p)}
      <div class="jump" id="jump"></div>
      <div class="p-body">${problemHtml(p)}</div>
      ${p.practice && p.practice.length ? `<section class="part"><h3>More practice like this</h3><ul>${p.practice.map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a></li>`).join('')}</ul></section>` : ''}
      ${NOTES.box('infy:' + id, p.title, 'problem-' + id)}
      <div class="p-end"><span class="p-end-t">Done with this question?</span>
        <button class="btn small js-solved ${store.solved[id] ? '' : 'ghost'}" type="button" aria-pressed="${store.solved[id] ? 'true' : 'false'}">${store.solved[id] ? 'Solved' : 'Mark as solved'}</button>
        <button class="btn small js-revisit ${isRevisit(id) ? 'rv-on' : 'ghost'}" type="button" aria-pressed="${isRevisit(id) ? 'true' : 'false'}">${isRevisit(id) ? 'In revisit list' : 'Revisit later'}</button></div>
      ${planNav || `<nav class="pager" aria-label="Other problems">
        ${prev ? `<a href="#problem-${prev.id}"><small>Previous</small><span>${esc(prev.title)}</span></a>` : '<span></span>'}
        ${next ? `<a class="next" href="#problem-${next.id}"><small>Next</small><span>${esc(next.title)}</span></a>` : ''}
      </nav>`}</div>`);
    const body = $('.p-body', f);
    body.style.display = 'flex'; body.style.flexDirection = 'column'; body.style.gap = '28px';
    const parts = $$('section.part', body);
    if (parts[0] && $('mark.clue', parts[0])) {
      const h = $('h3', parts[0]);
      const legend = el(`<p class="clue-legend"><span>Underlined words are <b>clue words</b>: they point to the pattern. Tap one to see what it suggests.</span>
        <label class="toggle"><input type="checkbox" class="clue-switch" ${store.clues === false ? '' : 'checked'}> Show clues</label></p>`);
      if (h) h.after(legend); else parts[0].prepend(legend);
      $('.clue-switch', parts[0]).addEventListener('change', e => { store.clues = e.target.checked; save(); applyClues(); });
    }
    $('#jump', f).innerHTML = parts.map((s, k) => { const h = $('h3', s); const t = h ? h.textContent.trim() : 'Part ' + (k + 1); return `<button type="button" data-k="${k}">${esc(PART_NAMES[t] || t)}</button>`; }).join('');
    $$('#jump button', f).forEach(b => b.addEventListener('click', () => {
      const s = $$('.p-body section.part', main)[Number(b.dataset.k)];
      if (s) { s.hidden = false; const d = $('details.fold', s); if (d) d.open = true; s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }));
    // practice mode: hide parts from "Brute force" onwards behind one button
    const gate = document.createElement('div');
    gate.className = 'hide-sol';
    gate.innerHTML = '<b>Your turn first.</b><span class="muted">Try the brute force and the smart idea on paper. When you are ready, open the solution.</span><button class="btn small" type="button">Show the solution</button>';
    function applyPractice() {
      const on = store.practice && !p._revealed;
      parts.forEach((s, k) => { if (k >= 3) s.hidden = on; });
      gate.hidden = !on;
      const card = $('.in-short', f.firstElementChild || f) || $('.in-short', main); if (card) card.classList.toggle('practising', on);
      const ex = $('.coach-explain', body); if (ex) ex.hidden = on;
    }
    if (parts[3]) parts[3].before(gate);
    // "Try it yourself": starter code (input format in a comment, input already read, empty solve())
    let ideBox = null;
    if (p.code && p.code.starter) {
      ideBox = mountIde(p, parts[0]);
      if (parts[3]) gate.before(ideBox); else body.appendChild(ideBox);
    }
    if (window.AICOACH) {
      const testsText = (p.tests || []).map(([i, o], k) => `Test ${k + 1} input:\n${i.trim()}\nExpected output:\n${o.trim()}`).join('\n\n');
      const coachBox = AICOACH.panel({
        mode: 'coach', title: 'Check with AI', setupHref: '#ai-helper', codeCheck: true, draftKey: 'infy:' + id,
        codeSource: () => (ideBox ? ideBox._code() : ''),
        texts: {
          coach: { intro: 'Describe your idea in plain words before you open the solution. The AI tells you if you are heading the right way, without giving the answer away. Needs internet and your free key.',
            placeholder: 'For example: I will count each number in a map, then for each x look for k - x. It should be O(n).', button: 'Am I on the right track?' },
          code: { intro: 'Your code from the editor above is filled in (or paste any code). The AI traces it on the sample and a few hidden tests, then points to bugs, overflow, edge cases and speed, without pasting the answer. Needs internet and your free key.',
            placeholder: 'Paste your full Java or Python code here.', button: 'Check my code' }
        },
        context: () => ({ task: p.title + '\n\n' + partText(parts.slice(0, 3)), reference: (testsText ? 'Small tests:\n' + testsText + '\n\n' : '') + 'Reference code:\n' + codeFor(p.code) + '\n\nExplanation:\n' + partText(parts.slice(3)), extra: 'The student codes in ' + langName() + '.' })
      });
      if (parts[3]) gate.before(coachBox); else body.appendChild(coachBox);
      body.appendChild(AICOACH.panel({
        mode: 'explain', cls: 'coach-explain', title: 'Stuck on the solution? Ask the AI', taskLimit: 9000, setupHref: '#ai-helper',
        intro: 'Ask about any step or line you do not understand. Needs internet and your free key.',
        placeholder: 'For example: why do we add seen[need] before putting x in the map?', button: 'Explain',
        context: () => ({ task: p.title + '\n\n' + partText(parts) + '\n\nSolution code (' + langName() + '):\n' + codeFor(p.code) })
      }));
    }
    $('button', gate).addEventListener('click', () => { p._revealed = true; applyPractice(); });
    $('#practiceToggle', f).addEventListener('change', e => { store.practice = e.target.checked; p._revealed = false; save(); applyPractice(); });
    applyPractice();
    // "Mark as solved" and "Revisit later" sit at the top and at the end of the page; both copies stay in step
    const solvedBtns = $$('.js-solved', f), revBtns = $$('.js-revisit', f);
    const rvNote = $('#revisitNote', f), rvText = $('#revisitText', f);
    function paintActions() {
      const sv = !!store.solved[id], rv = isRevisit(id);
      solvedBtns.forEach(b => { b.textContent = sv ? 'Solved' : 'Mark as solved'; b.classList.toggle('ghost', !sv); b.setAttribute('aria-pressed', sv ? 'true' : 'false'); });
      revBtns.forEach(b => { b.textContent = rv ? 'In revisit list' : 'Revisit later'; b.classList.toggle('ghost', !rv); b.classList.toggle('rv-on', rv); b.setAttribute('aria-pressed', rv ? 'true' : 'false'); });
      rvNote.hidden = !rv;
    }
    solvedBtns.forEach(b => b.addEventListener('click', () => {
      store.solved[id] = !store.solved[id]; if (!store.solved[id]) delete store.solved[id]; save();
      paintActions(); renderRail();
    }));
    revBtns.forEach(b => b.addEventListener('click', () => {
      if (!store.revisit) store.revisit = {};
      if (store.revisit[id]) delete store.revisit[id]; else store.revisit[id] = { t: Date.now(), note: rvText.value.trim() };
      save(); paintActions(); renderRail();
    }));
    rvText.addEventListener('input', () => { if (store.revisit[id]) { store.revisit[id].note = rvText.value.slice(0, 140); save(); } });
    foldSides(body, SIDE_PROBLEM);
    const meta = $('.p-head .chips', f); if (meta) meta.insertAdjacentHTML('beforeend', `<span class="pill read-time">about ${readMins(p.html)} min read</span>`);
    f._codeSrc = p.code;
    return f;
  }

  function viewConcept(id, ctx) {
    const c = C[id];
    if (!c) return notFound();
    const related = problems.filter(p => (p.topics || []).includes(id));
    const learn = concepts;
    const i = learn.indexOf(c), prev = learn[i - 1], next = learn[i + 1];
    const planDay = ctx && Number(ctx.get('plan')) || 0;
    const planNav = planDay ? planPager('concept', id, planDay) : null;
    const f = el(`<div class="page">
      <div class="head"><div class="crumbs">${planDay ? `<a href="#plan">21-day plan</a><span>/</span><span>Day ${planDay}</span>` : '<span>Concepts</span>'}<span>/</span><span>${esc(c.title)}</span></div>
        <h1>${esc(c.title)}</h1><p class="lead">${esc(c.short || '')}</p></div>
      ${inShortConcept(c)}
      <div class="c-body" style="display:flex;flex-direction:column;gap:28px">${c.html}</div>
      ${related.length ? `<section class="part"><h3>Practise it here</h3><div class="plist">${related.map(problemRow).join('')}</div></section>` : ''}
      ${NOTES.box('infy:concept-' + c.id, c.title, 'concept-' + c.id)}
      ${planNav || `<nav class="pager" aria-label="Other concepts">
        ${prev ? `<a href="#concept-${prev.id}"><small>Previous concept</small><span>${esc(prev.title)}</span></a>` : '<span></span>'}
        ${next ? `<a class="next" href="#concept-${next.id}"><small>Next concept</small><span>${esc(next.title)}</span></a>` : ''}
      </nav>`}</div>`);
    const cb = $('.c-body', f);
    if (window.AICOACH && cb) {
      const secs = $$('section.part', cb);
      cb.appendChild(AICOACH.panel({
        mode: 'explain', title: 'Stuck? Ask the AI about this concept', taskLimit: 9000, setupHref: '#ai-helper',
        intro: 'Ask about any step, picture or line of code here. Needs internet and your free key.',
        placeholder: 'For example: why does the window shrink from the left?', button: 'Explain',
        context: () => ({ task: c.title + '\n\n' + partText(secs) + '\n\nTemplate code (' + langName() + '):\n' + codeFor(c.code) })
      }));
    }
    foldSides($('.c-body', f), SIDE_CONCEPT);
    const lead = $('.head .lead', f); if (lead) lead.insertAdjacentHTML('afterend', `<div class="chips"><span class="pill read-time">about ${readMins(c.html)} min read</span></div>`);
    f._codeSrc = c.code;
    return f;
  }

  /* ---------------- pattern finder ---------------- */
  const PATTERNS = [
    { id: 'sliding-window', words: ['subarray', 'substring', 'contiguous', 'consecutive', 'window', 'longest', 'shortest', 'at most k', 'at most', 'in a row', 'continuous', 'stretch', 'segment'], why: 'A contiguous stretch with a limit. Grow the right end, shrink the left end.' },
    { id: 'prefix-sum', words: ['range sum', 'sum of elements', 'queries', 'from index', 'between', 'cumulative', 'running total', 'subarray sum', 'total of', 'suffix', 'prefix'], why: 'Many sums over ranges. Precompute running totals once, answer each range in O(1).' },
    { id: 'two-pointers', words: ['sorted', 'pair', 'two numbers', 'both ends', 'palindrome', 'target sum', 'merge', 'reverse', 'two elements', 'triplet'], why: 'Sorted data and pairs. Move a left and a right pointer towards each other.' },
    { id: 'binary-search', words: ['sorted', 'minimum possible', 'maximum possible', 'minimize the maximum', 'minimise the maximum', 'maximize the minimum', 'maximise the minimum', 'smallest value', 'first occurrence', 'last occurrence', 'search', 'at least', 'minimum days', 'minimum time'], why: 'If "is X enough?" has a yes/no answer that flips once, binary search on X.' },
    { id: 'sorting-greedy', words: ['any order', 'maximum number of', 'minimum number of', 'schedule', 'intervals', 'meetings', 'deadline', 'arrange', 'largest number', 'platform', 'earliest', 'overlap', 'trains', 'arrival', 'departure', 'activities', 'tasks', 'at most twice', 'cheapest'], why: 'Order is ours to choose. Sort by the right key and take the best item each time.' },
    { id: 'dp', words: ['number of ways', 'ways', 'minimum cost', 'maximum sum', 'maximum value', 'subsequence', 'partition', 'split into', 'modulo', '10^9+7', '1e9+7', '1000000007', 'knapsack', 'choices', 'either', 'longest increasing', 'count the number', 'boxes', 'exactly k'], why: 'Choices that affect later choices, or counting. Define dp[i] = best answer for the first i items.' },
    { id: 'stack', words: ['next greater', 'next smaller', 'previous greater', 'previous smaller', 'brackets', 'parentheses', 'balanced', 'nearest', 'stack', 'undo', 'histogram'], why: 'Each item needs the nearest bigger or smaller item. Keep a stack of candidates.' },
    { id: 'graphs', words: ['grid', 'matrix', 'island', 'connected', 'path', 'neighbour', 'neighbor', 'shortest', 'cities', 'roads', 'network', 'maze', 'cells', 'adjacent', 'nodes', 'edges', 'tree', 'reach', 'steps'], why: 'Things connected to things. Use BFS for fewest steps, DFS or BFS to explore regions.' },
    { id: 'bits', words: ['xor', 'bitwise', 'and of', 'or of', 'binary', 'power of two', 'power of 2', 'set bits', 'bits', ' & ', ' | '], why: 'XOR, AND, OR or powers of two. Look at each bit position separately.' },
    { id: 'hashing', words: ['frequency', 'duplicate', 'unique', 'distinct', 'anagram', 'occurs', 'appears', 'repeated', 'non-repeating', 'first non', 'count of each', 'same characters', 'rearrange'], why: 'Counting or "seen before?" questions. A hash map answers each lookup in O(1).' },
    { id: 'recursion', words: ['all possible', 'all subsets', 'all combinations', 'permutations', 'generate all', 'arrangements', 'n-queens', 'sudoku', 'backtrack', 'every possible'], why: 'List or try every option and n is small. Choose, explore, un-choose.' },
    { id: 'math', words: ['gcd', 'lcm', 'prime', 'divisible', 'divides', 'divisor', 'factor', 'base', 'digits', 'remainder', 'multiple', 'factorial', 'modulo'], why: 'Divisibility, digits or bases. A formula usually beats a loop.' }
  ];
  const EXAMPLES = [
    ['Longest vacation', 'Andy has a vacation of N days. On M of those days he has obligations he cannot skip, given as a list of day numbers. He is allowed to cancel at most K obligations. Find the maximum number of consecutive days he can enjoy without any obligation.\nConstraints: 1 <= N <= 10^6, 1 <= K <= 2*10^6'],
    ['Gift boxes', 'You have N gifts in a row, each with a type. Pack them into exactly K boxes so that each box contains a contiguous segment of gifts. The value of a box is the number of distinct types inside it. Maximise the total value.\nConstraints: 1 <= K <= N <= 35000'],
    ['Count the chains', 'Count the number of arrays of length K whose elements are between 1 and N such that every element divides the next one. Print the answer modulo 10^9+7.\nConstraints: 1 <= N, K <= 2000'],
    ['Islands', 'You are given a grid of R rows and C columns. Each cell is land (1) or water (0). An island is a group of land cells connected up, down, left or right. Count the number of islands.'],
    ['Maximum xor-sum', 'Given an array A of N integers and an integer K, choose x such that 0 <= x <= K and the sum of (x XOR A[i]) over all i is as large as possible. Print that maximum sum.\nConstraints: 1 <= N <= 10^5, 0 <= K, A[i] <= 10^9']
  ];
  function analyze(text) {
    const low = text.toLowerCase();
    const hits = [];
    const scores = PATTERNS.map(p => {
      const found = [];
      p.words.forEach(w => {
        const re = new RegExp(/^[a-z0-9]/.test(w.trim()) ? '\\b' + w.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b' : w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
        let m;
        while ((m = re.exec(low))) { found.push(w.trim()); hits.push([m.index, m.index + m[0].length]); if (!m[0].length) re.lastIndex++; }
      });
      const uniq = Array.from(new Set(found));
      return { p, uniq, score: uniq.length + found.length * 0.25 };
    }).filter(s => s.score > 0).sort((a, b) => b.score - a.score);
    hits.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    let out = '', at = 0;
    hits.forEach(([s, e]) => { if (s < at) return; out += esc(text.slice(at, s)) + '<mark>' + esc(text.slice(s, e)) + '</mark>'; at = e; });
    out += esc(text.slice(at));
    // size hints
    const mags = [];
    const reExp = /(\d+(?:\.\d+)?)?\s*[*x×]?\s*10\s*(?:\^|\*\*)\s*(\d+)|(\d+)e(\d+)|\b(\d{4,})\b/gi;
    let m;
    while ((m = reExp.exec(text))) {
      let v = 0;
      if (m[2]) v = (m[1] ? Number(m[1]) : 1) * Math.pow(10, Number(m[2]));
      else if (m[4]) v = Number(m[3]) * Math.pow(10, Number(m[4]));
      else if (m[5]) v = Number(m[5]);
      if (v && v !== 1000000007 && v !== 998244353) mags.push(v);
    }
    return { scores, marked: out, mags };
  }
  function sizeHint(mags) {
    if (!mags.length) return 'No size limit found. Look for a line like "1 ≤ N ≤ 10^5" in the real statement; it decides how fast your code must be.';
    const sizes = mags.filter(v => v <= 1e7), big = mags.filter(v => v >= 1e9);
    const parts = [];
    if (sizes.length) {
      const n = Math.max(...sizes);
      const aim = n <= 12 ? 'O(n!) or O(2ⁿ): you may try everything' : n <= 25 ? 'O(2ⁿ): every subset is fine' : n <= 500 ? 'O(n³) is fine' : n <= 5000 ? 'O(n²) is fine' : n <= 2e6 ? 'O(n log n) or O(n): no nested loops over n' : 'O(n) with fast input';
      parts.push(`Largest size limit looks like <b>${n.toLocaleString('en-IN')}</b>, so aim for <b>${aim}</b>.`);
    }
    if (big.length) parts.push('Values reach 10<sup>9</sup> or more: use <code>long</code> in Java, or binary search over the value.');
    return parts.join(' ') + ' <a href="#concept-complexity">Speed limits</a>';
  }
  function viewPatterns() {
    const f = fromTpl('tpl-patterns');
    const sel = $('#anExample', f), ta = $('#anText', f);
    sel.innerHTML = EXAMPLES.map((e, i) => `<option value="${i}">${esc(e[0])}</option>`).join('') + '<option value="-1">My own text</option>';
    ta.value = EXAMPLES[0][1];
    const draw = () => {
      const r = analyze(ta.value);
      $('#anMarked', main).innerHTML = r.marked || '<span class="muted">Paste a question on the left.</span>';
      const top = r.scores.slice(0, 3), max = top.length ? top[0].score : 1;
      $('#anGuess', main).innerHTML = `<div class="eyebrow">Likely patterns</div>` + (top.length ? top.map(s => `<div class="guess">
          <div class="gtop"><a href="#concept-${s.p.id}">${esc(TOPIC[s.p.id] || s.p.id)}</a><small>${s.uniq.length} clue${s.uniq.length === 1 ? '' : 's'}</small></div>
          <div class="score"><i style="width:${Math.round(s.score / max * 100)}%"></i></div>
          <small>${esc(s.p.why)} Clues: ${s.uniq.map(esc).join(', ')}</small></div>`).join('') : '<p class="muted">No clue words found yet.</p>')
        + `<div class="hint-box">${sizeHint(r.mags)}</div>`;
    };
    sel.addEventListener('change', () => { const i = Number(sel.value); if (i >= 0) { ta.value = EXAMPLES[i][1]; draw(); } else { ta.value = ''; ta.focus(); draw(); } });
    ta.addEventListener('input', draw);
    f._after = draw;
    // topic bars for Infosys-reported problems
    const counts = {};
    problems.filter(isInfy).forEach(p => (p.topics || []).forEach(t => { counts[t] = (counts[t] || 0) + 1; }));
    const rows = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const mx = rows.length ? rows[0][1] : 1;
    $('#topicBars', f).innerHTML = rows.map(([t, n]) => {
      const names = problems.filter(p => isInfy(p) && (p.topics || []).includes(t)).map(p => p.title).join(', ');
      return `<div class="brow" data-tip="${esc(names)}">${C[t] ? `<a href="#concept-${t}">${esc(TOPIC[t])}</a>` : `<span>${esc(TOPIC[t] || t)}</span>`}
        <span class="track" tabindex="0" aria-label="${esc(TOPIC[t] || t)}: ${n} problems"><i style="width:${n / mx * 100}%"></i></span><b>${n}</b></div>`;
    }).join('');
    $('#patternCards', f).innerHTML = PATTERNS.map(p => `<div class="pcard"><h4><a href="#concept-${p.id}">${esc(TOPIC[p.id] || p.id)}</a></h4>
      <p>${esc(p.why)}</p><div class="words">${p.words.filter(w => w.trim().length > 1).slice(0, 9).map(w => `<span>${esc(w.trim())}</span>`).join('')}</div></div>`).join('');
    return f;
  }
  // hover tooltip for bars
  const tip = document.createElement('div'); tip.className = 'tip-pop'; tip.hidden = true; document.body.appendChild(tip);
  document.addEventListener('mouseover', e => { const r = e.target.closest('[data-tip]'); if (!r) { tip.hidden = true; return; } tip.textContent = r.dataset.tip; tip.hidden = false; });
  document.addEventListener('mousemove', e => { if (!tip.hidden) { tip.style.left = Math.min(e.clientX + 14, window.innerWidth - 270) + 'px'; tip.style.top = (e.clientY + 16) + 'px'; } });
  document.addEventListener('focusin', e => { const r = e.target.closest('[data-tip]'); if (r) { const b = e.target.getBoundingClientRect(); tip.textContent = r.dataset.tip; tip.hidden = false; tip.style.left = Math.min(b.left, window.innerWidth - 270) + 'px'; tip.style.top = (b.bottom + 6) + 'px'; } });
  document.addEventListener('focusout', () => { tip.hidden = true; });

  /* ---------------- clue words: tap a highlighted word in a question to see the pattern it points to ---------------- */
  function applyClues() {
    if (store.clues === false) document.documentElement.setAttribute('data-clues', 'off');
    else document.documentElement.removeAttribute('data-clues');
    cluePop.hidden = true;
  }
  const cluePop = document.createElement('div'); cluePop.className = 'clue-pop'; cluePop.hidden = true; cluePop.setAttribute('role', 'status');
  document.body.appendChild(cluePop);
  document.addEventListener('click', e => {
    const m = e.target.closest('mark.clue');
    if (!m || store.clues === false) { cluePop.hidden = true; return; }
    const r = m.getBoundingClientRect();
    cluePop.innerHTML = `<b>${esc(m.textContent.trim())}</b> ${esc(m.dataset.hint || '')}`;
    cluePop.hidden = false;
    const w = Math.min(300, window.innerWidth - 24);
    cluePop.style.maxWidth = w + 'px';
    cluePop.style.left = Math.max(12, Math.min(r.left, window.innerWidth - w - 12)) + 'px';
    cluePop.style.top = (r.bottom + 8) + 'px';
  });
  window.addEventListener('scroll', () => { cluePop.hidden = true; }, { passive: true });
  window.addEventListener('hashchange', () => { cluePop.hidden = true; });
  applyClues();

  /* ---------------- 21-day plan ---------------- */
  const PLAN = [
    { day: 1, title: 'Speed limits and fast input', c: 'complexity', p: ['odd-even-diff', 'first-unique-char', 'reverse-words', 'second-largest'], t: 'Learn the constraints table by heart. Type the fast-input template from memory in your exam language.' },
    { day: 2, title: 'Hashing and counting', c: 'hashing', p: ['two-sum', 'repeat-counts', 'mountain', 'anagram-check', 'majority-element'], t: 'For every loop-inside-a-loop you write, ask: could a hash map remove the inner loop?' },
    { day: 3, title: 'Prefix sums', c: 'prefix-sum', p: ['heroes', 'wine', 'subarray-sum-k', 'product-except-self'], t: 'Practise the size n+1 prefix array until the off-by-one never bites.' },
    { day: 4, title: 'Two pointers', c: 'two-pointers', p: ['platforms', 'trapping-rain', 'container-water', 'sort-colors', 'three-sum'], t: 'Draw the left and right pointers on paper for one full run.' },
    { day: 5, title: 'Sliding window', c: 'sliding-window', p: ['vacation', 'kadane', 'longest-unique-substring', 'sliding-window-max', 'min-window-substring'], t: 'Say the rhythm aloud: expand right, then shrink left while the rule is broken.' },
    { day: 6, title: 'Binary search', c: 'binary-search', p: ['first-occurrence', 'rotated-search', 'min-eating-speed'], t: 'Write lower bound three times without looking. The last problem today binary searches over the answer itself, not over an array.' },
    { day: 7, title: 'Revision, first mock and easy warm-ups', c: null, p: ['palindrome-check', 'move-zeroes', 'leaders-array', 'string-compression'], t: 'Take a 90-minute mock test from the Mock test page. Re-read the traps of every problem you got wrong. Then go through the Quick revision page with Test me turned on.', mock: true },
    { day: 8, title: 'Sorting and greedy', c: 'sorting-greedy', p: ['monster', 'exercises', 'stock-profit', 'jump-game', 'kth-largest'], t: 'For each greedy, say in one sentence why taking the best item first is safe.' },
    { day: 9, title: 'Greedy with custom sorting', c: 'sorting-greedy', p: ['largest-number', 'remove-digit', 'merge-intervals', 'median-stream'], t: 'Write a custom comparator in your language from memory.' },
    { day: 10, title: 'Stacks', c: 'stack', p: ['next-greater', 'balanced-brackets', 'histogram-rectangle', 'max-rectangle'], t: 'Run the next-greater player by hand on paper and compare.' },
    { day: 11, title: 'Recursion and backtracking', c: 'recursion', p: ['string-permutations', 'n-queens', 'count-inversions'], t: 'Generate all subsets of [1, 2, 3] on paper as a tree. Then code it.' },
    { day: 12, title: 'Bit manipulation', c: 'bits', p: ['range-and', 'xor-sum', 'missing-number'], t: 'Write 0 to 15 in binary once. Learn x & (x - 1) and the XOR pair trick.' },
    { day: 13, title: 'Maths for coding', c: 'math', p: ['min-base', 'prime-queries', 'equal-pieces'], t: 'GCD, the sieve, and modulo rules. Practise converting numbers between bases by hand.' },
    { day: 14, title: 'Revision, second mock and matrix practice', c: null, p: ['spiral-matrix', 'rotate-matrix', 'group-anagrams'], t: 'Take a 3-hour, 3-question mock. Write the brute force first for the hard one. Then test yourself on the Quick revision page.', mock: true },
    { day: 15, title: 'DP 1: the recipe', c: 'dp', p: ['climb-stairs', 'coin-change', 'decode-ways', 'unique-paths'], t: 'For every DP, write the four lines first: state, choice, base case, answer.' },
    { day: 16, title: 'DP 2: knapsack and strings', c: 'dp', p: ['knapsack', 'lcs', 'edit-distance', 'word-break', 'longest-palindrome-substring'], t: 'Fill the LCS table for two short words on paper.' },
    { day: 17, title: 'DP 3: counting and LIS', c: 'dp', p: ['divisible-chain', 'lis-bitwise', 'partition-equal-subset'], t: 'Notice how a counting DP adds where an optimisation DP takes max.' },
    { day: 18, title: 'DP 4: the hard Infosys ones', c: 'dp', p: ['gift-boxes', 'subset-xor', 'tsp-bitmask'], t: 'Aim for a correct slow solution first. That is what earns partial marks in the exam.' },
    { day: 19, title: 'Graphs and grids', c: 'graphs', p: ['islands', 'rotting-oranges', 'course-schedule', 'network-delay'], t: 'Write BFS on a grid with the dr/dc arrays from memory.' },
    { day: 20, title: 'Linked lists and interview theory', c: 'linked-list', p: ['reverse-k-group'], t: 'Reverse a list on paper. Revise OOP, DBMS and SQL basics from the Exam pattern page.' },
    { day: 21, title: 'Final mock and review', c: null, p: [], t: 'Full 3-hour mock. Then read the Quick revision page and the Exam-day playbook once, slowly.', mock: true }
  ];
  const planHref = (kind, id, day) => window.PRINT_MODE ? `#${kind}-${id}` : `#${kind}-${id}?plan=${day}`;
  function planPath() {
    return PLAN.flatMap(d => [
      ...(d.c && C[d.c] ? [{ kind: 'concept', id: d.c, day: d.day, title: C[d.c].title }] : []),
      ...d.p.filter(id => P[id]).map(id => ({ kind: 'problem', id, day: d.day, title: P[id].title }))
    ]);
  }
  /* prev/next inside the 21-day plan, when the page was opened from it */
  function planPager(kind, id, day) {
    const path = planPath();
    const k = path.findIndex(x => x.kind === kind && x.id === id && x.day === day);
    if (k < 0) return null;
    const link = (x, cls, word) => `<a ${cls ? `class="${cls}" ` : ''}href="${planHref(x.kind, x.id, x.day)}"><small>${word} in the plan · Day ${x.day}${x.kind === 'concept' ? ' · learn' : ''}</small><span>${esc(x.title)}</span></a>`;
    const prev = path[k - 1], next = path[k + 1];
    return `<nav class="pager" aria-label="21-day plan">${prev ? link(prev, '', 'Previous') : '<span></span>'}${next ? link(next, 'next', 'Next') : '<a class="next" href="#plan"><small>Plan finished</small><span>Back to the 21-day plan</span></a>'}</nav>`;
  }
  function viewPlan() {
    const done = PLAN.filter(d => store.plan[d.day]).length;
    const weeks = [[1, 7, 'Week 1 · Arrays, counting and windows'], [8, 14, 'Week 2 · Greedy, stacks, bits and maths'], [15, 21, 'Week 3 · Dynamic programming, graphs and mocks']];
    const dayHtml = d => {
      const probs = d.p.filter(id => P[id]);
      return `<div class="day ${store.plan[d.day] ? 'done' : ''}">
        <input type="checkbox" id="day${d.day}" data-day="${d.day}" ${store.plan[d.day] ? 'checked' : ''} aria-label="Day ${d.day} done">
        <div><label for="day${d.day}" class="dt"><span class="dn">Day ${d.day}</span><span class="dtitle">${esc(d.title)}</span></label>
          <ul>${d.c && C[d.c] ? `<li>Learn: <a href="${planHref('concept', d.c, d.day)}">${esc(C[d.c].title)}</a></li>` : ''}
          ${probs.length ? `<li>Solve: ${probs.map(id => `<a href="${planHref('problem', id, d.day)}">${esc(P[id].title)}</a>${store.solved[id] ? ' (solved)' : ''}`).join(', ')}</li>` : ''}
          ${d.mock ? '<li>Do: <a href="#mock">a timed mock test</a></li>' : ''}
          <li>${esc(d.t)}</li></ul></div></div>`;
    };
    const f = el(`<div class="page">
      <div class="head"><div class="eyebrow">Start</div><h1>21-day plan</h1>
        <p class="lead">About 2 to 3 hours a day. Easy topics first, dynamic programming last, because DP reuses everything before it. Tick a day when you finish it. You have done <b>${done}</b> of 21 days.</p></div>
      <div class="callout tip"><b>How to study a day</b> Read the concept page once. Press through its player. Try the problem yourself for 25 minutes with the solution hidden. Then read the solution and type the code without copying.</div>
      ${weeks.map(([a, b, name]) => `<section class="part"><h3>${name}</h3><div class="week">${PLAN.filter(d => d.day >= a && d.day <= b).map(dayHtml).join('')}</div></section>`).join('')}
    </div>`);
    $$('input[data-day]', f).forEach(cb => cb.addEventListener('change', () => {
      const d = cb.dataset.day; if (cb.checked) store.plan[d] = true; else delete store.plan[d]; save();
      cb.closest('.day').classList.toggle('done', cb.checked);
      const lead = $('.head .lead b', main); if (lead) lead.textContent = PLAN.filter(x => store.plan[x.day]).length;
    }));
    return f;
  }

  /* ---------------- exam-day checklist ---------------- */
  const EDGE = [
    'n = 1 (a single element, a single character)',
    'All values the same',
    'Values already sorted, and sorted in reverse',
    'Zero and negative numbers (if the constraints allow them)',
    'The largest values: does any sum or product overflow int?',
    'The answer is impossible: do I print -1 (or what the statement asks)?',
    'Duplicates in the input',
    'Modulo applied after every addition and multiplication',
    'Output format matches exactly (spaces, new lines, no extra text)',
    'Reading input: works if numbers are split across lines differently'
  ];
  function viewExamDay() {
    const f = fromTpl('tpl-exam-day');
    const box = $('#edgeChecklist', f);
    box.innerHTML = EDGE.map((t, i) => `<label for="edge${i}"><input type="checkbox" id="edge${i}" data-i="${i}" ${store.check[i] ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('');
    $$('input', box).forEach(cb => cb.addEventListener('change', () => { if (cb.checked) store.check[cb.dataset.i] = true; else delete store.check[cb.dataset.i]; save(); }));
    $('#clearChecklist', f).addEventListener('click', () => { store.check = {}; save(); $$('#edgeChecklist input', main).forEach(cb => { cb.checked = false; }); });
    return f;
  }

  /* ---------------- mock test ---------------- */
  let mockTimer = null;
  function pickMock(kind, preferNew) {
    const pool = d => {
      let a = problems.filter(p => p.difficulty === d);
      if (preferNew) { const fresh = a.filter(p => !store.solved[p.id]); if (fresh.length) a = fresh; }
      const infy = a.filter(isInfy); if (infy.length && Math.random() < 0.75) a = infy;
      return a[Math.floor(Math.random() * a.length)];
    };
    const ids = kind === '3' ? [pool('Easy'), pool('Medium'), pool('Hard')] : [pool('Easy'), Math.random() < 0.5 ? pool('Medium') : pool('Hard')];
    return ids.filter(Boolean).map(p => p.id);
  }
  function firstPart(p) {
    const t = document.createElement('template'); t.innerHTML = p.html;
    const s = t.content.querySelector('section.part');
    if (s) s.querySelectorAll('mark.clue').forEach(m => m.replaceWith(...m.childNodes));   // a mock test gives no hints
    return s ? s.outerHTML : '';
  }
  function viewMock() {
    if (mockTimer) { clearInterval(mockTimer); mockTimer = null; }
    const m = store.mock;
    if (m && m.ids && m.ids.every(id => P[id])) {
      const f = el(`<div class="page">
        <div class="head"><div class="eyebrow">Mock test</div><h1>Mock test in progress</h1>
          <p class="lead">Solve in your own editor or on paper. Write a brute force first if you are stuck. Solutions open when you finish.</p></div>
        <div class="mock-bar"><span class="clock" id="mockClock">--:--:--</span><span class="muted" id="mockState">time left</span>
          <span style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" id="mockFinish" type="button">Finish and show solutions</button><button class="btn small ghost" id="mockQuit" type="button">Cancel the mock</button></span></div>
        ${m.ids.map((id, i) => `<article class="mock-q"><div class="chips"><b>Question ${i + 1}</b>${diffPill(P[id].difficulty)}</div><h2>${esc(P[id].title)}</h2>${firstPart(P[id])}
          ${m.finished ? `<p><a class="btn small" href="#problem-${id}">Open the full solution</a></p>` : ''}</article>`).join('')}
      </div>`);
      const tick = () => {
        const c = $('#mockClock', main); if (!c) { clearInterval(mockTimer); mockTimer = null; return; }
        const left = Math.max(0, m.start + m.dur * 60000 - Date.now());
        const h = Math.floor(left / 3600000), mi = Math.floor(left / 60000) % 60, s = Math.floor(left / 1000) % 60;
        c.textContent = `${h}:${String(mi).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        c.classList.toggle('low', left < 10 * 60000);
        if (m.finished) { $('#mockState', main).textContent = 'finished'; clearInterval(mockTimer); mockTimer = null; }
        else if (left === 0) { $('#mockState', main).textContent = 'time is up'; }
      };
      f._after = () => {
        tick(); if (!m.finished) mockTimer = setInterval(tick, 1000);
        $('#mockFinish', main).addEventListener('click', () => { m.finished = true; save(); route(); });
        $('#mockQuit', main).addEventListener('click', () => { store.mock = null; save(); route(); });
        if (m.finished) $('#mockFinish', main).hidden = true;
      };
      return f;
    }
    const f = el(`<div class="page">
      <div class="head"><div class="eyebrow">Practise</div><h1>Mock test</h1>
        <p class="lead">Picks problems from the bank in exam order: easy first, hard last. Only the question is shown until you finish. Most picks are problems reported from Infosys tests.</p></div>
      <div class="card" style="display:flex;flex-direction:column;gap:14px">
        <div class="filters"><div class="seg" role="group" aria-label="Format" id="mockKind">
          <button data-v="3" aria-pressed="true">3 questions · 3 hours</button><button data-v="2" aria-pressed="false">2 questions · 90 minutes</button></div></div>
        <label class="toggle"><input type="checkbox" id="mockNew" checked> Prefer problems I have not solved</label>
        <div><button class="btn" id="mockStart" type="button">Start the mock</button></div>
      </div>
      <div class="callout note"><b>Make it feel real</b> Close other tabs, put your phone away, and write code in a plain editor without autocomplete. The timer keeps running if you leave this page.</div>
    </div>`);
    let kind = '3';
    $$('#mockKind button', f).forEach(b => b.addEventListener('click', () => { kind = b.dataset.v; $$('#mockKind button', main).forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); }));
    $('#mockStart', f).addEventListener('click', () => {
      store.mock = { ids: pickMock(kind, $('#mockNew', main).checked), start: Date.now(), dur: kind === '3' ? 180 : 90, finished: false };
      save(); route();
    });
    return f;
  }

  function notFound() {
    return el(`<div class="page"><div class="head"><h1>That page does not exist</h1><p class="lead">The link may be old. <a href="#home">Go to the home page</a> or <a href="#problems">open the problem bank</a>.</p></div></div>`);
  }

  /* ---------------- search ---------------- */
  const sBox = $('#searchBox'), sRes = $('#searchResults');
  const PAGES = [['exam', 'Exam pattern'], ['method', 'How to read any question'], ['patterns', 'Pattern finder'], ['plan', '21-day plan'], ['mock', 'Mock test'], ['exam-day', 'Exam-day playbook'], ['problems', 'Problem bank'], ['revisit', 'Revisit list'], ['cheatsheet', 'Python & Java cheat sheet'], ['revision', 'Quick revision'], ['ai-helper', 'AI helper (free key)']];
  const CHEATS = (window.CHEATSHEET || []).flatMap(g => g.items.map(it => [it.t, g.group, it.py + ' ' + it.java]));
  let sSel = 0, sItems = [];
  function doSearch() {
    const q = sBox.value.trim().toLowerCase();
    if (!q) { sRes.hidden = true; return; }
    sItems = [
      ...concepts.filter(c => (c.title + ' ' + c.short).toLowerCase().includes(q)).map(c => ['#concept-' + c.id, c.title, 'Concept']),
      ...problems.filter(p => (p.title + ' ' + (p.summary || '') + ' ' + (p.topics || []).join(' ')).toLowerCase().includes(q)).map(p => ['#problem-' + p.id, p.title, p.difficulty + ' problem']),
      ...PAGES.filter(([, n]) => n.toLowerCase().includes(q)).map(([h, n]) => ['#' + h, n, 'Page']),
      ...(q.length >= 3 ? CHEATS.filter(([t, g, code]) => (t + ' ' + g + ' ' + code).toLowerCase().includes(q)).map(([t]) => ['#cheatsheet', t, 'Cheat sheet']) : [])
    ].slice(0, 10);
    sSel = 0;
    sRes.innerHTML = sItems.length ? sItems.map(([h, n, k], i) => `<a href="${h}" class="${i === 0 ? 'sel' : ''}">${esc(n)}<small>${esc(k)}</small></a>`).join('') : '<div class="empty" style="padding:12px">Nothing found. Try "dp", "xor" or "window".</div>';
    sRes.hidden = false;
  }
  sBox.addEventListener('input', doSearch);
  sBox.addEventListener('focus', doSearch);
  sBox.addEventListener('keydown', e => {
    if (sRes.hidden) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); sSel = (sSel + (e.key === 'ArrowDown' ? 1 : -1) + sItems.length) % Math.max(1, sItems.length);
      $$('a', sRes).forEach((a, i) => a.classList.toggle('sel', i === sSel));
    } else if (e.key === 'Enter' && sItems[sSel]) { e.preventDefault(); location.hash = sItems[sSel][0]; closeSearch(); }
    else if (e.key === 'Escape') closeSearch();
  });
  sRes.addEventListener('click', e => { if (e.target.closest('a')) closeSearch(); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) sRes.hidden = true; });
  function closeSearch() { sRes.hidden = true; sBox.value = ''; sBox.blur(); }

  /* ---------------- router ---------------- */
  const ROUTES = {
    home: viewHome, exam: viewStatic('exam'), method: viewStatic('method'), patterns: viewPatterns,
    problems: viewBank, revisit: viewRevisit,
    notes: () => { const f = el(NOTES.pageHtml('infy:', 'My notes')); f._after = () => NOTES.wirePage(main, 'infy:'); return f; }, plan: viewPlan, mock: viewMock, 'exam-day': viewExamDay, sources: viewStatic('sources'),
    cheatsheet: () => viewCheatsheet(), revision: () => viewRevision(),
    'ai-helper': () => { const f = el(AICOACH.settingsHtml()); f._after = () => AICOACH.wireSettings(main); return f; }
  };
  function route() {
    const raw = decodeURIComponent(location.hash.slice(1)) || 'home';
    const h = raw.split('?')[0], ctx = new URLSearchParams(raw.split('?')[1] || '');
    let frag;
    if (h.startsWith('concept-')) frag = viewConcept(h.slice(8), ctx);
    else if (h.startsWith('problem-')) frag = viewProblem(h.slice(8), ctx);
    else frag = (ROUTES[h] || notFound)();
    const after = frag._after, codeSrc = frag._codeSrc;
    main.innerHTML = '';
    main.appendChild(frag);
    mount(main, codeSrc);
    if (after) after();
    $$('[data-tl]', main).forEach(x => { x.hidden = x.dataset.tl !== store.lang; });
    markActive();
    openRail(false);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  const progressBar = $('#readProgress i');
  function updateProgress() {
    if (!progressBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(updateProgress, 50));

  /* ---------------- print / PDF mode: everything in one long document ---------------- */
  function printCode(code, lang) {
    const name = (LANGS.find(([k]) => k === lang) || [lang, lang])[1];
    if (!code || !code[lang]) return '<p class="muted">Code is not available in this language.</p>';
    const one = (text, label) => {
      const wrap = document.createElement('div');
      wrap.className = 'code';
      wrap.innerHTML = `<div class="code-bar"><button class="tab" aria-selected="true">${label}</button></div><pre><code class="language-${lang}">${esc(text)}</code></pre>`;
      if (window.hljs) { try { window.hljs.highlightElement($('code', wrap)); } catch (e) { /* plain */ } }
      return wrap.outerHTML;
    };
    if (lang === 'java' && code.javasc) {
      return one(code.javasc, 'Java · Scanner (simpler)') +
        '<p class="muted io-note">The same solution with BufferedReader, which reads big inputs faster:</p>' + one(code.java, 'Java · BufferedReader (faster input)');
    }
    return one(code[lang], name);
  }
  function printTrace(id) {
    const def = window.TRACE && TRACE.get(id);
    if (!def) return '';
    const inp = {};
    (def.inputs || []).forEach(x => { inp[x.id] = x.value; });
    let frames;
    try { frames = def.run(inp, TRACE.T); } catch (e) { return ''; }
    if (!Array.isArray(frames) || !frames.length) return '';
    const inputs = (def.inputs || []).map(x => `<span class="var"><span class="k">${esc(x.label)}</span><span class="v">${esc(String(x.value).replace(/\n/g, ' / '))}</span></span>`).join('');
    const cells = frames.reduce((m, f) => Math.max(m, f.table ? (f.table.cells || []).reduce((s, r) => s + (r || []).length, 0) : 0), 0);
    let list = frames;
    let skipped = 0;
    if (frames.length > 40) { skipped = frames.length - 38; list = frames.slice(0, 36).concat(frames.slice(-2)); }
    const body = list.map((f, i) => {
      const realIndex = skipped && i >= 36 ? frames.length - (list.length - i) : i;
      const showTable = f.table && (cells <= 40 || realIndex === 0 || realIndex === frames.length - 1 || realIndex % 4 === 0);
      const g = Object.assign({}, f, { table: showTable ? f.table : null });
      return `${skipped && i === 36 ? `<div class="dry-gap">... ${skipped} more steps (see the website for every step) ...</div>` : ''}
        <div class="dry-step"><span class="dry-n">${realIndex + 1}</span><div class="dry-body">${renderFrame(g)}</div></div>`;
    }).join('');
    return `<div class="dry"><div class="pl-vars">${inputs}</div>${body}</div>`;
  }
  function printFill(root, lang, code) {
    $$('[data-code]', root).forEach(h => {
      const ref = h.dataset.code;
      const src = ref ? (C[ref] && C[ref].code) || (P[ref] && P[ref].code) : code;
      h.outerHTML = printCode(src, lang);
    });
    $$('[data-alt]', root).forEach(h => {
      const alt = code && code.alts && code.alts[Number(h.dataset.alt) - 1];
      h.outerHTML = alt ? printCode(alt, lang) : '';
    });
    $$('[data-brute]', root).forEach(h => { h.outerHTML = code && code.brute ? printCode(code.brute, lang) : ''; });
    $$('[data-tracer]', root).forEach(h => { h.outerHTML = printTrace(h.dataset.tracer); });
    $$('[data-widget="speed"]', root).forEach(h => {
      const rows = [['O(log n)', n => Math.log2(n)], ['O(n)', n => n], ['O(n log n)', n => n * Math.log2(n)], ['O(n²)', n => n * n], ['O(2ⁿ)', n => (n > 60 ? Infinity : Math.pow(2, n))]];
      const ns = [20, 1000, 100000, 1000000];
      const t = (f, n) => { const s = f(n) / 1e8; return !isFinite(s) || s > 3e9 ? 'centuries' : s < 0.001 ? '< 1 ms' : s < 1 ? Math.round(s * 1000) + ' ms' : s < 60 ? s.toFixed(1) + ' s' : s < 3600 ? Math.round(s / 60) + ' min' : s < 86400 ? Math.round(s / 3600) + ' h' : Math.round(s / 86400) + ' days'; };
      h.outerHTML = `<table class="mini"><tr><th>Plan</th>${ns.map(n => `<th>n = ${n.toLocaleString('en-IN')}</th>`).join('')}</tr>${rows.map(([nm, f]) => `<tr><td><b>${nm}</b></td>${ns.map(n => `<td>${t(f, n)}</td>`).join('')}</tr>`).join('')}</table>
        <p class="muted">Approximate time at 10<sup>8</sup> steps per second (Java; Python is about 10 times slower). Anything over 1 second gets TLE. The website version has a live slider.</p>`;
    });
    $$('a[href^="http"]', root).forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  }
  function renderPrint(lang) {
    document.documentElement.setAttribute('data-theme', 'light');
    document.body.classList.add('print');
    const name = (LANGS.find(([k]) => k === lang) || [lang, lang])[1];
    const chapter = (id, html) => `<section class="print-chapter" id="${id}">${html}</section>`;
    const tplHtml = frag => { const d = document.createElement('div'); d.appendChild(frag); return d.innerHTML; };
    const learn = concepts;
    let html = chapter('home', `<div class="page">
      <div class="cover">
        <div class="eyebrow">Infosys SP / DSE hiring · coding test and interviews</div>
        <h1>Infy Coding Playbook</h1>
        <p class="lead">Exam pattern, a method for reading questions, ${learn.length} concept lessons and ${problems.length} fully solved problems, explained slowly with real numbers first. Code in <b>${name}</b>.</p>
        <p class="muted">Built November 2026. Every solution was run against its sample cases before publishing. The interactive website version (Infy Coding Playbook.html) has players you can step through with your own inputs.</p>
      </div>
      <h2>Contents</h2>
      <div class="toc">
        <div><h4>Start here</h4><a href="#exam">What the Infosys test looks like</a><a href="#method">How to read any question</a><a href="#patterns">Pattern cheat sheet</a><a href="#plan">21-day plan</a><a href="#exam-day">Exam-day playbook</a><a href="#cheatsheet">${esc(name)} cheat sheet</a><a href="#revision">Quick revision</a></div>
        <div><h4>Concepts</h4>${learn.map(c => `<a href="#concept-${c.id}">${esc(c.title)}</a>`).join('')}</div>
        <div><h4>Problems</h4>${problems.map(p => `<a href="#problem-${p.id}">${esc(p.title)} <span class="muted">· ${esc(p.difficulty)}</span></a>`).join('')}</div>
      </div></div>`);
    html += chapter('exam', tplHtml(fromTpl('tpl-exam')));
    html += chapter('method', tplHtml(fromTpl('tpl-method')));
    const pat = viewPatterns();
    const firstPart = pat.querySelector('section.part');
    if (firstPart) firstPart.remove();
    html += chapter('patterns', tplHtml(pat));
    html += chapter('plan', tplHtml(viewPlan()));
    html += chapter('exam-day', tplHtml(viewExamDay()));
    html += chapter('cheatsheet', tplHtml(viewCheatsheet(lang)));
    html += chapter('concepts', `<div class="page"><div class="head"><div class="eyebrow">Part 2</div><h1>Concepts</h1><p class="lead">Read these in order. Each one has an everyday picture, a worked example, a step-by-step dry run, template code, clue words and common mistakes.</p></div></div>`);
    learn.forEach(c => {
      const related = problems.filter(p => (p.topics || []).includes(c.id));
      html += chapter('concept-' + c.id, `<div class="page" data-code-src="c:${c.id}">
        <div class="head"><div class="eyebrow">Concept</div><h1>${esc(c.title)}</h1><p class="lead">${esc(c.short || '')}</p></div>
        ${c.html}
        ${related.length ? `<section class="part"><h3>Practise it here</h3><ul>${related.map(p => `<li><a href="#problem-${p.id}">${esc(p.title)}</a> · ${esc(p.difficulty)}</li>`).join('')}</ul></section>` : ''}</div>`);
    });
    html += chapter('problems', `<div class="page"><div class="head"><div class="eyebrow">Part 3</div><h1>Problem bank</h1><p class="lead">${problems.length} problems in roughly exam order. ${problems.filter(isInfy).length} are reported from Infosys tests. Try each one for 20 to 30 minutes before reading past "Spot the pattern".</p></div>
      <table class="mini"><tr><th>Problem</th><th>Level</th><th>Topics</th></tr>${problems.map(p => `<tr><td><a href="#problem-${p.id}">${esc(p.title)}</a></td><td>${esc(p.difficulty)}</td><td>${esc((p.topics || []).map(t => SHORT_TOPIC[t] || t).join(', '))}</td></tr>`).join('')}</table></div>`);
    problems.forEach(p => {
      html += chapter('problem-' + p.id, `<div class="page" data-code-src="p:${p.id}">
        <div class="p-head"><div class="eyebrow">Problem</div><h1>${esc(p.title)}</h1>
          <div class="chips">${diffPill(p.difficulty)}${topicPills(p.topics, true)}${srcPill(p.source)}</div>
          ${p.sourceNote ? `<p class="src-note">${esc(p.sourceNote)}</p>` : ''}</div>
        ${problemHtml(p)}
        ${p.practice && p.practice.length ? `<section class="part"><h3>More practice like this</h3><ul>${p.practice.map(x => `<li><a href="${esc(x.url)}">${esc(x.name)}</a></li>`).join('')}</ul></section>` : ''}</div>`);
    });
    html += chapter('revision', tplHtml(viewRevision(lang)));
    html += chapter('sources', tplHtml(fromTpl('tpl-sources')));
    main.innerHTML = html;
    $$('[data-code-src]', main).forEach(pg => {
      const [kind, id] = pg.dataset.codeSrc.split(':');
      printFill(pg, lang, kind === 'c' ? C[id].code : P[id].code);
    });
    printFill(main, lang, null);
    document.body.setAttribute('data-print-ready', '1');
  }

  if (window.PRINT_MODE) {
    renderPrint(window.PRINT_MODE.lang || 'python');
    return;
  }

  /* ---------------- light / dark switch (follows the system until the reader picks one) ---------------- */
  const themeBtn = $('#themeBtn');
  const darkMQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const isDark = () => store.theme ? store.theme === 'dark' : !!(darkMQ && darkMQ.matches);
  function applyTheme() {
    if (store.theme) document.documentElement.setAttribute('data-theme', store.theme);
    else document.documentElement.removeAttribute('data-theme');
    const dark = isDark();
    themeBtn.innerHTML = dark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.title = dark ? 'Light theme' : 'Dark theme';
  }
  themeBtn.addEventListener('click', () => { store.theme = isDark() ? 'light' : 'dark'; save(); applyTheme(); });
  if (darkMQ && darkMQ.addEventListener) darkMQ.addEventListener('change', () => { if (!store.theme) applyTheme(); });
  applyTheme();

  /* ---------------- text size: normal -> large -> larger ---------------- */
  const sizeBtn = $('#sizeBtn');
  const SIZES = [['m', 'normal'], ['l', 'large'], ['xl', 'larger']];
  function applySize() {
    const s = SIZES.find(([k]) => k === store.size) || SIZES[0];
    if (s[0] === 'm') document.documentElement.removeAttribute('data-size');
    else document.documentElement.setAttribute('data-size', s[0]);
    sizeBtn.setAttribute('aria-label', 'Text size: ' + s[1] + '. Click to change.');
    sizeBtn.title = 'Text size: ' + s[1];
  }
  sizeBtn.addEventListener('click', () => {
    const i = SIZES.findIndex(([k]) => k === (store.size || 'm'));
    store.size = SIZES[(i + 1) % SIZES.length][0]; save(); applySize();
  });
  applySize();

  setLang(LANGS.some(([k]) => k === store.lang) ? store.lang : 'python');
  renderRail();
  route();
})();
