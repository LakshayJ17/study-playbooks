/* Shared, DOM-free core for the step-by-step "See it move" players.
   Loaded in the browser (window.TRACE) and in Node for tests (globalThis.TRACE). */
(function (root) {
  const registry = {};

  class TraceInputError extends Error {}

  function fail(msg) { throw new TraceInputError(msg); }

  const T = {
    /* one whole number */
    int(s, name) {
      const t = String(s == null ? '' : s).trim();
      if (t === '') fail(`${name || 'This box'} is empty. Type a whole number.`);
      const v = Number(t);
      if (!Number.isInteger(v)) fail(`${name || 'This box'} should be a whole number, like 5 or -3.`);
      return v;
    },
    /* list of whole numbers, separated by spaces or commas */
    ints(s, name) {
      const parts = String(s == null ? '' : s).trim().split(/[\s,]+/).filter(Boolean);
      if (!parts.length) fail(`${name || 'The list'} is empty. Type numbers separated by spaces.`);
      return parts.map(p => {
        const v = Number(p);
        if (!Number.isInteger(v)) fail(`"${p}" in ${name || 'the list'} is not a whole number.`);
        return v;
      });
    },
    /* one number, decimals allowed */
    num(s, name) {
      const t = String(s == null ? '' : s).trim();
      if (t === '') fail(`${name || 'This box'} is empty. Type a number.`);
      const v = Number(t);
      if (!Number.isFinite(v)) fail(`${name || 'This box'} should be a number, like 2 or 0.5.`);
      return v;
    },
    /* list of numbers (decimals allowed), separated by spaces or commas */
    nums(s, name) {
      const parts = String(s == null ? '' : s).trim().split(/[\s,]+/).filter(Boolean);
      if (!parts.length) fail(`${name || 'The list'} is empty. Type numbers separated by spaces.`);
      return parts.map(p => {
        const v = Number(p);
        if (!Number.isFinite(v)) fail(`"${p}" in ${name || 'the list'} is not a number.`);
        return v;
      });
    },
    /* round for display: 0.123456 -> 0.123 (d decimals, trailing zeros dropped) */
    r(x, d = 3) { const f = Math.pow(10, d); const v = Math.round(x * f) / f; return Object.is(v, -0) ? 0 : v; },
    /* list of words / tokens */
    words(s) { return String(s == null ? '' : s).trim().split(/\s+/).filter(Boolean); },
    /* trimmed string */
    str(s) { return String(s == null ? '' : s).trim(); },
    /* non-empty trimmed lines */
    lines(s) { return String(s == null ? '' : s).split(/\r?\n/).map(l => l.trim()).filter(Boolean); },
    /* grid: each line becomes an array. Lines with spaces split on spaces, otherwise into characters */
    grid(s) {
      return T.lines(s).map(l => (/\s/.test(l) ? l.split(/\s+/) : l.split('')));
    },
    check(cond, msg) { if (!cond) fail(msg); },
    clone(x) { return JSON.parse(JSON.stringify(x)); },
    range(n) { return Array.from({ length: n }, (_, i) => i); }
  };

  root.TRACE = {
    register(id, def) { registry[id] = def; },
    get(id) { return registry[id]; },
    all() { return registry; },
    T,
    TraceInputError
  };
})(typeof window !== 'undefined' ? window : globalThis);
