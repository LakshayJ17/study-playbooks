TRACE.register('binary-search', {
  inputs: [
    { id: 'nums', label: 'a (sorted numbers)', value: '2 5 8 12 16 23 38 56' },
    { id: 'x', label: 'x (find the first a[i] at least x)', value: '16' },
    { id: 'm', label: 'm (find the integer square root of m)', value: '40' }
  ],
  run(inp, T) {
    const a = T.ints(inp.nums, 'a');
    const x = T.int(inp.x, 'x');
    const m = T.int(inp.m, 'm');
    T.check(a.length <= 16, 'Use 16 numbers or fewer so the steps stay readable.');
    for (let i = 1; i < a.length; i++) {
      T.check(a[i - 1] <= a[i], 'The numbers must be sorted from smallest to largest. Binary search needs sorted data.');
    }
    T.check(m >= 0 && m <= 1e12, 'Use m from 0 to 10^12 here (the real code handles up to 10^18).');

    const n = a.length;
    const frames = [];

    // ---------- part 1: lower_bound(a, x) ----------
    let lo = 0, hi = n - 1, ans = n;

    const view = (extra) => {
      const c = {};
      for (let k = 0; k < n; k++) if (k < lo || k > hi) c[k] = 'dim';
      for (let k = lo; k <= hi; k++) c[k] = 'win';
      if (ans < n) c[ans] = 'ok';
      return Object.assign(c, extra || {});
    };
    const ptrsOf = (md) => {
      const p = {};
      if (lo <= hi) { p[lo] = 'lo'; p[hi] = (p[hi] ? p[hi] + ' ' : '') + 'hi'; }
      if (md !== undefined) p[md] = (p[md] ? p[md] + ' ' : '') + 'mid';
      return p;
    };

    frames.push({
      note: `<b>Part 1: lower_bound</b> (Java: lowerBound). We want the first index whose value is at least x = ${x}. The whole array (teal) might hold it, so lo = 0 and hi = ${n - 1}. ans = ${n} (that is n) means "not found yet".`,
      arrays: [{ label: 'a', values: [...a], cls: view(), ptrs: ptrsOf() }],
      vars: { lo, hi, ans }
    });

    let step = 0;
    while (lo <= hi) {
      step++;
      const mid = lo + Math.floor((hi - lo) / 2);
      frames.push({
        note: `Step ${step}: mid = ${lo} + (${hi} − ${lo}) / 2 = ${mid}${(hi - lo) % 2 ? ' (whole-number division drops the .5)' : ''}, and a[${mid}] = ${a[mid]}. Is ${a[mid]} at least ${x}?`,
        arrays: [{ label: 'a', values: [...a], cls: view({ [mid]: 'cur' }), ptrs: ptrsOf(mid) }],
        vars: { lo, hi, mid, ans }
      });
      if (a[mid] >= x) {
        ans = mid;
        hi = mid - 1;
        frames.push({
          note: `Yes. Index ${mid} could be the answer, so we save ans = ${mid}. An earlier index might also work, so we throw away mid and the right part: hi = mid − 1 = ${hi}.`,
          arrays: [{ label: 'a', values: [...a], cls: view(), ptrs: ptrsOf() }],
          vars: { lo, hi, mid, ans }
        });
      } else {
        lo = mid + 1;
        frames.push({
          note: `No, ${a[mid]} is smaller than ${x}. Everything to its left is even smaller, so we throw away index ${mid} and the whole left part: lo = mid + 1 = ${lo}.`,
          arrays: [{ label: 'a', values: [...a], cls: view(), ptrs: ptrsOf() }],
          vars: { lo, hi, mid, ans }
        });
      }
    }
    const first = ans;
    const dimAll = Object.fromEntries(a.map((_, k) => [k, 'dim']));
    frames.push({
      note: first < n
        ? `lo (${lo}) passed hi (${hi}), so nothing is left to search. The first value at least ${x} is ${a[first]} at index <b>${first}</b>. The code prints ${first}. It took ${step} check${step === 1 ? '' : 's'} for ${n} numbers.`
        : `lo passed hi and nothing was at least ${x}. ans is still ${n} (that is n): the value would go at the very end. The code prints ${n}.`,
      arrays: [{ label: 'a', values: [...a], cls: first < n ? Object.assign({}, dimAll, { [first]: 'ans' }) : dimAll }],
      vars: { lo, hi, ans }
    });

    // ---------- part 2: int_sqrt(m), binary search on the answer ----------
    lo = 0; hi = Math.min(m, 1e9); ans = 0;
    const rows = [];
    const table = (curRow) => ({
      title: 'int_sqrt steps',
      colLabels: ['lo', 'hi', 'mid', 'mid * mid', 'mid * mid ≤ m?'],
      rowLabels: rows.map((_, k) => String(k + 1)),
      cells: rows.map(r => [...r]),
      cls: curRow === undefined ? {} : { [curRow + ',2']: 'cur', [curRow + ',4']: 'cur' }
    });
    frames.push({
      note: `<b>Part 2: int_sqrt</b> (Java: intSqrt). Now there is no array: we binary search on the answer itself. We want the largest mid with mid × mid ≤ m = ${m}. Start with lo = 0, hi = min(m, 10^9) = ${hi}, ans = 0.`,
      table: table(),
      vars: { m, lo, hi, ans }
    });
    let step2 = 0;
    while (lo <= hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      const sq = mid * mid;
      const yes = sq <= m;
      const row = [lo, hi, mid, sq, yes ? 'yes' : 'no'];
      let note;
      if (yes) {
        ans = mid; lo = mid + 1;
        note = `mid = ${mid}: ${mid} × ${mid} = ${sq} ≤ ${m}, <b>yes</b>. ${mid} works, so save ans = ${mid} and look for a bigger one: lo = ${lo}.`;
      } else {
        hi = mid - 1;
        note = `mid = ${mid}: ${mid} × ${mid} = ${sq} &gt; ${m}, <b>no</b>. ${mid} is too big, and so is everything above it: hi = ${hi}.`;
      }
      rows.push(row);
      frames.push({ note, table: table(step2), vars: { m, lo, hi, mid, ans } });
      step2++;
    }
    frames.push({
      note: `lo (${lo}) passed hi (${hi}), so we stop. The integer square root of ${m} is <b>${ans}</b> (${ans} × ${ans} = ${ans * ans} ≤ ${m}, but ${ans + 1} × ${ans + 1} = ${(ans + 1) * (ans + 1)} &gt; ${m}). The code prints ${first} on the first line and ${ans} on the second.`,
      table: table(),
      vars: { m, lo, hi, ans },
      done: true,
      result: `${first}, ${ans}`
    });
    return frames;
  }
});
