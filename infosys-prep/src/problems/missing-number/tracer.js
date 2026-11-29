TRACE.register('missing-number', {
  inputs: [
    { id: 'n', label: 'n (numbers should be 1 to n)', value: '6' },
    { id: 'a', label: 'a (the n - 1 numbers given)', value: '3 1 6 2 5' }
  ],
  run(inp, T) {
    const n = T.int(inp.n, 'n');
    T.check(n >= 1 && n <= 12, 'Use n from 1 to 12 so the steps stay readable.');
    const a = T.str(inp.a) === '' ? [] : T.ints(inp.a, 'a');
    T.check(a.length === n - 1, `With n = ${n} the list should hold exactly ${n - 1} number${n - 1 === 1 ? '' : 's'}.`);
    T.check(a.every(x => x >= 1 && x <= n), `Every number should be between 1 and ${n}.`);
    T.check(new Set(a).size === a.length, 'Every number should appear only once.');

    const frames = [];
    const ones = T.range(n).map(i => i + 1);    // the picture of 1..n (not in the code)
    const got = new Set();
    function pic(hl) {
      const cls = {};
      ones.forEach((v, i) => { if (got.has(v)) cls[i] = 'ok'; });
      if (hl != null) cls[hl - 1] = 'cur';
      return { label: '1 to n (picture only)', values: [...ones], cls };
    }

    const full = n * (n + 1) / 2;
    let have = 0;
    frames.push({
      note: `If nothing were missing, the numbers 1 to ${n} would add up to <code>full</code> = ${n} &times; ${n + 1} / 2 = <b>${full}</b>. Now we add up the numbers we really got into <code>have</code>.`,
      arrays: [{ label: 'a (given)', values: [...a] }, pic(null)],
      vars: { n, full, have }
    });

    a.forEach((x, i) => {
      have += x;
      got.add(x);
      const cls = {};
      for (let j = 0; j < i; j++) cls[j] = 'dim';
      cls[i] = 'cur';
      frames.push({
        note: `<code>x</code> = ${x}. <code>have</code> becomes ${have - x} + ${x} = <b>${have}</b>. In the lower picture, ${x} is ticked off.`,
        arrays: [{ label: 'a (given)', values: [...a], cls, ptrs: { [i]: 'x' } }, pic(x)],
        vars: { n, full, x, have }
      });
    });

    const missing = full - have;
    const done = {};
    a.forEach((_, j) => { done[j] = 'dim'; });
    const last = pic(null);
    last.cls[missing - 1] = 'ans';
    frames.push({
      note: `Every number is added. <code>full</code> &minus; <code>have</code> = ${full} &minus; ${have} = <b>${missing}</b>. The gap between the two totals is exactly the number that never arrived, and the picture agrees: ${missing} is the only one not ticked.`,
      arrays: [{ label: 'a (given)', values: [...a], cls: done }, last],
      vars: { full, have, 'full - have': missing },
      done: true,
      result: String(missing)
    });
    return frames;
  }
});
