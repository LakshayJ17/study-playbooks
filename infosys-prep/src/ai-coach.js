/* AI coach, shared by both playbooks (keep ai-engineering/src/ai-coach.js and
   infosys-prep/src/ai-coach.js identical).

   The reader pastes their own free API key (Google Gemini or Groq). The key is kept in this
   browser's localStorage only, never in the page file, and requests go straight from the
   browser to the provider. Two jobs:
     coach:   the reader describes an approach or answer; the AI says whether it is heading the
              right way, without revealing the reference solution.
     explain: the reader is stuck on a solution or lesson; the AI explains that part slowly. */
(function (root) {
  'use strict';
  const KEY = 'ai-coach-v1';
  const PROVIDERS = {
    gemini: {
      name: 'Google Gemini', model: 'gemini-3.8-flash', other: 'gemini-3.5-flash-lite',
      keyUrl: 'https://aistudio.google.com/apikey', keyHint: 'starts with AIza'
    },
    groq: {
      name: 'Groq', model: 'openai/gpt-oss-120b', other: 'llama-3.3-70b-versatile',
      keyUrl: 'https://console.groq.com/keys', keyHint: 'starts with gsk_'
    }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let cfg = { provider: 'gemini', keys: {}, models: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') cfg = Object.assign(cfg, s); } catch (e) { /* storage blocked */ }
  function saveCfg() { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) { /* ignore */ } }
  const provider = () => (PROVIDERS[cfg.provider] ? cfg.provider : 'gemini');
  const keyOf = p => (cfg.keys || {})[p || provider()] || '';
  const modelOf = p => ((cfg.models || {})[p || provider()] || PROVIDERS[p || provider()].model).trim();
  const ready = () => !!keyOf();

  /* ---------- one request to the chosen provider ---------- */
  async function call(system, user) {
    const p = provider(), key = keyOf(p), model = modelOf(p);
    if (!key) throw new Error('No key yet. Open the AI helper page and paste your free key.');
    if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new Error('You are offline. The AI helper needs internet; everything else in the playbook works offline.');
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 90000);
    let res, data;
    try {
      if (p === 'gemini') {
        res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
          method: 'POST', signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
          body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts: [{ text: user }] }] })
        });
      } else {
        res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST', signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
          body: JSON.stringify({ model, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] })
        });
      }
      data = await res.json().catch(() => ({}));
    } catch (e) {
      if (e && e.name === 'AbortError') throw new Error('The AI took too long to answer. Try again in a moment.');
      throw new Error('Could not reach ' + PROVIDERS[p].name + '. Check your internet connection and try again.');
    } finally { clearTimeout(timer); }
    if (!res.ok) {
      const msg = (data && data.error && (data.error.message || data.error)) || ('HTTP ' + res.status);
      if (res.status === 401 || res.status === 403 || /api key|invalid.*key|unauthori[sz]ed/i.test(String(msg))) throw new Error('The key was not accepted. Copy it again on the AI helper page. (' + msg + ')');
      if (res.status === 429) throw new Error('Free limit reached for now. Wait a minute (or until tomorrow for a daily limit) and try again.');
      if (res.status === 404 || /model/i.test(String(msg))) throw new Error('The model "' + model + '" was not found. On the AI helper page, try the other suggested model. (' + msg + ')');
      throw new Error(PROVIDERS[p].name + ' returned an error: ' + msg);
    }
    let text = '';
    if (p === 'gemini') {
      const cand = (data.candidates || [])[0];
      text = cand && cand.content ? (cand.content.parts || []).filter(x => x.text && !x.thought).map(x => x.text).join('') : '';
      if (!text && data.promptFeedback && data.promptFeedback.blockReason) throw new Error('Gemini declined this request (' + data.promptFeedback.blockReason + '). Try rewording it.');
    } else {
      const m = ((data.choices || [])[0] || {}).message || {};
      text = String(m.content || '').replace(/<think>[\s\S]*?<\/think>/g, '');
    }
    text = text.trim();
    if (!text) throw new Error('The AI sent an empty answer. Try again, or switch to the other suggested model.');
    return text;
  }

  /* ---------- prompts ---------- */
  const STYLE = 'The student is a fresher in India preparing for a job. Write in simple English with short sentences. No emoji, no hype.';
  const PROMPTS = {
    coach: level => `You are a patient coach. ${STYLE}
The student is solving the task below WITHOUT looking at the reference solution, and describes their approach or answer. You can see the reference privately.
Tell them whether their thinking is heading in the right direction, WITHOUT revealing the solution.
Rules:
- Never write code. Never state the full method, the key trick or the final answer. Never quote the reference.
- First line: exactly one verdict: "On the right track", "Partly right" or "Not yet".
- Then at most 3 short bullet points: what is good; what is missing or wrong, asked as a question or a gentle hint; one small next step (for example: dry-run your idea on the sample by hand, or check what happens when n is 100000).
- Many tasks have more than one correct method. Judge the student's own idea on correctness and speed, NOT on how similar it is to the reference. A different method that is correct and fast enough is "On the right track".
- If the idea is correct but too slow for the limits, say so and ask what the limits allow, without naming the faster technique.
- If the idea is fully correct, confirm it and name one edge case to check.
- Hint size: ${level > 1 ? 'BIGGER hint: you may name the general direction or the kind of technique, but still no code, no step-by-step method and no final answer.' : 'SMALLEST useful nudge.'}
- Under 120 words.`,
    code: level => `You are a careful code reviewer and coach. ${STYLE}
The student wrote code for the task below and wants it checked. You can see a correct reference solution and some test cases privately.
How to check, before you answer:
1. Trace the student's code by hand on the sample input, and on one or two of the small private tests. Compare the printed output with the expected output exactly (spaces, new lines, upper or lower case).
2. Check: the input is read in the given format; int overflow in Java (sums and counts that can pass 2,147,483,647 need long); edge cases (n = 1, all values equal, negative numbers, no valid answer); off-by-one mistakes; speed against the limits (estimate the steps for the largest n); compile problems (missing import, the class must be Main in Java).
Reply format:
- First line: exactly one verdict: "Looks correct", "Almost there" or "Has a bug".
- Then at most 4 short bullet points. Point to the exact line or variable. For a bug, give a small input where it fails, what the code prints and what it should print.
- One bullet with the time complexity of THEIR code and whether it fits the limits.
- ${level > 1 ? 'The student asked to see the fix: show only the corrected lines (at most 8 lines of code) with one line on why. Never the whole program.' : 'Do not rewrite their code and never paste the reference. For each problem give a hint to fix it, not the fixed code.'}
- If the code is correct, say so, add at most one small style tip (a clearer name, removing unused code), and stop.
- Judge their own method: a different method that is correct and fast enough is fine. Only report a bug you actually traced.
- If the student writes in Hindi or Hinglish, answer in the same style. Under 170 words.`,
    answer: () => `You mark a student's answer to a short quiz question. ${STYLE}
Compare the student's answer with the reference answer (both are given). Judge the meaning, not the exact words or format; equal numbers written differently are equal.
- First line: exactly one verdict: "Correct", "Partly correct" or "Not correct".
- If correct: one short sentence saying what they got right, then stop. No extra hints, no edge cases, no extra questions.
- If partly correct or not correct: at most 3 short bullets: what is right, what is missing or wrong, and the correct idea in one line.
- Under 80 words.`,
    explain: () => `You are a patient teacher. ${STYLE}
The student is reading the material below and is stuck on one part. Explain only what they ask about.
Use a tiny worked example with real numbers when it helps, show each step, and keep it under 220 words.
You may quote short pieces of the given code. If the student writes in Hindi or Hinglish, answer in the same style.`
  };

  /* ---------- tiny safe markdown for replies ---------- */
  function md(text) {
    const blocks = [];
    let t = esc(text).replace(/```[a-zA-Z]*\n?([\s\S]*?)```/g, (_, code) => { blocks.push(code); return `\u0000${blocks.length - 1}\u0000`; });
    t = t.replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/`([^`\n]+)`/g, '<code>$1</code>');
    const out = [];
    let list = null;
    t.split('\n').forEach(line => {
      const m = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
      if (m) { if (!list) { list = []; out.push(list); } list.push(m[1]); return; }
      list = null;
      if (line.trim()) out.push(line.trim()); else out.push('');
    });
    let html = '', para = [];
    const flush = () => { if (para.length) { html += `<p>${para.join(' ')}</p>`; para = []; } };
    out.forEach(x => {
      if (Array.isArray(x)) { flush(); html += `<ul>${x.map(i => `<li>${i}</li>`).join('')}</ul>`; }
      else if (x === '') flush();
      else if (/^\u0000\d+\u0000$/.test(x)) { flush(); html += x; }
      else para.push(x);
    });
    flush();
    return html.replace(/\u0000(\d+)\u0000/g, (_, i) => `<pre class="coach-code"><code>${blocks[Number(i)]}</code></pre>`);
  }

  const clip = (s, n) => { s = String(s || '').replace(/\s+\n/g, '\n').replace(/[ \t]+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + ' …' : s; };

  /* ---------- UI pieces ---------- */
  function setupLink(href) {
    return `<p class="coach-note">To use this, paste a free Gemini or Groq key once on the <a href="${href}">AI helper</a> page. It needs internet.</p>`;
  }
  function status() {
    const p = provider();
    return ready() ? `Using ${PROVIDERS[p].name} (${esc(modelOf(p))})` : 'Not set up yet';
  }

  /* drafts typed into a panel, kept per page (draftKey) so switching apps on a phone loses nothing */
  const DRAFTS = 'ai-coach-drafts-v1';
  function loadDraft(k, m) { try { return ((JSON.parse(localStorage.getItem(DRAFTS) || '{}')[k]) || {})[m] || ''; } catch (e) { return ''; } }
  function saveDraft(k, m, v) {
    try {
      const all = JSON.parse(localStorage.getItem(DRAFTS) || '{}');
      all[k] = Object.assign({}, all[k], { [m]: v.slice(0, 12000) });
      localStorage.setItem(DRAFTS, JSON.stringify(all));
    } catch (e) { /* storage blocked */ }
  }

  /* opts: {mode: 'coach'|'explain'|'code', title, intro, placeholder, button, context(): {task, reference?, extra?}, setupHref, taskLimit, cls,
           codeCheck: true adds a "My approach | My code" switch; texts: {coach|code: {intro, placeholder, button}}; draftKey} */
  const MORE_LABEL = { coach: 'Give me a bigger hint', code: 'Show me the fix' };
  const EMPTY_MSG = { answer: 'Write your answer first.', coach: 'Write your approach first, even two lines.', code: 'Paste your code first.', explain: 'Write what confuses you first.' };
  function panel(opts) {
    const box = document.createElement('section');
    box.className = 'part coach' + (opts.cls ? ' ' + opts.cls : '');
    let mode = opts.mode;
    const T = m => Object.assign({ intro: opts.intro, placeholder: opts.placeholder, button: opts.button }, (opts.texts || {})[m]);
    box.innerHTML = `<h3>${esc(opts.title)}</h3>
      ${opts.codeCheck ? '<div class="seg coach-modes" role="group" aria-label="What should the AI check?"><button type="button" data-m="coach" aria-pressed="true">My approach</button><button type="button" data-m="code" aria-pressed="false">My code</button></div>' : ''}
      <p class="coach-intro"${T(mode).intro ? '' : ' hidden'}>${T(mode).intro || ''}</p>
      <textarea rows="4" placeholder="${esc(T(mode).placeholder || '')}" aria-label="${esc(opts.title)}"></textarea>
      <div class="coach-row">
        <button class="btn small" type="button" data-act="ask">${esc(T(mode).button || 'Ask')}</button>
        ${opts.mode === 'coach' ? '<button class="btn small ghost" type="button" data-act="more" hidden>Give me a bigger hint</button>' : ''}
        <span class="coach-status"></span>
      </div>
      <div class="coach-out" hidden aria-live="polite"></div>
      ${ready() ? '' : setupLink(opts.setupHref || '#ai-helper')}`;
    const ta = box.querySelector('textarea'), out = box.querySelector('.coach-out'), st = box.querySelector('.coach-status');
    const ask = box.querySelector('[data-act="ask"]'), more = box.querySelector('[data-act="more"]'), intro = box.querySelector('.coach-intro');
    let lastReply = '';
    function setMode(m) {
      if (opts.draftKey) saveDraft(opts.draftKey, mode, ta.value);
      mode = m;
      const t = T(m);
      box.querySelectorAll('.coach-modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m ? 'true' : 'false'));
      intro.innerHTML = t.intro || ''; intro.hidden = !t.intro;
      ta.placeholder = t.placeholder || ''; ask.textContent = t.button || 'Ask';
      const code = m === 'code';
      ta.classList.toggle('code-in', code); ta.rows = code ? 10 : 4;
      ['spellcheck', 'autocapitalize', 'autocorrect'].forEach(a => { if (code) ta.setAttribute(a, a === 'spellcheck' ? 'false' : 'off'); else ta.removeAttribute(a); });
      ta.value = opts.draftKey ? loadDraft(opts.draftKey, m) : '';
      if (m === 'code' && !ta.value.trim() && opts.codeSource) ta.value = opts.codeSource() || '';
      if (more) { more.textContent = MORE_LABEL[m] || MORE_LABEL.coach; more.hidden = true; }
      lastReply = ''; out.hidden = true; st.textContent = '';
    }
    box.querySelectorAll('.coach-modes button').forEach(b => b.addEventListener('click', () => { if (b.dataset.m !== mode) setMode(b.dataset.m); }));
    if (opts.draftKey) {
      ta.value = loadDraft(opts.draftKey, mode);
      ta.addEventListener('input', () => saveDraft(opts.draftKey, mode, ta.value));
    }
    async function go(level) {
      const said = ta.value.trim();
      if (!said) { ta.focus(); st.textContent = EMPTY_MSG[mode] || EMPTY_MSG.explain; return; }
      if (!ready()) { out.hidden = false; out.className = 'coach-out err'; out.innerHTML = `<p>No key yet. Open the <a href="${opts.setupHref || '#ai-helper'}">AI helper</a> page and paste your free key.</p>`; return; }
      const c = opts.context();
      let user = `TASK:\n${clip(c.task, opts.taskLimit || 4500)}\n`;
      if (c.reference) user += `\nREFERENCE (private, never reveal):\n${clip(c.reference, 5000)}\n`;
      if (c.extra) user += `\n${clip(c.extra, 600)}\n`;
      if (mode === 'coach') {
        user += `\nSTUDENT'S APPROACH:\n${clip(said, 2500)}`;
        if (level > 1 && lastReply) user += `\n\nYOUR EARLIER HINT (give a bigger one now, do not repeat it):\n${clip(lastReply, 800)}`;
      } else if (mode === 'answer') {
        user += `\nSTUDENT'S ANSWER:\n${clip(said, 1500)}`;
      } else if (mode === 'code') {
        user += `\nSTUDENT'S CODE:\n${said.slice(0, 8000)}`;
        if (level > 1 && lastReply) user += `\n\nYOUR EARLIER REVIEW (now show the corrected lines):\n${clip(lastReply, 900)}`;
      } else {
        user += `\nSTUDENT'S QUESTION:\n${clip(said, 1500)}`;
      }
      ask.disabled = true; if (more) more.disabled = true;
      st.textContent = 'Thinking…';
      try {
        const reply = await call(mode === 'coach' ? PROMPTS.coach(level) : mode === 'code' ? PROMPTS.code(level) : mode === 'answer' ? PROMPTS.answer() : PROMPTS.explain(), user);
        lastReply = reply;
        out.className = 'coach-out'; out.innerHTML = md(reply); out.hidden = false;
        st.textContent = status();
        if (more) more.hidden = level > 1 || (mode === 'code' && /^\W*looks correct/i.test(reply));
      } catch (e) {
        out.className = 'coach-out err'; out.innerHTML = `<p>${esc(e.message)}</p>`; out.hidden = false;
        st.textContent = '';
      } finally { ask.disabled = false; if (more) more.disabled = false; }
    }
    ask.addEventListener('click', () => go(1));
    if (more) more.addEventListener('click', () => go(2));
    return box;
  }

  /* Adds "Check my answer with AI" to every .rev-item[data-ai-q] inside root.
     Each item holds data-ai-q (the question) and data-ai-ref (the reference answer, plain text). */
  function wireChecks(rootEl, ctx) {
    rootEl.querySelectorAll('.rev-item[data-ai-q]').forEach(item => {
      if (item.querySelector('.coach-mini')) return;
      const wrap = document.createElement('div');
      wrap.className = 'coach-mini';
      wrap.innerHTML = `<button class="btn small ghost coach-open" type="button">Check my answer with AI</button>`;
      item.appendChild(wrap);
      wrap.querySelector('.coach-open').addEventListener('click', () => {
        const p = panel({
          mode: 'answer', title: 'Your answer', button: 'Check it',
          placeholder: 'Type your answer in your own words. Two or three lines is enough.',
          setupHref: ctx && ctx.setupHref,
          context: () => ({ task: (ctx && ctx.topic ? ctx.topic + '\n' : '') + 'Question: ' + item.dataset.aiQ, reference: item.dataset.aiRef })
        });
        p.classList.add('coach-inline');
        wrap.replaceWith(p);
        p.querySelector('textarea').focus();
      });
    });
  }

  /* The settings page (both playbooks link to it as #ai-helper). */
  function settingsHtml() {
    const p = provider();
    return `<div class="page">
      <div class="head"><div class="eyebrow">Free tools</div><h1>AI helper</h1>
        <p class="lead">An AI coach inside the playbook. While a solution is hidden, describe your approach and it tells you if you are heading the right way, without giving the answer away. When you are stuck on a solution, it explains that part slowly.</p></div>
      <section class="part"><h3>It is free</h3>
        <p>It uses a free API key from Google (Gemini) or Groq. No card is needed for either. The free tiers have daily limits, which are plenty for practice. It needs internet; the rest of the playbook still works offline.</p>
        <p class="why">Your key is saved only in this browser on this device, never inside the playbook file, so sharing the file or the website never shares your key. On a new phone or browser, paste it again.</p></section>
      <section class="part"><h3>Step 1: get a free key (about 3 minutes)</h3>
        <ol class="steps">
          <li><b>Gemini (suggested):</b> open <a href="${PROVIDERS.gemini.keyUrl}" target="_blank" rel="noopener">Google AI Studio</a>, sign in with your Google account, press <b>Create API key</b>, and copy it. It ${PROVIDERS.gemini.keyHint}.</li>
          <li><b>Or Groq:</b> open the <a href="${PROVIDERS.groq.keyUrl}" target="_blank" rel="noopener">Groq console</a>, sign in, press <b>Create API Key</b>, and copy it. It ${PROVIDERS.groq.keyHint}. Groq answers very fast.</li>
        </ol></section>
      <section class="part"><h3>Step 2: paste it here</h3>
        <div class="coach-settings">
          <label>Provider <select id="aiProv">${Object.entries(PROVIDERS).map(([k, v]) => `<option value="${k}" ${k === p ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label>
          <label>API key <input id="aiKey" type="password" autocomplete="off" spellcheck="false" placeholder="paste your key"></label>
          <label>Model <input id="aiModel" type="text" autocomplete="off" spellcheck="false"></label>
          <p class="coach-note" id="aiModelHint"></p>
          <div class="coach-row"><button class="btn small" type="button" id="aiSave">Save</button><button class="btn small ghost" type="button" id="aiTest">Save and test</button><button class="btn small ghost" type="button" id="aiForget">Remove key</button></div>
          <div class="coach-out" id="aiMsg" hidden></div>
        </div></section>
      <section class="part"><h3>Good to know</h3>
        <ul>
          <li><b>Privacy.</b> What you type, and the problem or lesson text, is sent to the provider you chose. Google's free tier may use it to improve their products, so do not type personal details.</li>
          <li><b>It can be wrong.</b> Treat it as a study partner, not a judge. If it disagrees with the playbook's solution, the tested solution wins.</li>
          <li><b>Limits.</b> If you see "free limit reached", wait a minute, or switch to the other provider.</li>
          <li><b>Never share your key.</b> If it leaks, delete it on the same page where you made it and create a new one.</li>
        </ul></section>
    </div>`;
  }
  function wireSettings(rootEl) {
    const $ = s => rootEl.querySelector(s);
    const prov = $('#aiProv'), key = $('#aiKey'), model = $('#aiModel'), hint = $('#aiModelHint'), msg = $('#aiMsg');
    if (!prov) return;
    function fill() {
      const p = prov.value;
      key.value = keyOf(p);
      model.value = modelOf(p);
      hint.innerHTML = `Default: <code>${esc(PROVIDERS[p].model)}</code>. If it stops working, try <code>${esc(PROVIDERS[p].other)}</code>.`;
    }
    function store() {
      const p = prov.value;
      cfg.provider = p;
      cfg.keys = Object.assign({}, cfg.keys, { [p]: key.value.trim() });
      cfg.models = Object.assign({}, cfg.models, { [p]: model.value.trim() || PROVIDERS[p].model });
      saveCfg();
    }
    const show = (ok, html) => { msg.hidden = false; msg.className = 'coach-out' + (ok ? '' : ' err'); msg.innerHTML = html; };
    prov.addEventListener('change', () => { cfg.provider = prov.value; saveCfg(); fill(); msg.hidden = true; });
    $('#aiSave').addEventListener('click', () => { store(); show(true, key.value.trim() ? '<p>Saved in this browser.</p>' : '<p>Saved, but the key box is empty.</p>'); });
    $('#aiForget').addEventListener('click', () => { const p = prov.value; if (cfg.keys) delete cfg.keys[p]; saveCfg(); fill(); show(true, '<p>Key removed from this browser.</p>'); });
    $('#aiTest').addEventListener('click', async () => {
      store();
      show(true, '<p>Testing…</p>');
      try {
        const r = await call('Reply with one short friendly sentence.', 'Say hello to a student who just set up an AI study helper.');
        show(true, `<p>It works. The AI says:</p>${md(r)}`);
      } catch (e) { show(false, `<p>${esc(e.message)}</p>`); }
    });
    fill();
  }


  /* ---------- floating "Ask AI" button: the page's AI boxes open in a panel from anywhere ---------- */
  (function floater() {
    if (typeof document === 'undefined') return;
    const css = `.ai-fab { position: fixed; right: 16px; bottom: calc(16px + env(safe-area-inset-bottom, 0px)); z-index: 60; height: 46px; padding: 0 18px; border-radius: 23px; border: 1px solid var(--teal); background: var(--teal); color: var(--teal-ink); font: inherit; font-weight: 700; font-size: .95rem; cursor: pointer; box-shadow: 0 4px 14px rgba(0,0,0,.18); }
.ai-fab[hidden], .ai-drawer[hidden] { display: none; }
.ai-drawer { position: fixed; left: 0; right: 0; bottom: 0; z-index: 70; max-height: 85vh; display: flex; flex-direction: column; background: var(--bg); border-top: 1px solid var(--line); border-radius: 14px 14px 0 0; box-shadow: 0 -6px 24px rgba(0,0,0,.18); }
.ai-dr-head { display: flex; gap: 8px; align-items: center; justify-content: space-between; flex-wrap: wrap; padding: 10px 14px; border-bottom: 1px solid var(--line); }
.ai-dr-head .seg { flex: 1 1 auto; }
.ai-dr-title { font-weight: 600; }
.ai-dr-body { overflow-y: auto; padding: 12px 14px calc(14px + env(safe-area-inset-bottom, 0px)); }
.ai-dr-body .coach { margin: 0; }
@media (min-width: 900px) { .ai-drawer { left: auto; right: 16px; bottom: 16px; width: 460px; max-height: calc(100vh - 32px); border: 1px solid var(--line); border-radius: 14px; } }
body.has-ai-fab main { padding-bottom: 72px; }
body.print .ai-fab, body.print .ai-drawer { display: none !important; }`;
    let fab, drawer, bodyEl, headEl, panels = [], current = null, holder = null;
    function restore() {
      if (current && holder && holder.parentNode) holder.replaceWith(current);
      current = null; holder = null;
    }
    function close() { restore(); if (drawer) drawer.hidden = true; if (fab && panels.length) fab.hidden = false; }
    function show(k) {
      restore();
      const box = panels[k]; if (!box) return;
      holder = document.createComment('ai panel');
      box.before(holder); bodyEl.appendChild(box); current = box;
      headEl.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.k) === k)));
      drawer.hidden = false; fab.hidden = true;
      const ta = box.querySelector('textarea'); if (ta) setTimeout(() => ta.focus({ preventScroll: true }), 50);
    }
    function refresh() {
      close();
      const main = document.getElementById('main');
      panels = main ? Array.from(main.querySelectorAll('.coach')).filter(x => x.querySelector('textarea')) : [];
      fab.hidden = !panels.length;
      document.body.classList.toggle('has-ai-fab', !!panels.length);
      const name = b => { const h = b.querySelector('h3'); return h ? h.textContent.trim().replace(/^Stuck[^?]*\?\s*/, '').replace(/^Ask the AI.*/, 'Ask the AI') : 'Ask AI'; };
      headEl.innerHTML = (panels.length > 1
        ? `<div class="seg" role="group" aria-label="Which AI helper">${panels.map((b, k) => `<button type="button" data-k="${k}" aria-pressed="false">${esc(name(b))}</button>`).join('')}</div>`
        : `<span class="ai-dr-title">${panels[0] ? esc(name(panels[0])) : ''}</span>`) + '<button type="button" class="btn small ghost ai-dr-close">Close</button>';
      headEl.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => show(Number(b.dataset.k))));
      headEl.querySelector('.ai-dr-close').addEventListener('click', close);
    }
    function init() {
      const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      fab = document.createElement('button');
      fab.type = 'button'; fab.className = 'ai-fab'; fab.hidden = true; fab.textContent = 'Ask AI';
      fab.setAttribute('aria-label', 'Open the AI helper for this page');
      drawer = document.createElement('div');
      drawer.className = 'ai-drawer'; drawer.hidden = true;
      drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-label', 'AI helper');
      drawer.innerHTML = '<div class="ai-dr-head"></div><div class="ai-dr-body"></div>';
      headEl = drawer.firstChild; bodyEl = drawer.lastChild;
      document.body.append(fab, drawer);
      fab.addEventListener('click', () => show(0));
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) close(); });
      const main = document.getElementById('main');
      let t = null;
      if (main) new MutationObserver(() => { clearTimeout(t); t = setTimeout(refresh, 60); }).observe(main, { childList: true });
      setTimeout(refresh, 300);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  })();

  root.AICOACH = { panel, wireChecks, settingsHtml, wireSettings, ready, status, md, call, PROVIDERS };
})(typeof window !== 'undefined' ? window : globalThis);
