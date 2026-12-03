/* My notes, shared by all three playbooks (keep the copies in infosys-prep/src, ai-engineering/src
   and fullstack/src identical). Notes stay in this browser only (localStorage), saved as you type. */
(function (root) {
  'use strict';
  const KEY = 'study-notes-v1';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function all() { try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); return s && typeof s === 'object' ? s : {}; } catch (e) { return {}; } }
  function put(obj) { try { localStorage.setItem(KEY, JSON.stringify(obj)); return true; } catch (e) { return false; } }
  function get(id) { return (all()[id] || {}).text || ''; }
  function count(prefix) { return Object.keys(all()).filter(k => k.startsWith(prefix) && all()[k].text).length; }

  /* the box at the end of a page; id is "<playbook>:<page>", e.g. "infy:two-sum" */
  function box(id, title, hash) {
    const text = get(id);
    return `<section class="my-notes" data-note-id="${esc(id)}" data-note-title="${esc(title)}" data-note-hash="${esc(hash)}">
      <details${text ? ' open' : ''}><summary><span class="mn-t">My notes</span><span class="mn-hint">${text ? 'saved on this device' : 'write anything to remember: a trick, a doubt, your own words'}</span></summary>
        <textarea class="mn-in" rows="5" placeholder="Apne words mein likho. For example: 'total - target ko map mein dhundho, pehle lookup phir store.'" aria-label="My notes for this page">${esc(text)}</textarea>
        <div class="mn-row"><span class="mn-status" aria-live="polite">${text ? 'Saved.' : 'Saves by itself as you type. Stays only in this browser.'}</span><a class="mn-all" href="#notes">All my notes</a></div>
      </details></section>`;
  }

  /* the "All my notes" page */
  function pageHtml(prefix, heading) {
    const s = all();
    const rows = Object.keys(s).filter(k => k.startsWith(prefix) && s[k].text).sort((x, y) => (s[y].t || 0) - (s[x].t || 0));
    const when = t => t ? new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : '';
    return `<div class="page"><div class="page-head"><h1>${esc(heading || 'My notes')}</h1>
      <p class="lead">Every note you wrote on a page, newest first. They stay in this browser only: copy them somewhere safe if you change phone or clear the browser.</p></div>
      ${rows.length ? `<p><button class="btn small ghost" type="button" id="mnCopy">Copy all notes</button> <span class="mn-status" id="mnCopied"></span></p>
      <div class="mn-list">${rows.map(k => `<div class="mn-item"><div class="mn-head"><a href="#${esc(s[k].hash || '')}">${esc(s[k].title || k)}</a><span class="muted">${when(s[k].t)}</span></div><div class="mn-text">${esc(s[k].text)}</div></div>`).join('')}</div>`
      : '<p class="muted">No notes yet. Open any page, scroll to the end and write in the <b>My notes</b> box.</p>'}</div>`;
  }
  function wirePage(rootEl, prefix) {
    const b = rootEl.querySelector('#mnCopy'); if (!b) return;
    b.addEventListener('click', () => {
      const s = all();
      const txt = Object.keys(s).filter(k => k.startsWith(prefix) && s[k].text).map(k => '## ' + (s[k].title || k) + '\n' + s[k].text).join('\n\n');
      const done = m => { const o = rootEl.querySelector('#mnCopied'); if (o) o.textContent = m; };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => done('Copied.'), () => done('Could not copy.'));
      else done('Copy is not available here.');
    });
  }

  /* one listener for every box on every page */
  let timer = null;
  document.addEventListener('input', e => {
    const ta = e.target; if (!ta.classList || !ta.classList.contains('mn-in')) return;
    const sec = ta.closest('.my-notes'); if (!sec) return;
    const status = sec.querySelector('.mn-status');
    if (status) status.textContent = 'Saving...';
    clearTimeout(timer);
    timer = setTimeout(() => {
      const s = all(), id = sec.dataset.noteId, text = ta.value.slice(0, 5000);
      if (text.trim()) s[id] = { text, title: sec.dataset.noteTitle, hash: sec.dataset.noteHash, t: Date.now() }; else delete s[id];
      const ok = put(s);
      if (status) status.textContent = ok ? (text.trim() ? 'Saved.' : 'Empty note removed.') : 'Could not save: this browser blocks storage.';
      const pre = id.split(':')[0] + ':';
      document.querySelectorAll('a[href="#notes"] .count').forEach(c => { c.textContent = count(pre); });
    }, 400);
  });

  const css = `.my-notes { margin: 8px 0 4px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); }
.my-notes summary { cursor: pointer; padding: 12px 16px; display: flex; gap: 10px; align-items: baseline; flex-wrap: wrap; list-style: none; }
.my-notes summary::-webkit-details-marker { display: none; }
.my-notes summary::before { content: '+'; color: var(--muted); width: 1em; }
.my-notes details[open] summary::before { content: '\\2212'; }
.mn-t { font-weight: 600; }
.mn-hint, .mn-status { font-size: .86rem; color: var(--muted); }
.mn-in { display: block; width: calc(100% - 32px); margin: 0 16px; font: inherit; font-size: .95rem; line-height: 1.55; padding: 10px 12px; border: 1px solid var(--line); border-radius: 8px; background: var(--bg); color: var(--ink); resize: vertical; min-height: 6em; box-sizing: border-box; }
.mn-row { display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding: 8px 16px 12px; font-size: .88rem; }
.mn-list { display: flex; flex-direction: column; gap: 12px; }
.mn-item { border: 1px solid var(--line); border-radius: var(--radius); padding: 12px 16px; background: var(--surface); }
.mn-head { display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 6px; font-weight: 600; }
.mn-text { white-space: pre-wrap; line-height: 1.55; }
body.print .my-notes { display: none !important; }`;
  if (typeof document !== 'undefined' && document.head) { const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); }

  root.NOTES = { box, pageHtml, wirePage, count };
})(typeof window !== 'undefined' ? window : this);
