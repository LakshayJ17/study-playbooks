TRACE.register('three-sum', {
  inputs: [
    { id: 'a', label: 'a (the numbers)', value: '0 -2 1 -1 2 -2 3' }
  ],
  run(inp, T) {
    const raw = T.ints(inp.a, 'a');
    T.check(raw.length >= 3, 'Type at least 3 numbers.');
    T.check(raw.length <= 9, 'Use 9 numbers or fewer so the steps stay readable.');

    const a = [...raw].sort((p, q) => p - q);
    const n = a.length;
    const frames = [];
    const found = [];

    function ptrs(i, lo, hi) {
      const p = { [i]: 'i' };
      if (lo < hi) { p[lo] = 'lo'; p[hi] = 'hi'; } else if (lo === hi) p[lo] = 'lo hi';
      return p;
    }
    function cls(i, lo, hi, mark) {
      const c = {};
      for (let j = 0; j < i; j++) c[j] = 'dim';
      c[i] = 'cur';
      for (let j = lo; j <= hi && j < n; j++) c[j] = 'win';
      if (mark) { c[lo] = mark; c[hi] = mark; c[i] = mark === 'ok' ? 'ok' : 'cur'; }
      return c;
    }
    const foundTable = () => (found.length ? { title: 'found', rowLabels: found.map((_, k) => String(k + 1)), colLabels: ['x', 'y', 'z'], cells: found.map(t => [...t]) } : null);

    frames.push({
      note: `Sort first: ${raw.join(' ')} becomes ${a.join(' ')}. Equal numbers now sit side by side, and the two pointers can tell "too small" from "too big".`,
      arrays: [{ label: 'a (sorted)', values: [...a] }]
    });

    for (let i = 0; i < n - 2; i++) {
      if (i > 0 && a[i] === a[i - 1]) {
        frames.push({
          note: `i = ${i}: a[${i}] = ${a[i]} is the same as a[${i - 1}]. Every triplet starting with ${a[i]} was already found, so skip this i.`,
          arrays: [{ label: 'a (sorted)', values: [...a], cls: cls(i, n, -1), ptrs: { [i]: 'i' } }],
          table: foundTable(),
          vars: { i, 'a[i]': a[i] }
        });
        continue;
      }
      let lo = i + 1, hi = n - 1;
      frames.push({
        note: `i = ${i}: fix a[${i}] = ${a[i]} as the first number. Now find pairs in the teal part with a[lo] + a[hi] = ${-a[i]}. lo = ${lo}, hi = ${hi}.`,
        arrays: [{ label: 'a (sorted)', values: [...a], cls: cls(i, lo, hi), ptrs: ptrs(i, lo, hi) }],
        table: foundTable(),
        vars: { i, 'a[i]': a[i], lo, hi }
      });
      while (lo < hi) {
        const total = a[i] + a[lo] + a[hi];
        const sum = `${a[i]} + ${a[lo]} + ${a[hi]} = ${total}`;
        if (total < 0) {
          frames.push({ note: `total = ${sum}, less than 0. Too small: only a bigger middle number can help, so lo moves right.`,
            arrays: [{ label: 'a (sorted)', values: [...a], cls: cls(i, lo, hi, 'cmp'), ptrs: ptrs(i, lo, hi) }], table: foundTable(), vars: { i, lo, hi, total } });
          lo++;
        } else if (total > 0) {
          frames.push({ note: `total = ${sum}, more than 0. Too big: only a smaller last number can help, so hi moves left.`,
            arrays: [{ label: 'a (sorted)', values: [...a], cls: cls(i, lo, hi, 'cmp'), ptrs: ptrs(i, lo, hi) }], table: foundTable(), vars: { i, lo, hi, total } });
          hi--;
        } else {
          found.push([a[i], a[lo], a[hi]]);
          const c = cls(i, lo, hi, 'ok');
          const p = ptrs(i, lo, hi);
          lo++; hi--;
          let skipped = 0;
          while (lo < hi && a[lo] === a[lo - 1]) { lo++; skipped++; }
          frames.push({ note: `total = ${sum}. Found the triplet (${a[i]}, ${found[found.length - 1][1]}, ${found[found.length - 1][2]}). Move both pointers inwards${skipped ? `, and skip ${skipped} more cop${skipped === 1 ? 'y' : 'ies'} of ${found[found.length - 1][1]}` : ''}: lo = ${lo}, hi = ${hi}.`,
            arrays: [{ label: 'a (sorted)', values: [...a], cls: c, ptrs: p }], table: foundTable(), vars: { i, lo, hi, total } });
        }
      }
    }

    const result = String(found.length);
    frames.push({
      note: found.length
        ? `Every first number has been tried. There ${found.length === 1 ? 'is' : 'are'} <b>${found.length}</b> different triplet${found.length === 1 ? '' : 's'}. Print the count, then each triplet on its own line, in the order found (already smallest first).`
        : 'Every first number has been tried and no three numbers add up to 0. Print 0.',
      arrays: [{ label: 'a (sorted)', values: [...a], cls: Object.fromEntries(a.map((_, j) => [j, 'dim'])) }],
      table: foundTable(),
      vars: { 'len(found)': found.length },
      done: true,
      result: found.length ? `${result} (${found.map(t => t.join(' ')).join('; ')})` : result
    });
    return frames;
  }
});
