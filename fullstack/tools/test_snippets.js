// Runs every in-page playground from the lessons, outside the browser:
//   <textarea data-play="js">  runs in a fresh Node vm (no DOM); it must not throw, and must print something
//   <textarea data-sql>        runs on a fresh copy of src/data/sql-seed.sql with sql.js; it must not fail
//   <textarea data-play="html"> is only checked for a closing tag balance here (the browser audit runs it)
// Usage: node tools/test_snippets.js [lesson-id ...]
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.dirname(__dirname);
const LESSONS = path.join(ROOT, 'src', 'lessons');
const wanted = new Set(process.argv.slice(2));
const unescape = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const strip = s => s.replace(/^\n+/, '').replace(/\s+$/, '');

function snippets(html, kind) {
  const re = kind === 'sql' ? /<textarea data-sql[^>]*>([\s\S]*?)<\/textarea>/g : new RegExp(`<textarea data-play="${kind}"[^>]*>([\\s\\S]*?)</textarea>`, 'g');
  return Array.from(html.matchAll(re), m => strip(unescape(m[1])));
}

function runJs(code) {
  return new Promise(resolve => {
    const out = [];
    const errs = [];
    const fmt = v => (typeof v === 'string' ? v : (() => { try { return JSON.stringify(v); } catch (e) { return String(v); } })());
    const cons = { log: (...a) => out.push(a.map(fmt).join(' ')), info: (...a) => out.push(a.map(fmt).join(' ')), warn: (...a) => out.push(a.map(fmt).join(' ')), error: (...a) => out.push(a.map(fmt).join(' ')) };
    const timers = [];
    const ctx = vm.createContext({
      console: cons, setTimeout: (f, ms, ...a) => { const t = setTimeout(() => { try { f(...a); } catch (e) { errs.push(String(e)); } }, Math.min(ms || 0, 1500)); timers.push(t); return t; },
      clearTimeout, setInterval: (f, ms) => { const t = setInterval(() => { try { f(); } catch (e) { errs.push(String(e)); } }, ms); timers.push(t); return t; }, clearInterval,
      queueMicrotask, Promise, structuredClone, URL, URLSearchParams, TextEncoder, TextDecoder,
      fetch: async () => { throw new Error('fetch is not available in this test; use a fake response in playgrounds'); }
    });
    process.removeAllListeners('unhandledRejection');
    process.on('unhandledRejection', e => errs.push('Unhandled rejection: ' + e));
    try { vm.runInContext(code, ctx, { timeout: 2000 }); } catch (e) { errs.push(String(e)); }
    setTimeout(() => { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); resolve({ out, errs }); }, 1700);
  });
}

(async () => {
  const initSqlJs = require(path.join(ROOT, 'tools', 'vendor', 'sql-wasm.js'));
  const SQL = await initSqlJs({ wasmBinary: fs.readFileSync(path.join(ROOT, 'tools', 'vendor', 'sql-wasm.wasm')) });
  const seed = fs.readFileSync(path.join(ROOT, 'src', 'data', 'sql-seed.sql'), 'utf8');
  let fails = 0, js = 0, sql = 0, html = 0;
  for (const id of fs.readdirSync(LESSONS).sort()) {
    const file = path.join(LESSONS, id, 'lesson.html');
    if (!fs.existsSync(file) || (wanted.size && !wanted.has(id))) continue;
    const text = fs.readFileSync(file, 'utf8');
    for (const [i, code] of snippets(text, 'js').entries()) {
      js++;
      const { out, errs } = await runJs(code);
      if (errs.length) { fails++; console.log(`[FAIL] ${id} js #${i + 1}: ${errs[0]}\n${code.slice(0, 300)}`); }
      else if (!out.length) { fails++; console.log(`[FAIL] ${id} js #${i + 1}: printed nothing (add console.log)`); }
    }
    for (const [i, code] of snippets(text, 'sql').entries()) {
      sql++;
      const db = new SQL.Database();
      try { db.exec(seed); db.exec(code); } catch (e) { fails++; console.log(`[FAIL] ${id} sql #${i + 1}: ${e.message}\n${code}`); }
      db.close();
    }
    for (const [i, code] of snippets(text, 'html').entries()) {
      html++;
      for (const tag of ['script', 'style', 'div', 'ul', 'form', 'button', 'table']) {
        const open = (code.match(new RegExp(`<${tag}[\\s>]`, 'g')) || []).length;
        const close = (code.match(new RegExp(`</${tag}>`, 'g')) || []).length;
        if (open !== close) { fails++; console.log(`[FAIL] ${id} html #${i + 1}: <${tag}> opened ${open} times, closed ${close}`); }
      }
    }
  }
  console.log(`\n${js} JavaScript, ${sql} SQL and ${html} HTML playgrounds checked, ${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
