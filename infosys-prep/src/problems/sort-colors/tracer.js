TRACE.register('sort-colors', {
  inputs: [
    { id: 'a', label: 'a (only 0, 1 and 2)', value: '1 2 0 2 1 0 1' }
  ],
  run(inp, T) {
    const a = T.ints(inp.a, 'a');
    T.check(a.every(v => v === 0 || v === 1 || v === 2), 'Use only the numbers 0, 1 and 2.');
    T.check(a.length <= 12, 'Use 12 numbers or fewer so the steps stay readable.');

    const n = a.length;
    const frames = [];
    let lo = 0, mid = 0, hi = n - 1;

    function view(extra) {
      const cls = {};
      for (let j = 0; j < lo; j++) cls[j] = 'ok';          // 0 zone
      for (let j = lo; j < mid; j++) cls[j] = 'win';       // 1 zone
      for (let j = hi + 1; j < n; j++) cls[j] = 'dim';     // 2 zone
      Object.assign(cls, extra || {});
      const names = {};
      const add = (j, s) => { if (j >= 0 && j < n) names[j] = names[j] ? names[j] + ' ' + s : s; };
      add(lo, 'lo'); add(mid, 'mid'); add(hi, 'hi');
      return [{ label: 'a', values: [...a], cls, ptrs: names }];
    }

    frames.push({
      note: `lo = 0, mid = 0, hi = ${n - 1}. Green will be the 0 zone (before lo), teal the 1 zone (lo to mid &minus; 1), grey the 2 zone (after hi). Everything from mid to hi is not looked at yet.`,
      arrays: view({ [mid]: 'cur' }),
      vars: { lo, mid, hi }
    });

    while (mid <= hi) {
      const v = a[mid];
      let note;
      if (v === 0) {
        const was = a[lo];
        [a[lo], a[mid]] = [a[mid], a[lo]];
        note = lo === mid
          ? `a[mid] = 0. lo and mid are the same place, so the swap changes nothing. The 0 joins the 0 zone: lo and mid both move right.`
          : `a[mid] = 0. Swap it with a[lo] = ${was}, the first 1 of the teal zone: the 0 joins the 0 zone and the 1 moves to the end of the 1 zone. lo and mid both move right.`;
        lo++; mid++;
      } else if (v === 1) {
        note = `a[mid] = 1. It is already in the right zone: just move mid right.`;
        mid++;
      } else {
        const was = a[hi];
        [a[mid], a[hi]] = [a[hi], a[mid]];
        note = mid === hi
          ? `a[mid] = 2 and hi is the same place. The 2 joins the 2 zone: hi moves left.`
          : `a[mid] = 2. Swap it with a[hi] (a ${was}): the 2 joins the 2 zone, so hi moves left. mid stays, because the ${was} that came from hi has not been checked yet.`;
        hi--;
      }
      frames.push({ note, arrays: view(mid <= hi ? { [mid]: 'cur' } : {}), vars: { lo, mid, hi } });
    }

    const result = a.join(' ');
    frames.push({
      note: `mid (${mid}) has passed hi (${hi}): nothing is left unchecked. The list is sorted in one pass: <b>${result}</b>.`,
      arrays: view(),
      vars: { lo, mid, hi },
      done: true,
      result
    });
    return frames;
  }
});
