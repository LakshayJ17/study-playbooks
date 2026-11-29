// Runs every lesson tracer.js with its sample inputs in Node and checks the frames it produces.
// Usage: node tools/test_tracers.js [id ...]
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.dirname(__dirname);
require(path.join(ROOT, 'src', 'trace-core.js'));

const wanted = new Set(process.argv.slice(2));
const CLS = new Set(['', 'cur', 'win', 'ok', 'bad', 'dim', 'ans', 'cmp']);
const ROLES = new Set(['user', 'assistant', 'tool', 'system']);
let fails = 0, count = 0;

function validateFrame(f, i) {
  const errs = [];
  const known = new Set(['note', 'arrays', 'bars', 'table', 'stack', 'msgs', 'msgsLabel', 'vars', 'done', 'result', 'resultLabel']);
  Object.keys(f).forEach(k => { if (!known.has(k)) errs.push(`frame ${i}: unknown field "${k}"`); });
  if (typeof f.note !== 'string' || !f.note.trim()) errs.push(`frame ${i}: note must be a non-empty string`);
  if (f.arrays) {
    if (!Array.isArray(f.arrays)) errs.push(`frame ${i}: arrays must be a list`);
    else f.arrays.forEach((a, k) => {
      if (!Array.isArray(a.values)) errs.push(`frame ${i}: arrays[${k}].values must be a list`);
      for (const c of Object.values(a.cls || {})) if (!CLS.has(c)) errs.push(`frame ${i}: unknown cls "${c}"`);
    });
  }
  if (f.bars) {
    if (!Array.isArray(f.bars.items)) errs.push(`frame ${i}: bars.items must be a list`);
    else f.bars.items.forEach((b, k) => {
      if (b.k === undefined || typeof b.v !== 'number' || !Number.isFinite(b.v)) errs.push(`frame ${i}: bars.items[${k}] needs k and a finite number v`);
      if (b.cls && !CLS.has(b.cls)) errs.push(`frame ${i}: unknown bar cls "${b.cls}"`);
    });
  }
  if (f.table) {
    if (!Array.isArray(f.table.cells)) errs.push(`frame ${i}: table.cells must be a 2D list`);
    for (const c of Object.values(f.table.cls || {})) if (!CLS.has(c)) errs.push(`frame ${i}: unknown table cls "${c}"`);
  }
  if (f.stack && !Array.isArray(f.stack.values)) errs.push(`frame ${i}: stack.values must be a list`);
  if (f.msgs) {
    if (!Array.isArray(f.msgs)) errs.push(`frame ${i}: msgs must be a list`);
    else f.msgs.forEach((m, k) => {
      if (!ROLES.has(m.role)) errs.push(`frame ${i}: msgs[${k}].role must be user, assistant, tool or system`);
      if (typeof m.text !== 'string') errs.push(`frame ${i}: msgs[${k}].text must be a string`);
      if (m.cls && !CLS.has(m.cls)) errs.push(`frame ${i}: unknown msg cls "${m.cls}"`);
    });
  }
  if (f.vars && typeof f.vars !== 'object') errs.push(`frame ${i}: vars must be an object`);
  const nums = JSON.stringify(f).match(/\d+\.\d{6,}/g);
  if (nums) errs.push(`frame ${i}: unrounded number ${nums[0]} (round with T.r)`);
  return errs;
}

const base = path.join(ROOT, 'src', 'lessons');
const owner = {};
for (const id of fs.readdirSync(base).sort()) {
  const file = path.join(base, id, 'tracer.js');
  if (!fs.existsSync(file)) continue;
  const before = new Set(Object.keys(TRACE.all()));
  vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: file });
  Object.keys(TRACE.all()).filter(k => !before.has(k)).forEach(k => { owner[k] = id; });
}

for (const [id, def] of Object.entries(TRACE.all())) {
  if (wanted.size && !wanted.has(id) && !wanted.has(owner[id])) continue;
  count++;
  const errs = [];
  let frames = [];
  try {
    if (!Array.isArray(def.inputs)) errs.push('inputs must be a list');
    const inp = {};
    (def.inputs || []).forEach(x => { inp[x.id] = x.value; });
    frames = def.run(inp, TRACE.T);
    if (!Array.isArray(frames) || !frames.length) errs.push('run() returned no frames');
    else {
      if (frames.length > 60) errs.push(`too many frames for the sample input (${frames.length} > 60)`);
      JSON.stringify(frames);
      frames.forEach((f, i) => errs.push(...validateFrame(f, i)));
      if (!frames[frames.length - 1].done) errs.push('last frame should have done: true');
    }
    if (def.inputs && def.inputs.length) {
      const bad = {};
      def.inputs.forEach(x => { bad[x.id] = 'abc'; });
      try { def.run(bad, TRACE.T); }
      catch (e) { if (!(e instanceof TRACE.TraceInputError)) errs.push('bad input crashed with ' + e.constructor.name + ': ' + e.message); }
      const empty = {};
      def.inputs.forEach(x => { empty[x.id] = ''; });
      try { def.run(empty, TRACE.T); }
      catch (e) { if (!(e instanceof TRACE.TraceInputError)) errs.push('empty input crashed with ' + e.constructor.name + ': ' + e.message); }
    }
  } catch (e) {
    errs.push('crashed: ' + (e.stack || e));
  }
  if (errs.length) { fails++; console.log(`[FAIL] ${id}\n  ` + errs.slice(0, 8).join('\n  ')); }
  else console.log(`[PASS] ${id} (${frames.length} frames, result: ${frames[frames.length - 1].result})`);
}
console.log(`\n${count} tracers, ${fails} failures`);
process.exit(fails ? 1 : 0);
