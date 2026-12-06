(function () {
  'use strict';
  const D = window.DATA;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------- per-viewer storage (convenience only) ---------------- */
  const KEY = 'ai-eng-playbook-v1';
  let store = { done: {}, plan: {}, revTest: false, intTest: true, revisit: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') store = Object.assign(store, s); } catch (e) { /* storage blocked */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* ignore */ } }

  /* ---------------- data ---------------- */
  const lessons = D.lessons.slice().sort((a, b) => a.order - b.order);
  const L = Object.fromEntries(lessons.map(l => [l.id, l]));
  const labs = D.labs.slice();
  const LAB = Object.fromEntries(labs.map(l => [l.id, l]));
  const PARTS = [
    ['start', 'Start here', 'What the job is, and the tools on your laptop'],
    ['maths', 'The maths, gently', 'Vectors, probabilities and how a model learns, with real numbers'],
    ['llms', 'How LLMs work', 'Tokens, embeddings, attention and how text is generated'],
    ['build', 'Build with LLMs', 'API calls, prompts, JSON, tools, RAG, agents and evals'],
    ['agents', 'Build agents', 'Agent patterns, MCP, frameworks, memory, multi-agent systems, reliability and shipping'],
    ['ship', 'Ship it and get hired', 'Fine-tuning, production, and your portfolio']
  ];
  const PART = Object.fromEntries(PARTS.map(p => [p[0], p]));
  const inPart = k => lessons.filter(l => l.part === k);
  const roadmap = D.roadmap || [];
  const allDays = roadmap.flatMap(w => w.days || []);

  const main = $('#main');
  const rail = $('#rail');

  function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content; }
  function fromTpl(id) { const t = document.getElementById(id); return t ? t.content.cloneNode(true) : el('<div class="page"><p class="muted">This page is missing.</p></div>'); }
  const tplHtml = frag => { const d = document.createElement('div'); d.appendChild(frag); return d.innerHTML; };
  /* plain text of some HTML, for the AI coach (drops diagrams and players) */
  function plain(html) {
    const d = document.createElement('div');
    d.innerHTML = String(html || '');
    d.querySelectorAll('svg, script, style, [data-tracer]').forEach(x => x.remove());
    return d.textContent.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
  }

  /* ---------------- navigation rail ---------------- */
  function renderRail() {
    const done = lessons.filter(l => store.done[l.id]).length;
    const pct = lessons.length ? Math.round(done / lessons.length * 100) : 0;
    const link = l => `<a href="#lesson-${l.id}">${esc(l.title)}${store.done[l.id] ? '<span class="tick" aria-label="done"></span>' : ''}</a>`;
    const SITE_BASE = location.protocol === 'file:' ? 'https://study-playbooks.vercel.app' : '';   // the offline file links to the website
    const BOOKS = [['infy', 'Infosys coding (SP / DSE)'], ['ai', 'AI engineering'], ['fullstack', 'Full stack']];
    const otherBooks = `<div class="nav-group"><h4>Other playbooks</h4>${BOOKS.filter(([k]) => k !== 'ai').map(([k, n]) => `<a href="${SITE_BASE}/${k}/">${n}</a>`).join('')}<a href="${SITE_BASE}/">All playbooks</a></div>`;
    rail.innerHTML = `
      ${otherBooks}
      <div class="rail-progress"><div class="nums"><span>Lessons done</span><span><b>${done}</b> / ${lessons.length}</span></div>
        <div class="bar"><i style="width:${pct}%"></i></div></div>
      <div class="nav-group"><h4>Begin</h4>
        <a href="#home">Home</a><a href="#roadmap">8-week roadmap</a><a href="#setup">Set up (Colab or laptop)</a><a href="#python">Python for the labs</a><a href="#ai-helper">AI helper (free)</a></div>
      ${PARTS.map(([k, name]) => inPart(k).length ? `<div class="nav-group"><h4>${esc(name)}</h4>${inPart(k).map(link).join('')}</div>` : '').join('')}
      <div class="nav-group"><h4>Practise</h4>
        <a href="#labs">Hands-on labs <span class="count">${labs.length}</span></a>
        <a href="#interview">Interview questions <span class="count">${(D.interview || []).length}</span></a></div>
      <div class="nav-group"><h4>Revise</h4>
        <a href="#revision">Quick revision</a><a href="#revisit">Revisit list <span class="count">${revisitCount()}</span></a><a href="#notes">My notes <span class="count">${NOTES.count('ai:')}</span></a><a href="#glossary">Glossary</a><a href="#sources">Further reading</a></div>`;
    markActive();
  }
  function markActive() {
    const h = (location.hash.slice(1) || 'home').split('?')[0];
    const key = h.startsWith('lab-') ? 'labs' : h;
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

  /* ---------------- code blocks ---------------- */
  function highlight(codeEl) { if (window.hljs) { try { window.hljs.highlightElement(codeEl); } catch (e) { /* plain */ } } }
  function codeBlock(text, lang, name) {
    const wrap = document.createElement('div');
    wrap.className = 'code';
    wrap.innerHTML = `<div class="code-bar">${name ? `<span class="code-name">${esc(name)}</span>` : ''}<button class="copy" type="button">Copy</button></div>
      <pre><code class="language-${esc(lang || 'python')}">${esc(text)}</code></pre>`;
    $('.copy', wrap).addEventListener('click', ev => {
      const pre = $('pre', wrap);
      const btn = ev.currentTarget;
      const done = ok => { btn.textContent = ok ? 'Copied' : 'Select and copy'; setTimeout(() => { btn.textContent = 'Copy'; }, 1600); };
      try { navigator.clipboard.writeText(pre.textContent).then(() => done(true), () => { selectText(pre); done(false); }); }
      catch (e) { selectText(pre); done(false); }
    });
    highlight($('code', wrap));
    return wrap;
  }
  function selectText(node) {
    const r = document.createRange(); r.selectNodeContents(node);
    const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }

  /* two separate ways to run a lab: in the cloud (Colab) or on your laptop */
  const COLAB_URL = 'https://colab.research.google.com/github/LakshayJ17/study-playbooks/blob/main/ai-engineering/colab/run_labs.ipynb';
  function runWays(lab) {
    const file = lab ? lab.file || (lab.id + '.py') : '10_first_call.py';
    const laptopCmd = lab ? (lab.run || 'python3 ' + lab.file) : 'python3 10_first_call.py';
    const needsModel = lab ? !lab.offline : true;
    return `<div class="ways">
      <div class="way">
        <div class="way-tag">Way 1 · no install</div>
        <h4>In the cloud, with Google Colab</h4>
        <p>Runs on Google's computers. Works on a phone or any laptop.</p>
        <a class="btn way-btn" href="${COLAB_URL}" target="_blank" rel="noopener">Open the labs in Colab</a>
        <ol class="steps">
          <li>Sign in with your Google account and press play on <b>Step 1</b> (it downloads the labs).</li>
          <li>${needsModel ? 'Press play on <b>Step 2</b> and paste your free Groq or Gemini key.' : 'This lab needs no key: skip <b>Step 2</b>.'}</li>
          <li>In the last box write <code>!python ${esc(file)}</code> and press play.</li>
        </ol>
      </div>
      <div class="way">
        <div class="way-tag">Way 2 · on your laptop</div>
        <h4>On your own laptop</h4>
        <p>Works offline after a one-time setup. Your files stay on your laptop.</p>
        <a class="btn ghost way-btn" href="#setup">Laptop setup (Way 2 on Set up)</a>
        <ol class="steps">
          <li><a href="https://study-playbooks.vercel.app/downloads/ai-labs.zip">Download the labs folder</a>, unzip it, and open a terminal in the <code>labs</code> folder.</li>
          <li>${needsModel ? 'Start Ollama, or set a free Groq or Gemini key (see the setup steps).' : 'This lab needs only Python.'}</li>
          <li>Run <code>${esc(laptopCmd)}</code> (on Windows, <code>python</code> instead of <code>python3</code>).</li>
        </ol>
      </div>
    </div>`;
  }
  function runLine(lab) {
    return `<p class="run-line">Run it: <code>${esc(lab.run || 'python3 ' + lab.file)}</code> &nbsp;·&nbsp; Needs: ${esc(lab.needs)}</p>`;
  }
  /* <pre data-snip="bash">...</pre> becomes a code block with a Copy button */
  function snipText(pre) { return pre.textContent.replace(/^\n+/, '').replace(/\s+$/, ''); }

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
    if (typeof v === 'number' && !Number.isInteger(v)) return String(Math.round(v * 1000) / 1000);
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
  /* bars: {label, items: [{k, v, cls, show}], max} - horizontal bars, good for probabilities and scores */
  function renderBars(b) {
    const items = b.items || [];
    const max = b.max != null ? b.max : Math.max(1e-9, ...items.map(x => Math.abs(Number(x.v) || 0)));
    return `<div class="arr">${b.label ? `<div class="arr-label">${esc(b.label)}</div>` : ''}<div class="pl-bars">${items.map(x => {
      const w = Math.max(0, Math.min(100, Math.abs(Number(x.v) || 0) / max * 100));
      return `<div class="pl-bar ${esc(x.cls || '')}"><span class="bk" title="${esc(fmt(x.k))}">${esc(fmt(x.k))}</span><span class="bt"><i style="width:${w.toFixed(1)}%"></i></span><span class="bv">${esc(x.show != null ? x.show : fmt(x.v))}</span></div>`;
    }).join('')}</div></div>`;
  }
  /* msgs: [{role: 'user'|'assistant'|'tool'|'system', title?, text, cls}] - a conversation, good for API and agent loops */
  function renderMsgs(list, label) {
    return `<div class="arr">${label ? `<div class="arr-label">${esc(label)}</div>` : ''}<div class="pl-msgs">${list.map(m =>
      `<div class="pl-msg ${esc(m.role || '')} ${esc(m.cls || '')}"><span class="role">${esc(m.title || m.role || '')}</span>${esc(m.text || '')}</div>`).join('')}</div></div>`;
  }
  function renderFrame(f) {
    let h = `<div class="pl-note" aria-live="polite">${f.note || ''}</div>`;
    (f.arrays || []).forEach(a => { h += renderArray(a); });
    if (f.bars) h += renderBars(f.bars);
    if (f.table) h += renderTable(f.table);
    if (f.stack) h += renderStack(f.stack);
    if (f.msgs) h += renderMsgs(f.msgs, f.msgsLabel);
    if (f.vars && Object.keys(f.vars).length) h += `<div class="pl-vars">${Object.entries(f.vars).map(([k, v]) => `<span class="var"><span class="k">${esc(k)}</span><span class="v">${esc(fmt(v))}</span></span>`).join('')}</div>`;
    if (f.done) h += `<div class="pl-result"><span>${esc(f.resultLabel || 'Result')}</span><b>${esc(f.result != null ? f.result : '')}</b></div>`;
    return h;
  }
  let playerSeq = 0;
  function mountPlayer(host) {
    const id = host.dataset.tracer;
    const def = window.TRACE && TRACE.get(id);
    if (!def) { host.innerHTML = '<p class="muted">The step-by-step player for this one is not ready yet.</p>'; return; }
    const uid = 'pl' + (++playerSeq);
    const inputs = def.inputs || [];
    host.innerHTML = `<div class="player" tabindex="-1">
      ${inputs.length ? `<form class="pl-form">${inputs.map(x => `<label for="${uid}-${esc(x.id)}">${esc(x.label)}${x.type === 'textarea'
        ? `<textarea id="${uid}-${esc(x.id)}" rows="${x.rows || Math.min(8, Math.max(3, String(x.value).split('\n').length))}" spellcheck="false">${esc(x.value)}</textarea>`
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
        <select class="pl-speed" aria-label="Speed" id="${uid}-speed"><option value="2400">Slow</option><option value="1500" selected>Normal</option><option value="800">Fast</option></select>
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
        err.textContent = (e instanceof TRACE.TraceInputError) ? e.message : 'That input could not be used. Check the format, or press "Back to sample".';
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

  /* ---------------- mount dynamic bits inside a rendered view ---------------- */
  function mount(root) {
    $$('[data-lab]', root).forEach(h => {
      const lab = LAB[h.dataset.lab];
      if (!lab) { h.innerHTML = '<p class="muted">This lab is missing.</p>'; return; }
      const box = document.createElement('div');
      box.appendChild(codeBlock(lab.code, 'python', 'labs/' + lab.file));
      box.insertAdjacentHTML('beforeend', runLine(lab));
      h.replaceWith(box);
    });
    $$('pre[data-snip]', root).forEach(p => p.replaceWith(codeBlock(snipText(p), p.dataset.snip, p.dataset.name)));
    $$('[data-tracer]', root).forEach(mountPlayer);
    $$('a[href^="http"]', root).forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  }

  /* ---------------- shared bits: "show the answer" lists ---------------- */
  function qaList(items, cls, testing) {
    return `<div class="rev-list ${cls || ''} ${testing ? 'testing' : ''}">${items.map(it => `<div class="rev-item"${it.q ? ` data-ai-q="${esc(it.q)}" data-ai-ref="${esc(it.ref || '')}"` : ''}>
      <div class="rev-name">${it.name}${it.sub ? `<span class="rev-lvl">${it.sub}</span>` : ''}</div>
      <div class="rev-ans">${it.ans}</div>
      <button class="btn small ghost rev-show" type="button">Show the answer</button></div>`).join('')}</div>`;
  }
  function wireQa(root) {
    $$('.rev-show', root).forEach(b => b.addEventListener('click', () => b.closest('.rev-item').classList.add('open')));
  }
  function testToggle(id, on, label) {
    return `<label class="toggle rev-toggle"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}> ${esc(label || 'Test me: hide the answers')}</label>`;
  }

  /* ---------------- views ---------------- */
  function viewHome() {
    const done = lessons.filter(l => store.done[l.id]).length;
    const daysDone = allDays.filter(d => store.plan[d.day]).length;
    const next = lessons.find(l => !store.done[l.id]);
    const totalMin = lessons.reduce((s, l) => s + (Number(l.minutes) || 0), 0);
    const meter = (label, a, b) => `<div class="meter"><div class="row"><span>${label}</span><b>${a}<span class="muted" style="font-size:.9rem"> / ${b}</span></b></div><div class="track"><i style="width:${b ? Math.round(a / b * 100) : 0}%"></i></div></div>`;
    return el(`<div class="page">
      <section class="hero">
        <div>
          <div class="eyebrow">From zero to AI engineer · Python · free and offline</div>
          <h1>Learn AI engineering <em>slowly, with real numbers.</em></h1>
          <p class="lead">Each idea starts with small numbers you can check by hand, then a picture, then code you can run. You will build real things: a chatbot, a document question-answerer, an agent with tools, and the tests that prove they work.</p>
          <div class="actions">
            <a class="btn" href="#${next ? 'lesson-' + next.id : 'roadmap'}">${done ? 'Continue: ' + esc(next ? next.title : 'roadmap') : 'Start lesson 1'}</a>
            <a class="btn ghost" href="#roadmap">See the 8-week roadmap</a>
          </div>
        </div>
        <div class="ladder part-list" aria-label="The five parts of the path">
          ${PARTS.map(([k, name, s], i) => `<a class="rung" href="#lesson-${(inPart(k)[0] || lessons[0] || { id: '' }).id}"><span class="q">${i + 1}</span><div><div class="t">${esc(name)}</div><div class="s">${esc(s)}</div></div></a>`).join('')}
        </div>
      </section>
      <section class="part">
        <h3>Your progress</h3>
        <div class="pg two">${meter('Lessons done', done, lessons.length)}${meter('Roadmap days done', daysDone, allDays.length)}</div>
        <p class="muted">Progress is saved in this browser only. ${lessons.length} lessons, about ${Math.round(totalMin / 60)} hours of reading, plus ${labs.length} labs you run on your laptop.</p>
      </section>
      <section class="part">
        <h3>How each lesson works</h3>
        <ol class="steps">
          <li><b>One line and a picture.</b> What the idea is, in everyday words.</li>
          <li><b>Real numbers first.</b> A small example you can check with a pen.</li>
          <li><b>See it move.</b> A player that walks through the idea one step at a time. Change the numbers and run it again.</li>
          <li><b>In code.</b> A short Python lab you can copy, run and change.</li>
          <li><b>Check yourself.</b> A few questions with hidden answers. Say your answer first, then look.</li>
        </ol>
      </section>
      <section class="part">
        <h3>What you need</h3>
        <ul>
          <li>A laptop with Python 3.10 or newer. Parts 1 to 3 need nothing else, not even the internet.</li>
          <li>For part 4 onwards: Ollama and a free AI model that runs on your own laptop (a one-time 4.7 GB download). Everything stays free: no account, no card, no API key. See <a href="#setup">Set up (Colab or laptop)</a>.</li>
          <li>About one hour a day for eight weeks. The <a href="#roadmap">roadmap</a> splits the work into days.</li>
        </ul>
      </section>
    </div>`);
  }


  /* ---------------- reading helpers: in-short card, folded side sections ---------------- */
  const SIDE = ["Common mistakes", "Where AI engineers use this"];
  const MAIN_SECTION = 'With real numbers';
  function foldSides(root) {
    $$('section.part', root).forEach(sec => {
      const h = $('h3', sec);
      const t = h ? h.textContent.trim() : '';
      if (t === MAIN_SECTION) sec.classList.add('main-idea');
      if (!SIDE.includes(t) || $('details.fold', sec)) return;
      const d = document.createElement('details');
      d.className = 'fold';
      const n = $$('li', sec).length;
      const sum = document.createElement('summary');
      sum.innerHTML = `<span class="fold-t">${esc(t)}</span><span class="fold-hint">${n ? n + ' short point' + (n === 1 ? '' : 's') : 'tap to open'}</span>`;
      d.appendChild(sum);
      while (h.nextSibling) d.appendChild(h.nextSibling);
      h.remove();
      sec.appendChild(d);
      sec.classList.add('folded');
    });
    $$('svg[role="img"]', root).forEach(svg => {
      const vb = (svg.getAttribute('viewBox') || '').split(/\s+/).map(Number);
      if (vb[2] >= 460 && !svg.parentElement.classList.contains('svg-scroll')) { const w = document.createElement('div'); w.className = 'svg-scroll'; svg.replaceWith(w); w.appendChild(svg); }
    });
  }
  const readMins = html => Math.max(1, Math.round(String(html).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 180));

  /* ---------------- revisit list: lessons and labs to look at again ---------------- */
  // keys are page hashes: "lesson-<id>" or "lab-<id>"
  const rvTitle = k => k.startsWith('lesson-') ? (L[k.slice(7)] || {}).title : k.startsWith('lab-') && LAB[k.slice(4)] ? 'Lab ' + LAB[k.slice(4)].num + ': ' + LAB[k.slice(4)].title : '';
  const isRevisit = k => !!(store.revisit || {})[k];
  const revisitCount = () => Object.keys(store.revisit || {}).filter(rvTitle).length;
  const rvLabel = k => isRevisit(k) ? 'In revisit list' : 'Revisit later';
  function actionRow(k, doneHtml) {
    return `<div class="pg-actions">${doneHtml || ''}
      <button class="btn small js-revisit ${isRevisit(k) ? 'rv-on' : 'ghost'}" type="button" aria-pressed="${isRevisit(k)}">${rvLabel(k)}</button>
      <a class="btn small ghost" href="#" data-jump-notes>My notes</a></div>`;
  }
  function wireActions(k) {
    $$('.js-revisit', main).forEach(b => b.addEventListener('click', () => {
      if (!store.revisit) store.revisit = {};
      if (store.revisit[k]) delete store.revisit[k]; else store.revisit[k] = { t: Date.now() };
      save();
      $$('.js-revisit', main).forEach(x => { x.classList.toggle('rv-on', isRevisit(k)); x.classList.toggle('ghost', !isRevisit(k)); x.setAttribute('aria-pressed', isRevisit(k)); x.textContent = rvLabel(k); });
      renderRail();
    }));
    $$('[data-jump-notes]', main).forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const box = $('.my-notes', main); if (!box) return;
      const d = $('details', box); if (d) d.open = true;
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const ta = $('.mn-in', box); if (ta) setTimeout(() => ta.focus({ preventScroll: true }), 400);
    }));
  }
  function agoText(t) {
    const days = Math.floor((Date.now() - t) / 86400000);
    return days <= 0 ? 'today' : days === 1 ? 'yesterday' : days + ' days ago';
  }
  function viewRevisit() {
    const keys = Object.keys(store.revisit || {}).filter(rvTitle).sort((a, b) => store.revisit[b].t - store.revisit[a].t);
    const noteOf = k => { try { const n = (JSON.parse(localStorage.getItem('study-notes-v1') || '{}')['ai:' + (k.startsWith('lesson-') ? k.slice(7) : k)] || {}).text || ''; return n.split('\n')[0].slice(0, 120); } catch (e) { return ''; } };
    const f = el(`<div class="page">
      <div class="head"><div class="eyebrow">Revise</div><h1>Revisit list</h1>
        <p class="lead">Lessons and labs you marked to look at again, newest first. Read the "In short" box, try the "Check yourself" questions, then remove it from the list.</p></div>
      ${keys.length ? `<div class="plist">${keys.map(k => `<div class="prow rv-row"><span class="num"></span>
        <span><a class="t" href="#${esc(k)}">${esc(rvTitle(k))}</a><span class="s rv-when">Added ${agoText(store.revisit[k].t)}${noteOf(k) ? ' · My note: ' + esc(noteOf(k)) : ''}</span></span>
        <span class="meta"><button class="btn small ghost" type="button" data-rm="${esc(k)}">Remove</button></span></div>`).join('')}</div>`
      : '<p class="muted">Nothing here yet. On any lesson or lab, press <b>Revisit later</b> to add it.</p>'}
    </div>`);
    f._after = () => $$('[data-rm]', main).forEach(b => b.addEventListener('click', () => { delete store.revisit[b.dataset.rm]; save(); renderRail(); route(); }));
    return f;
  }
  function viewLesson(id) {
    const l = L[id];
    if (!l) return notFound();
    const i = lessons.indexOf(l);
    const prev = lessons[i - 1], next = lessons[i + 1];
    const myLabs = (l.labs || []).map(x => LAB[x]).filter(Boolean);
    const f = el(`<div class="page">
      <div class="head">
        <div class="crumbs"><a href="#home">Home</a><span>/</span><span>${esc((PART[l.part] || [, ''])[1])}</span><span>/</span><span>Lesson ${i + 1} of ${lessons.length}</span></div>
        <h1>${esc(l.title)}</h1>
        <p class="lead">${esc(l.short || '')}</p>
        <div class="lesson-meta"><span>About ${esc(l.minutes)} minutes (${readMins(l.html)} min of reading)</span>${myLabs.length ? `<span>${myLabs.length} lab${myLabs.length > 1 ? 's' : ''}</span>` : ''}${store.done[l.id] ? '<span>Done</span>' : ''}</div>
        ${actionRow('lesson-' + l.id)}
      </div>
      ${l.revise ? `<div class="in-short"><div class="is-row"><span class="is-k">Idea</span><span>${l.revise.idea}</span></div><div class="is-row"><span class="is-k">Remember</span><span>${l.revise.remember}</span></div></div>` : ''}
      ${l.html}
      ${lessonEnd(l, myLabs)}
      ${NOTES.box('ai:' + l.id, l.title, 'lesson-' + l.id)}
      <div class="done-bar"><button class="btn ${store.done[l.id] ? 'is-done' : ''}" type="button" id="doneBtn">${store.done[l.id] ? 'Done. Click to undo' : 'Mark this lesson as done'}</button>
        <button class="btn js-revisit ${isRevisit('lesson-' + l.id) ? 'rv-on' : 'ghost'}" type="button" aria-pressed="${isRevisit('lesson-' + l.id)}">${rvLabel('lesson-' + l.id)}</button></div>
      <nav class="pager" aria-label="Lessons">
        ${prev ? `<a href="#lesson-${prev.id}"><small>Previous</small>${esc(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a class="next" href="#lesson-${next.id}"><small>Next</small>${esc(next.title)}</a>` : `<a class="next" href="#labs"><small>Next</small>All labs</a>`}
      </nav>
    </div>`);
    f._after = () => {
      wireQa(main);
      foldSides(main);
      wireActions('lesson-' + l.id);
      if (window.AICOACH) {
        AICOACH.wireChecks(main, { topic: 'Lesson: ' + l.title, setupHref: '#ai-helper' });
        $('.done-bar', main).before(AICOACH.panel({
          mode: 'explain', title: 'Stuck? Ask the AI about this lesson', taskLimit: 10000, setupHref: '#ai-helper',
          intro: 'Ask about any step, number or word in this lesson. Needs internet and your free key.',
          placeholder: 'For example: why do we divide by both lengths?', button: 'Explain',
          context: () => ({ task: 'Lesson: ' + l.title + '\n' + (l.short || '') + '\n\n' + plain(l.html) })
        }));
      }
      const b = $('#doneBtn');
      b.addEventListener('click', () => {
        store.done[l.id] = !store.done[l.id]; save();
        b.classList.toggle('is-done', !!store.done[l.id]);
        b.textContent = store.done[l.id] ? 'Done. Click to undo' : 'Mark this lesson as done';
        renderRail();
      });
    };
    return f;
  }
  function lessonEnd(l, myLabs) {
    let h = '';
    if (l.quiz && l.quiz.length) {
      h += `<section class="part quiz-part"><h3>Check yourself</h3><p class="muted">Say your answer out loud or write it down, then press the button.</p>
        ${qaList(l.quiz.map((q, n) => ({ name: `${n + 1}. ${q.q}`, ans: `<p>${q.a}</p>`, q: plain(q.q), ref: plain(q.a) })), 'quiz', true)}</section>`;
    }
    if (myLabs.length) {
      h += `<section class="part"><h3>Try it yourself</h3><ul>${myLabs.map(lab => `<li><a href="#lab-${lab.id}">Lab ${lab.num}: ${esc(lab.title)}</a>. ${esc(lab.shows)}</li>`).join('')}</ul>
        <p class="muted">The lab files are in the <code>labs</code> folder next to this page. Open a terminal in that folder and run the command shown on the lab page.</p></section>`;
    }
    return h;
  }

  function viewRoadmap() {
    const f = el(`<div class="page">
      <div class="head"><div class="eyebrow">Begin</div><h1>8-week roadmap</h1>
        <p class="lead">About one hour a day, five or six days a week. Tick a day when you finish it. If a day takes two sittings, that is normal: understanding beats speed.</p></div>
      ${roadmap.map(w => `<section class="part"><h3>Week ${esc(w.week)}: ${esc(w.title)}</h3>${w.goal ? `<p>${w.goal}</p>` : ''}
        <div class="week">${(w.days || []).map(d => `<div class="day ${store.plan[d.day] ? 'done' : ''}">
          <input type="checkbox" id="day${esc(d.day)}" data-day="${esc(d.day)}" ${store.plan[d.day] ? 'checked' : ''} aria-label="Day ${esc(d.day)} done">
          <label for="day${esc(d.day)}"><div class="dt"><span class="dn">Day ${esc(d.day)}</span><span class="dtitle">${esc(d.title)}</span></div>
          <ul>${(d.do || []).map(x => `<li>${x}</li>`).join('')}</ul></label></div>`).join('')}</div></section>`).join('')}
    </div>`);
    f._after = () => $$('input[data-day]', main).forEach(cb => cb.addEventListener('change', () => {
      store.plan[cb.dataset.day] = cb.checked; save();
      cb.closest('.day').classList.toggle('done', cb.checked);
    }));
    return f;
  }

  function viewLabs() {
    const row = lab => `<a class="prow lab" href="#lab-${lab.id}"><span class="num">${esc(lab.num)}</span>
      <span><span class="t">${esc(lab.title)}</span><br><span class="s">${esc(lab.shows)}</span></span>
      <span class="meta"><span class="pill ${lab.offline ? 'easy' : 'topic'}">${lab.offline ? 'Python only, free' : 'Free AI model'}</span></span></a>`;
    const off = labs.filter(l => l.offline), api = labs.filter(l => !l.offline);
    return el(`<div class="page">
      <div class="head"><div class="eyebrow">Practise</div><h1>Hands-on labs</h1>
        <p class="lead">${labs.length} small Python programs, one or two per lesson. Each prints its working step by step, so you can compare it with the lesson's numbers. Read the code first, run it, then change one thing and run it again.</p></div>
      <section class="part"><h3>Two ways to run a lab</h3>${runWays(null)}<p>Labs marked <b>Python only</b> need nothing else. Labs marked <b>Free AI model</b> need an AI model: a free key (either way) or Ollama (laptop only). See <a href="#setup">Set up</a> for the differences.</p></section>
      <section class="part"><h3>How every model lab starts</h3><p>Each model lab is one file you can copy anywhere. Its first lines read three settings, <code>LLM_BASE_URL</code>, <code>LLM_API_KEY</code> and <code>LLM_MODEL</code>, from a <code>.env</code> file (or the environment), then make a client with the standard <code>openai</code> library. Copy <code>.env.example</code> to <code>.env</code> and fill it in once (see <a href="#setup">Set up</a>).</p><pre data-snip="bash" data-name="labs/.env.example">${esc(D.helper || '')}</pre></section>
      <section class="part"><h3>Python only (${off.length})</h3><div class="plist">${off.map(row).join('')}</div></section>
      <section class="part"><h3>With a free AI model (${api.length})</h3><div class="plist">${api.map(row).join('') || '<div class="empty">None yet.</div>'}</div></section>
    </div>`);
  }
  function viewLab(id) {
    const lab = LAB[id];
    if (!lab) return notFound();
    const i = labs.indexOf(lab);
    const prev = labs[i - 1], next = labs[i + 1];
    const f = el(`<div class="page">
      <div class="head"><div class="crumbs"><a href="#labs">Labs</a><span>/</span><span>Lab ${esc(lab.num)}</span></div>
        <h1>Lab ${esc(lab.num)}: ${esc(lab.title)}</h1>
        <p class="lead">${esc(lab.shows)}</p>
        <div class="lesson-meta"><span>${lab.offline ? 'Python only, free' : 'Free AI model (a free key or Ollama)'}</span>${lab.lessons.map(x => L[x] ? `<span>From the lesson <a href="#lesson-${x}">${esc(L[x].title)}</a></span>` : '').join('')}</div>
        ${actionRow('lab-' + lab.id)}</div>
      <section class="part"><h3>Run it: choose one way</h3>${runWays(lab)}<p class="muted">Needs: ${esc(lab.needs)}</p></section>
      <section class="part"><h3>The code</h3><div data-lab="${esc(lab.id)}"></div></section>
      <div id="labCoach"></div>
      ${NOTES.box('ai:lab-' + lab.id, lab.title, 'lab-' + lab.id)}
      <nav class="pager" aria-label="Labs">
        ${prev ? `<a href="#lab-${prev.id}"><small>Previous lab</small>${esc(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a class="next" href="#lab-${next.id}"><small>Next lab</small>${esc(next.title)}</a>` : ''}
      </nav></div>`);
    f._after = () => {
      wireActions('lab-' + lab.id);
      const slot = $('#labCoach', main);
      if (!slot || !window.AICOACH) return;
      slot.replaceWith(AICOACH.panel({
        mode: 'explain', title: 'Stuck on this code? Ask the AI', taskLimit: 9000, setupHref: '#ai-helper',
        intro: 'Ask about any line of this lab. Needs internet and your free key.',
        placeholder: 'For example: what does zip(a, b) do in the dot function?', button: 'Explain',
        context: () => ({ task: 'Lab ' + lab.num + ': ' + lab.title + '\n' + lab.shows + '\n\nPython code:\n' + lab.code })
      }));
    };
    return f;
  }

  function viewGlossary(printing) {
    const terms = (D.glossary || []).slice().sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }));
    const letters = [...new Set(terms.map(t => t.term[0].toUpperCase()))];
    const item = t => `<div class="gl-item" data-q="${esc((t.term + ' ' + t.def).toLowerCase())}"><dt>${esc(t.term)}</dt><dd>${t.def}${t.see && L[t.see] ? `<a class="gl-see" href="#lesson-${t.see}">Lesson: ${esc(L[t.see].title)}</a>` : ''}</dd></div>`;
    const f = el(`<div class="page">
      <div class="head"><div class="eyebrow">Revise</div><h1>Glossary</h1>
        <p class="lead">${terms.length} words you will hear in AI engineering, each in one or two plain sentences.</p></div>
      ${printing ? '' : '<input class="gl-filter" id="glFilter" type="search" placeholder="Filter the terms, for example: token" aria-label="Filter the glossary">'}
      <section class="part">${letters.map(c => `<div class="gl-group"><h4 class="gl-letter">${esc(c)}</h4><dl class="gl-list">${terms.filter(t => t.term[0].toUpperCase() === c).map(item).join('')}</dl></div>`).join('')}
        <p class="empty" id="glNone" hidden>No term matches. Try a shorter word.</p></section>
    </div>`);
    f._after = () => {
      const box = $('#glFilter');
      if (!box) return;
      box.addEventListener('input', () => {
        const q = box.value.trim().toLowerCase();
        let shown = 0;
        $$('.gl-group', main).forEach(g => {
          let n = 0;
          $$('.gl-item', g).forEach(it => { const ok = !q || it.dataset.q.includes(q); it.hidden = !ok; n += ok; });
          g.hidden = !n; shown += n;
        });
        $('#glNone').hidden = !!shown;
      });
      const want = (location.hash.split('?q=')[1] || '');
      if (want) { box.value = decodeURIComponent(want); box.dispatchEvent(new Event('input')); }
    };
    return f;
  }

  function viewRevision(printing) {
    const on = !printing && store.revTest;
    const f = el(`<div class="page">
      <div class="head"><div class="eyebrow">Revise</div><h1>Quick revision</h1>
        <p class="lead">The whole path on a few pages: the key idea of every lesson and the one thing to remember. Use it the night before an interview, or at the end of each week.</p></div>
      ${printing ? '' : `<p>${testToggle('revTest', on)}</p><p class="muted">With Test me on, the answers hide. Say the idea out loud first, then press <b>Show the answer</b>.</p>`}
      ${PARTS.map(([k, name]) => inPart(k).length ? `<section class="part"><h3>${esc(name)}</h3>${qaList(inPart(k).map(l => ({
        name: `<a href="#lesson-${l.id}">${esc(l.title)}</a>`,
        ans: `<p>${l.revise ? l.revise.idea : ''}</p><p class="muted">Remember: ${l.revise ? l.revise.remember : ''}</p>`,
        q: `What is the key idea of the lesson "${l.title}", and one thing worth remembering from it?`,
        ref: l.revise ? plain(l.revise.idea + ' Remember: ' + l.revise.remember) : ''
      })), 'rev', on)}</section>` : '').join('')}
    </div>`);
    f._after = () => {
      wireQa(main);
      if (window.AICOACH) AICOACH.wireChecks(main, { topic: 'Quick revision of an AI engineering course', setupHref: '#ai-helper' });
      const t = $('#revTest');
      if (t) t.addEventListener('change', () => {
        store.revTest = t.checked; save();
        $$('.rev-list.rev', main).forEach(x => { x.classList.toggle('testing', t.checked); $$('.rev-item', x).forEach(i => i.classList.remove('open')); });
      });
    };
    return f;
  }

  function viewInterview(printing) {
    const qs = D.interview || [];
    const topics = [...new Set(qs.map(q => q.topic))];
    const on = !printing && store.intTest;
    const f = el(`<div class="page">
      <div class="head"><div class="eyebrow">Practise</div><h1>Interview questions</h1>
        <p class="lead">${qs.length} questions that AI engineering interviews often ask, with short model answers. Answer out loud in under a minute, then compare. A good answer has one plain-words definition, one example with numbers, and one trade-off.</p></div>
      ${printing ? '' : `<p>${testToggle('intTest', on)}</p>`}
      ${topics.map(t => `<section class="part"><h3>${esc(t)}</h3>${qaList(qs.filter(q => q.topic === t).map(q => ({
        name: q.q, ans: `<p>${q.a}</p>`, q: plain(q.q), ref: plain(q.a)
      })), 'int', on)}</section>`).join('')}
    </div>`);
    f._after = () => {
      wireQa(main);
      if (window.AICOACH) AICOACH.wireChecks(main, { topic: 'AI engineering job interview practice', setupHref: '#ai-helper' });
      const t = $('#intTest');
      if (t) t.addEventListener('change', () => {
        store.intTest = t.checked; save();
        $$('.rev-list.int', main).forEach(x => { x.classList.toggle('testing', t.checked); $$('.rev-item', x).forEach(i => i.classList.remove('open')); });
      });
    };
    return f;
  }

  function viewStatic(id) { return () => fromTpl('tpl-' + id); }
  function notFound() {
    return el(`<div class="page"><div class="head"><h1>That page does not exist</h1><p class="lead">The link may be old. <a href="#home">Go to the home page</a>.</p></div></div>`);
  }

  /* ---------------- search ---------------- */
  const sBox = $('#searchBox'), sRes = $('#searchResults');
  const PAGES = [['roadmap', '8-week roadmap'], ['setup', 'Set up (Colab or laptop)'], ['python', 'Python for the labs'], ['labs', 'Hands-on labs'], ['glossary', 'Glossary'], ['revision', 'Quick revision'], ['interview', 'Interview questions'], ['sources', 'Further reading'], ['ai-helper', 'AI helper (free key)']];
  let sSel = 0, sItems = [];
  function doSearch() {
    const q = sBox.value.trim().toLowerCase();
    if (!q) { sRes.hidden = true; return; }
    const has = s => String(s || '').toLowerCase().includes(q);
    sItems = [
      ...lessons.filter(l => has(l.title + ' ' + l.short)).map(l => ['#lesson-' + l.id, l.title, 'Lesson']),
      ...(D.glossary || []).filter(g => has(g.term)).map(g => ['#glossary?q=' + encodeURIComponent(g.term), g.term, 'Glossary']),
      ...labs.filter(l => has(l.title + ' ' + l.shows + ' ' + l.file)).map(l => ['#lab-' + l.id, 'Lab ' + l.num + ': ' + l.title, 'Lab']),
      ...PAGES.filter(([, n]) => has(n)).map(([h, n]) => ['#' + h, n, 'Page']),
      ...(q.length >= 3 ? lessons.filter(l => !has(l.title + ' ' + l.short) && has(l.html.replace(/<[^>]+>/g, ' '))).map(l => ['#lesson-' + l.id, l.title, 'Mentioned in lesson']) : [])
    ].slice(0, 10);
    sSel = 0;
    sRes.innerHTML = sItems.length ? sItems.map(([h, n, k], i) => `<a href="${h}" class="${i === 0 ? 'sel' : ''}">${esc(n)}<small>${esc(k)}</small></a>`).join('') : '<div class="empty" style="padding:12px">Nothing found. Try "token", "RAG" or "agent".</div>';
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
    home: viewHome, roadmap: viewRoadmap, setup: viewStatic('setup'), python: viewStatic('python'), labs: viewLabs, glossary: () => viewGlossary(),
    revision: () => viewRevision(), interview: () => viewInterview(),
    revisit: viewRevisit,
    notes: () => { const f = el(NOTES.pageHtml('ai:', 'My notes')); f._after = () => NOTES.wirePage(main, 'ai:'); return f; }, sources: viewStatic('sources'),
    'ai-helper': () => { const f = el(AICOACH.settingsHtml()); f._after = () => AICOACH.wireSettings(main); return f; }
  };
  function route() {
    const raw = decodeURIComponent(location.hash.slice(1)) || 'home';
    const h = raw.split('?')[0];
    let frag;
    if (h.startsWith('lesson-')) frag = viewLesson(h.slice(7));
    else if (h.startsWith('lab-')) frag = viewLab(h.slice(4));
    else frag = (ROUTES[h] || notFound)();
    const after = frag._after;
    main.innerHTML = '';
    main.appendChild(frag);
    mount(main);
    if (after) after();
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
  function printTrace(id) {
    const def = window.TRACE && TRACE.get(id);
    if (!def) return '';
    const inp = {};
    (def.inputs || []).forEach(x => { inp[x.id] = x.value; });
    let frames;
    try { frames = def.run(inp, TRACE.T); } catch (e) { return ''; }
    if (!Array.isArray(frames) || !frames.length) return '';
    const inputs = (def.inputs || []).map(x => `<span class="var"><span class="k">${esc(x.label)}</span><span class="v">${esc(String(x.value).replace(/\n/g, ' / '))}</span></span>`).join('');
    let list = frames, skipped = 0;
    if (frames.length > 30) { skipped = frames.length - 28; list = frames.slice(0, 26).concat(frames.slice(-2)); }
    const body = list.map((f, i) => {
      const realIndex = skipped && i >= 26 ? frames.length - (list.length - i) : i;
      return `${skipped && i === 26 ? `<div class="dry-gap">... ${skipped} more steps (the website shows every step) ...</div>` : ''}
        <div class="dry-step"><span class="dry-n">${realIndex + 1}</span><div class="dry-body">${renderFrame(f)}</div></div>`;
    }).join('');
    return `<p class="muted">The website has a player here. In print, here are its steps for the sample input.</p><div class="dry">${inputs ? `<div class="pl-vars">${inputs}</div>` : ''}${body}</div>`;
  }
  function printFill(root) {
    $$('[data-lab]', root).forEach(h => {
      const lab = LAB[h.dataset.lab];
      if (!lab) { h.remove(); return; }
      const wrap = codeBlock(lab.code, 'python', 'labs/' + lab.file);
      $('.copy', wrap).remove();
      h.outerHTML = wrap.outerHTML + runLine(lab);
    });
    $$('pre[data-snip]', root).forEach(p => { const w = codeBlock(snipText(p), p.dataset.snip, p.dataset.name); $('.copy', w).remove(); p.replaceWith(w); });
    $$('[data-tracer]', root).forEach(h => { h.outerHTML = printTrace(h.dataset.tracer); });
  }
  function renderPrint() {
    document.documentElement.setAttribute('data-theme', 'light');
    document.body.classList.add('print');
    const chapter = (id, html) => `<section class="print-chapter" id="${id}">${html}</section>`;
    const embedded = new Set(lessons.flatMap(l => Array.from(l.html.matchAll(/data-lab="([^"]+)"/g), m => m[1])));
    let html = chapter('home', `<div class="page">
      <div class="cover">
        <div class="eyebrow">From zero to AI engineer · Python</div>
        <h1>AI Engineering Playbook</h1>
        <p class="lead">${lessons.length} lessons that start with small numbers you can check by hand, ${labs.length} runnable Python labs, an 8-week roadmap, a glossary and interview practice.</p>
        <p class="muted">Built November 2026. Every lab was run before publishing. The website version (AI Engineering Playbook.html) has step-by-step players you can run with your own numbers, and the lab files are in the labs folder.</p>
      </div>
      <h2>Contents</h2>
      <div class="toc">
        <div><h4>Begin</h4><a href="#roadmap">8-week roadmap</a><a href="#setup">Set up (Colab or laptop)</a><a href="#python">Python for the labs</a><h4 style="margin-top:10px">At the end</h4><a href="#labs">All labs</a><a href="#revision">Quick revision</a><a href="#interview">Interview questions</a><a href="#glossary">Glossary</a><a href="#sources">Further reading</a></div>
        ${[PARTS.slice(0, 3), PARTS.slice(3)].map(group => `<div>${group.map(([k, name]) => `<h4>${esc(name)}</h4>${inPart(k).map(l => `<a href="#lesson-${l.id}">${lessons.indexOf(l) + 1}. ${esc(l.title)}</a>`).join('')}`).join('<div style="height:8px"></div>')}</div>`).join('')}
      </div></div>`);
    html += chapter('roadmap', tplHtml(viewRoadmap()));
    html += chapter('setup', tplHtml(fromTpl('tpl-setup')));
    html += chapter('python', tplHtml(fromTpl('tpl-python')));
    lessons.forEach((l, i) => {
      const myLabs = (l.labs || []).map(x => LAB[x]).filter(Boolean);
      const quiz = (l.quiz || []).map((q, n) => ({ name: `${n + 1}. ${q.q}`, ans: `<p>${q.a}</p>` }));
      html += chapter('lesson-' + l.id, `<div class="page">
        <div class="head"><div class="eyebrow">Lesson ${i + 1} · ${esc((PART[l.part] || [, ''])[1])} · about ${esc(l.minutes)} minutes</div><h1>${esc(l.title)}</h1><p class="lead">${esc(l.short || '')}</p></div>
        ${l.html}
        ${quiz.length ? `<section class="part"><h3>Check yourself</h3>${qaList(quiz, 'quiz', false)}</section>` : ''}
        ${myLabs.length ? `<section class="part"><h3>Try it yourself</h3><ul>${myLabs.map(lab => `<li><a href="#lab-${lab.id}">Lab ${lab.num}: ${esc(lab.title)}</a> ${embedded.has(lab.id) ? '' : ' (full code in the labs chapter)'}</li>`).join('')}</ul></section>` : ''}
      </div>`);
    });
    html += chapter('labs', `<div class="page"><div class="head"><div class="eyebrow">Practise</div><h1>All labs</h1><p class="lead">Every lab at a glance. Most of the code is printed inside its lesson; the rest, and the settings file, follow below. The same files are in the labs folder, ready to run.</p></div>
      <table class="mini"><tr><th>Lab</th><th>What it shows</th><th>Needs</th></tr>${labs.map(lab => `<tr><td><a href="#lab-${lab.id}">${esc(lab.num)} ${esc(lab.title)}</a></td><td>${esc(lab.shows)}</td><td>${lab.offline ? 'Python only' : 'Python + free AI model'}</td></tr>`).join('')}</table></div>`);
    html += `<section class="print-chapter" id="lab-env"><div class="page"><h3>How every model lab starts</h3><p>Each model lab is one file you can copy anywhere. Its first lines read three settings, <code>LLM_BASE_URL</code>, <code>LLM_API_KEY</code> and <code>LLM_MODEL</code>, from a <code>.env</code> file (or the environment), then make a client with the standard <code>openai</code> library. Copy <code>.env.example</code> to <code>.env</code> and fill it in once (see <a href="#setup">Set up</a>).</p><pre data-snip="bash" data-name="labs/.env.example">${esc(D.helper || '')}</pre></div></section>`;
    labs.filter(lab => !embedded.has(lab.id)).forEach(lab => {
      html += `<section class="print-chapter" id="lab-${lab.id}"><div class="page"><div class="head"><div class="eyebrow">Lab ${esc(lab.num)}</div><h2>${esc(lab.title)}</h2><p>${esc(lab.shows)}</p></div><div data-lab="${esc(lab.id)}"></div></div></section>`;
    });
    html += chapter('revision', tplHtml(viewRevision(true)));
    html += chapter('interview', tplHtml(viewInterview(true)));
    html += chapter('glossary', tplHtml(viewGlossary(true)));
    html += chapter('sources', tplHtml(fromTpl('tpl-sources')));
    main.innerHTML = html;
    printFill(main);
    $$('a[href^="http"]', main).forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
    document.body.setAttribute('data-print-ready', '1');
  }

  if (window.PRINT_MODE) {
    renderPrint();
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

  /* ---------------- Hinglish notes: on (default) or off ---------------- */
  const hinBtn = $('#hinBtn');
  function applyHinglish() {
    const off = store.hinglish === 'off';
    if (off) document.documentElement.setAttribute('data-hinglish', 'off');
    else document.documentElement.removeAttribute('data-hinglish');
    if (hinBtn) {
      const label = 'Hinglish notes: ' + (off ? 'off' : 'on') + '. Click to ' + (off ? 'show' : 'hide') + ' them.';
      hinBtn.setAttribute('aria-label', label); hinBtn.title = label;
    }
  }
  if (hinBtn) hinBtn.addEventListener('click', () => { store.hinglish = store.hinglish === 'off' ? 'on' : 'off'; save(); applyHinglish(); });
  applyHinglish();

  renderRail();
  route();
})();
