TRACE.register('anagram-check', {
  inputs: [
    { id: 's', label: 's (first word)', value: 'listen' },
    { id: 't', label: 't (second word)', value: 'silent' }
  ],
  run(inp, T) {
    const s = T.str(inp.s), t = T.str(inp.t);
    T.check(s.length > 0 && t.length > 0, 'Type both words.');
    T.check(/^[a-z]+$/.test(s) && /^[a-z]+$/.test(t), 'Use small letters a to z only, one word in each box.');
    T.check(s.length <= 10 && t.length <= 10, 'Use 10 letters or fewer in each word so the steps stay readable.');

    const frames = [];
    const sa = s.split(''), ta = t.split('');
    if (s.length !== t.length) {
      frames.push({
        note: `len(s) = ${s.length} but len(t) = ${t.length}. Words of different lengths cannot use the same letters, so print NO at once.`,
        arrays: [{ label: 's', values: sa }, { label: 't', values: ta }],
        vars: { 'len(s)': s.length, 'len(t)': t.length },
        done: true,
        result: 'NO'
      });
      return frames;
    }

    const letters = [...new Set(sa.concat(ta))].sort();     // only the boxes that get used, in a..z order
    const count = new Array(26).fill(0);
    const idx = ch => ch.charCodeAt(0) - 97;
    function table(hl, cls) {
      const c = {};
      if (hl) { c['0,' + letters.indexOf(hl)] = 'cur'; c['2,' + letters.indexOf(hl)] = cls || 'cur'; }
      return {
        title: 'count (only the boxes this input uses)',
        rowLabels: ['letter', 'index', 'count'],
        colLabels: null,
        cells: [letters, letters.map(idx), letters.map(ch => count[idx(ch)])],
        cls: c
      };
    }

    frames.push({
      note: `Both words have ${s.length} letters, so they might be anagrams. count has 26 boxes, all 0. Box 0 is for 'a', box 1 for 'b', and so on up to box 25 for 'z'.`,
      arrays: [{ label: 's', values: sa }, { label: 't', values: ta }],
      table: table(null),
      vars: { 'len(s)': s.length, 'len(t)': t.length }
    });

    sa.forEach((ch, i) => {
      count[idx(ch)]++;
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      frames.push({
        note: `s puts letters in. ch = '${ch}', index = ord('${ch}') &minus; ord('a') = ${idx(ch)}. count[${idx(ch)}] goes up to ${count[idx(ch)]}.`,
        arrays: [{ label: 's', values: sa, cls, ptrs: { [i]: 'ch' } }, { label: 't', values: ta }],
        table: table(ch),
        vars: { ch, index: idx(ch), 'count[index]': count[idx(ch)] }
      });
    });

    ta.forEach((ch, i) => {
      count[idx(ch)]--;
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      frames.push({
        note: `t takes letters out. ch = '${ch}', index = ${idx(ch)}. count[${idx(ch)}] goes down to ${count[idx(ch)]}.`,
        arrays: [{ label: 's', values: sa, cls: Object.fromEntries(sa.map((_, j) => [j, 'dim'])) }, { label: 't', values: ta, cls, ptrs: { [i]: 'ch' } }],
        table: table(ch, count[idx(ch)] < 0 ? 'bad' : 'cur'),
        vars: { ch, index: idx(ch), 'count[index]': count[idx(ch)] }
      });
    });

    const bad = letters.find(ch => count[idx(ch)] !== 0);
    const tb = table(null);
    letters.forEach((ch, j) => { tb.cls['2,' + j] = count[idx(ch)] === 0 ? 'ok' : 'bad'; });
    frames.push({
      note: bad === undefined
        ? 'Every box is back to 0: each letter went in as many times as it came out. So t uses exactly the letters of s. Print YES.'
        : `count[${idx(bad)}] (the box for '${bad}') is ${count[idx(bad)]}, not 0. '${bad}' appears ${count[idx(bad)] > 0 ? 'more' : 'fewer'} times in s than in t. Print NO.`,
      arrays: [{ label: 's', values: sa }, { label: 't', values: ta }],
      table: tb,
      done: true,
      result: bad === undefined ? 'YES' : 'NO'
    });
    return frames;
  }
});
