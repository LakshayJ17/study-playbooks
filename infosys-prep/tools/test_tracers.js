// Runs every tracer.js with its default inputs in Node and checks the frames it produces.
// Usage: node tools/test_tracers.js [id ...]
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.dirname(__dirname);
require(path.join(ROOT, 'src', 'trace-core.js'));

const wanted = new Set(process.argv.slice(2));
const CLS = new Set(['cur', 'win', 'ok', 'bad', 'dim', 'ans', 'cmp']);
let fails = 0, count = 0;

function validateFrame(f, i) {
  const errs = [];
  if (typeof f.note !== 'string' || !f.note.trim()) errs.push(`frame ${i}: note must be a non-empty string`);
  if (f.arrays) {
    if (!Array.isArray(f.arrays)) errs.push(`frame ${i}: arrays must be a list`);
    else f.arrays.forEach((a, k) => {
      if (!Array.isArray(a.values)) errs.push(`frame ${i}: arrays[${k}].values must be a list`);
      for (const c of Object.values(a.cls || {})) if (!CLS.has(c)) errs.push(`frame ${i}: unknown cls "${c}"`);
    });
  }
  if (f.table) {
    if (!Array.isArray(f.table.cells)) errs.push(`frame ${i}: table.cells must be a 2D list`);
    for (const c of Object.values(f.table.cls || {})) if (!CLS.has(c)) errs.push(`frame ${i}: unknown table cls "${c}"`);
  }
  if (f.stack && !Array.isArray(f.stack.values)) errs.push(`frame ${i}: stack.values must be a list`);
  if (f.vars && typeof f.vars !== 'object') errs.push(`frame ${i}: vars must be an object`);
  return errs;
}

for (const kind of ['problems', 'concepts']) {
  const base = path.join(ROOT, 'src', kind);
  if (!fs.existsSync(base)) continue;
  for (const id of fs.readdirSync(base).sort()) {
    const file = path.join(base, id, 'tracer.js');
    if (!fs.existsSync(file) || (wanted.size && !wanted.has(id))) continue;
    vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: file });
  }
}

for (const [id, def] of Object.entries(TRACE.all())) {
  if (wanted.size && !wanted.has(id)) continue;
  count++;
  const errs = [];
  try {
    if (!Array.isArray(def.inputs)) errs.push('inputs must be a list');
    const inp = {};
    (def.inputs || []).forEach(x => { inp[x.id] = x.value; });
    const frames = def.run(inp, TRACE.T);
    if (!Array.isArray(frames) || !frames.length) errs.push('run() returned no frames');
    else {
      if (frames.length > 200) errs.push(`too many frames for the default input (${frames.length} > 200)`);
      JSON.stringify(frames);
      frames.forEach((f, i) => errs.push(...validateFrame(f, i)));
      if (!frames[frames.length - 1].done) errs.push('last frame should have done: true');
    }
    // a bad input should raise a friendly TraceInputError, not crash
    if (def.inputs && def.inputs.length) {
      const bad = {};
      def.inputs.forEach(x => { bad[x.id] = 'abc'; });
      try { def.run(bad, TRACE.T); }
      catch (e) { if (!(e instanceof TRACE.TraceInputError)) errs.push('bad input crashed with ' + e.constructor.name + ': ' + e.message); }
    }
    if (!errs.length) console.log(`[PASS] ${id} (${frames.length} frames)`);
  } catch (e) {
    errs.push('crashed: ' + (e.stack || e));
  }
  if (errs.length) { fails++; console.log(`[FAIL] ${id}\n  ` + errs.slice(0, 8).join('\n  ')); }
}
console.log(`\n${count} tracers, ${fails} failures`);
process.exit(fails ? 1 : 0);
